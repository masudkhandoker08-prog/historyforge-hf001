# HistoryForge HF001 — Where Do Photons Go When You Turn Off the Light?

Two comparable 56-second vertical science documentary editions, assembled with Remotion.

## Editions
- **Original:** `HistoryForgeHF001` — original 3D-led cut, preserved unchanged.
- **Motion Graphics:** `HistoryForgeHF001MotionGraphics` — 68% motion graphics (38s) + 32% selective 3D (18s).
- Both editions: 1080 × 1920 (9:16), 30 fps, 56 seconds, same seven narration tracks and timeline.

## Motion Graphics visual allocation
| Scene | Duration | Visual treatment |
|---|---:|---|
| 01 | 6s | Motion graphics |
| 02 | 8s | Original 3D clip |
| 03 | 8s | Motion graphics |
| 04 | 10s | Motion graphics |
| 05 | 6s + 4s | Motion graphics + original 3D |
| 06 | 8s | Motion graphics |
| 07 | 6s | Original 3D clip |
| **Total** | **56s** | **38s graphics + 18s 3D** |

No stock footage is used in this comparison. The original edition remains available as a separate composition.

## Render in Codespaces
From the repository root:

```bash
git pull --ff-only
bash scripts/setup_and_render.sh
npm run render:motion
```

The setup script downloads the 7 video clips and 7 voiceovers from the shared Google Drive folder. The Drive folder must be shared as **Anyone with the link — Viewer**.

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

Narration starts with its matching scene. Visual tails remain after shorter narration tracks end. Source clips are muted so narration stays clear. Existing captions are preserved in both editions.

## Scientific notes
The graphics distinguish reflection, transmission and absorption. Absorption transfers photon energy to the material; the photon is not depicted as turning directly into a tiny ball of heat. Some transferred energy may eventually thermalize as heat.
