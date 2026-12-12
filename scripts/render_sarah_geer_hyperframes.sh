#!/usr/bin/env bash
set -euo pipefail

ROOT="$(pwd)"
PROJECT="$ROOT/projects/sarah-geer"
cd "$PROJECT"

echo "Checking master narration..."
test -s assets/audio/sarah-geer-voiceover.wav
DURATION="$(ffprobe -v error -show_entries format=duration -of csv=p=0 assets/audio/sarah-geer-voiceover.wav)"
python -c 'import sys; d=float(sys.argv[1]); print("Master VO duration: %.2fs" % d); assert abs(d-73.05) <= 0.35' "$DURATION"

echo "Installing HyperFrames dependencies..."
npm install --no-audit --no-fund

echo "Downloading licensed illustrative stock footage and sourced case photographs..."
mkdir -p assets/footage assets/stills assets/audio
fetch_video() {
  local id="$1"
  local name="$2"
  curl --fail --location --retry 3 --retry-all-errors --max-time 240 \
    --user-agent "Mozilla/5.0 (compatible; HistoryForge/1.0)" \
    "https://www.pexels.com/download/video/$id/" --output "assets/footage/$name"
  test -s "assets/footage/$name"
  ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "assets/footage/$name"
}
fetch_video 33845058 town-dusk.mp4
fetch_video 33845056 town-night.mp4
fetch_video 10482446 forensic-scene.mp4
fetch_video 10482450 forensic-close.mp4
fetch_video 6533032 cigarette.mp4

curl --fail --location --retry 3 --max-time 180 "https://i.abcnewsfe.com/a/65186a79-2148-44be-85a6-eb641d92819f/sarah-greer-ht-jt-260219_1771522747537_hpEmbed_1x1.jpg?w=992" --output assets/stills/sarah-geer.jpg
curl --fail --location --retry 3 --max-time 180 "https://i.abcnewsfe.com/a/9fed9c8c-b19f-4e4f-b17a-4766bbe8c3da/james-unick-ht-jt-260219_1771521323712_hpMain.jpg?w=992" --output assets/stills/unick-arrest.jpg
test "$(stat -c%s assets/stills/sarah-geer.jpg)" -gt 20000
test "$(stat -c%s assets/stills/unick-arrest.jpg)" -gt 20000

echo "Creating an original cinematic investigative score with sustained harmony, a restrained piano-like motif and soft paper/whoosh accents..."
ffmpeg -y \
  -f lavfi -i "sine=frequency=73.42:sample_rate=48000:duration=73.05" \
  -f lavfi -i "sine=frequency=110:sample_rate=48000:duration=73.05" \
  -f lavfi -i "sine=frequency=146.83:sample_rate=48000:duration=73.05" \
  -f lavfi -i "sine=frequency=55:sample_rate=48000:duration=73.05" \
  -f lavfi -i "sine=frequency=220:sample_rate=48000:duration=73.05" \
  -f lavfi -i "anoisesrc=color=pink:amplitude=0.1:sample_rate=48000:duration=73.05" \
  -filter_complex "[0:a]lowpass=f=220,volume=0.12,tremolo=f=0.18:d=0.5[a];[1:a]lowpass=f=500,volume=0.07,tremolo=f=0.14:d=0.3[b];[2:a]lowpass=f=900,volume=0.045,tremolo=f=0.12:d=0.2[c];[3:a]lowpass=f=100,volume=0.06,tremolo=f=1.4:d=0.7[d];[4:a]lowpass=f=1200,volume='if(lt(mod(t,6),0.22),0.18*exp(-mod(t,6)*5),0)'[e];[5:a]highpass=f=800,lowpass=f=5000,volume='if(lt(mod(t,16.5),0.35),0.10*exp(-mod(t,16.5)*7),0)'[f];[a][b][c][d][e][f]amix=inputs=6:normalize=0,aecho=0.8:0.16:140|280:0.10|0.05,afade=t=in:st=0:d=2,afade=t=out:st=68:d=5,alimiter=limit=0.72" \
  -c:a pcm_s16le assets/audio/score.wav

cd "$ROOT"
echo "Installing word-level transcription..."
python -m pip install --upgrade pip
python -m pip install --only-binary=:all: "av==12.3.0" "faster-whisper==1.2.1"

echo "Building transcript, scene timing and word-by-word captions..."
python scripts/build_sarah_geer_hyperframes.py

cd "$PROJECT"
echo "Checking HyperFrames environment and composition..."
npx hyperframes doctor --json
npx hyperframes check --json
npx hyperframes snapshot --review

echo "Rendering final vertical documentary..."
mkdir -p "$ROOT/out"
npx hyperframes render -c index.html -o "$ROOT/out/Sarah_Geer_Cold_Case.mp4"

echo "Verifying output dimensions, frame rate, duration and audio..."
python - "$ROOT/out/Sarah_Geer_Cold_Case.mp4" <<'PY'
import json, subprocess, sys
p = sys.argv[1]
data = json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",p], text=True))
video = next(s for s in data["streams"] if s["codec_type"] == "video")
audio = next(s for s in data["streams"] if s["codec_type"] == "audio")
duration = float(data["format"]["duration"])
fps = eval(video["r_frame_rate"])
print("Video: %sx%s @ %.2f fps" % (video["width"], video["height"], fps))
print("Duration: %.2fs; audio: %s" % (duration, audio["codec_name"]))
assert video["width"] == 1080 and video["height"] == 1920
assert abs(fps - 30) < 0.01
assert abs(duration - 73.05) <= 0.5
assert audio["codec_name"] in ("aac", "mp3", "pcm_s16le")
PY
