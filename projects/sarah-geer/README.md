# Sarah Geer — HyperFrames Documentary Short

A vertical, cinematic true-crime documentary about the 1982 murder of Sarah Geer and the DNA breakthrough that led to James Oliver Unick's conviction and life-without-parole sentence in 2026.

## Production contract

- Engine: **HyperFrames** (HTML/CSS/GSAP rendered frame-by-frame to MP4); not Remotion.
- Canvas: 1080 × 1920, 30 fps, 9:16.
- Master audio: `assets/audio/sarah-geer-voiceover.wav` (the user's 73.05-second narration).
- Final runtime: 73.05 seconds, locked to the master narration.
- Captions: generated from the supplied narration with word-level timestamps; one word at a time, no subtitle box.
- Sound: narration dominant; original restrained ambient score underneath; no stock-footage audio.
- Visual language: archival case photographs, verified arrest photograph, restrained real-world stock B-roll, editorial timeline/DNA graphics, slow purposeful camera movement.
- No graphic imagery, no invented crime-scene footage, and no generated scene presented as real evidence.

## Required voiceover file

Place the exact user-supplied WAV at:

`projects/sarah-geer/assets/audio/sarah-geer-voiceover.wav`

The GitHub Actions render workflow starts when this file is added or updated on the `sarah-geer-hyperframes` branch. It transcribes the audio, builds word-level captions and transcript-aware scene timings, downloads the listed footage/stills, runs HyperFrames validation, renders the MP4, checks the output dimensions/runtime, and uploads the final video as a workflow artifact.

Do not substitute the older `public/audio/true-crime-voiceover.wav` from the Room 117 project; it is a different production.

## Local commands

From this directory:

```bash
npm install
npx hyperframes doctor --json
python ../../scripts/build_sarah_geer_hyperframes.py
npx hyperframes check --json
npx hyperframes preview
npx hyperframes render -c index.html -o Sarah_Geer_Cold_Case.mp4
```

## CI status

The default-branch GitHub Actions workflow validates this production branch and runs the HyperFrames render when the exact master WAV is added.

## Quality gates

1. Voiceover file exists, is a valid WAV and is approximately 73.05 seconds.
2. Word-level timestamps are generated from the exact supplied audio.
3. Every media file is downloaded and probed before render.
4. HyperFrames lint has zero errors; warnings are reviewed.
5. Final MP4 is H.264, 1080 × 1920, 30 fps, and aligned to the narration.
6. No missing media, blank spans, uncaptioned narration or unintended audio from B-roll.
