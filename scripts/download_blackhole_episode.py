from pathlib import Path
import re
import shutil
import gdown

FOLDER_URL = "https://drive.google.com/drive/folders/1hZrj3JiAQygZwwJyTXCck5i9wQ5EDOUV"
ROOT = Path(__file__).resolve().parents[1]
STAGING = ROOT / ".drive_blackhole_episode"
VIDEO_DIR = ROOT / "public" / "videos"
AUDIO_DIR = ROOT / "public" / "audio"

def norm(value):
    return re.sub(r"[^a-z0-9]", "", value.lower())

def main():
    STAGING.mkdir(parents=True, exist_ok=True)
    VIDEO_DIR.mkdir(parents=True, exist_ok=True)
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    print("Downloading latest Black Hole Episode 01 assets from the shared Drive folder...")
    files = gdown.download_folder(url=FOLDER_URL, output=str(STAGING), quiet=False, use_cookies=False)
    if not files:
        raise SystemExit("Google Drive folder download failed. Check link-sharing permissions.")

    found = {}
    for path in STAGING.rglob("*"):
        if path.is_file():
            found.setdefault(norm(path.name), path)

    video_map = {
        "scene_01.mp4": ["scene_01.mp4", "scene_1.mp4"],
        "scene_02.mp4": ["scene_02.mp4", "scene_2.mp4"],
        "scene_03.mp4": ["scene_03.mp4", "scene_3.mp4"],
        "scene_04_shot_1.mp4": ["scene_04 shot 1.mp4", "scene_4_shot_1.mp4"],
        "scene_04_shot_2.mp4": ["scene_04 shot 2.mp4", "scene_4_shot_2.mp4"],
        "scene_05.mp4": ["scene_05.mp4", "scene_5.mp4"],
        "scene_06.mp4": ["scene_06.mp4", "scene_6.mp4"],
    }
    missing = []
    for target, candidates in video_map.items():
        source = next((found.get(norm(name)) for name in candidates if found.get(norm(name))), None)
        if source is None:
            missing.append(target)
        else:
            shutil.copy2(source, VIDEO_DIR / target)

    for i in range(1, 7):
        candidates = [f"VO_{i}.mp3", f"VO_{i}", f"VO_{i:02d}.mp3", f"VO_{i:02d}"]
        source = next((found.get(norm(name)) for name in candidates if found.get(norm(name))), None)
        if source is None:
            missing.append(f"VO_{i}.mp3")
        else:
            shutil.copy2(source, AUDIO_DIR / f"VO_{i:02d}.mp3")

    if missing:
        raise SystemExit("Missing required Drive assets: " + ", ".join(missing))
    print("All 13 source assets downloaded and mapped:")
    for path in sorted(VIDEO_DIR.glob("scene_*.mp4")):
        print(f"VIDEO {path.name}: {path.stat().st_size} bytes")
    for path in sorted(AUDIO_DIR.glob("VO_*.mp3")):
        print(f"AUDIO {path.name}: {path.stat().st_size} bytes")

if __name__ == "__main__":
    main()
