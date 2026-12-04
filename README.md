# HistoryForge HF001 — Where Do Photons Go When You Turn Off the Light?

A 56-second vertical science documentary Short assembled with Remotion.

## Output
- 1080 × 1920 (9:16), 30 fps, 56 seconds
- MP4: `out/HistoryForge_HF001_Final.mp4`
- Seven original Google Flow animation clips and seven matching narration tracks
- Scene title graphics and timed narration captions
- Source video audio is muted so narration stays clear

## Run in the Codespace terminal

From the repository root, run these commands in order:

```bash
npm install
python -m pip install gdown
python scripts/download_media.py
npm run render
```

The downloader reads the shared Google Drive folder and places the 7 videos and 7 voiceovers into the exact folders Remotion expects. The Drive folder must be shared as **Anyone with the link — Viewer**.

## Expected source filenames

Videos: `Scene_01.mp4` through `Scene_07.mp4`

Voiceovers: `VO_1.mp3` through `VO_7.mp3` (zero-padded `VO_01.mp3` naming is also accepted).

## Timeline
| Scene | Start | Duration | Narration |
|---|---:|---:|---:|
| 01 | 00:00 | 6s | 4s |
| 02 | 00:06 | 8s | 7s |
| 03 | 00:14 | 8s | 8s |
| 04 | 00:22 | 10s | 8s |
| 05 | 00:32 | 10s | 7s |
| 06 | 00:42 | 8s | 7s |
| 07 | 00:50 | 6s | 6s |

Each narration starts with its matching scene. Visual tails remain after shorter narration tracks end. Source clips are not intentionally stretched or trimmed.

## Creative and scientific notes
- No stock footage or added music is included.
- Visual direction: cinematic realistic 3D science documentary with restrained cyan motion-graphic accents.
- Scientific concepts: reflection/scattering, transmission/refraction, absorption, energy transfer and thermalization.
