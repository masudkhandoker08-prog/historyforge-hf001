# HistoryForge — The Great Emu War (1932)
## Production brief

- Runtime: 90.02 seconds (preserve supplied narration in full)
- Format: 1080x1920, 9:16, 30 fps, H.264 MP4
- Editing: cinematic historical documentary; restrained film grain, subtle parallax/Ken Burns, purposeful match cuts, warm archival grade for period photographs, clean modern stock footage for illustrative wildlife/landscape.
- Narration remains dominant. Music sits underneath; sound design is selective, not constant.
- No fabricated archival footage. Modern stock footage must be treated as illustrative, not presented as 1932 footage.

## Narration-led shot map (timings are provisional; final cuts must follow the WAV waveform)

| Approx. section | Narration beat | Picture / motion |
|---|---|---|
| 00:00–00:06 | Australia sent machine guns to fight a bird | Emu close-up; hard cut to 1932 archival Lewis-gun photo; title: “THE EMU WAR / 1932” |
| 00:06–00:18 | Post-WWI veterans and farmland | Archival soldier-settlement/farming photographs; Western Australian wheatbelt landscape; slow push-ins |
| 00:18–00:29 | 20,000 emus and damaged wheat | Licensed emu stock footage; wheat field aerial; restrained map locator for Western Australia |
| 00:29–00:42 | Farmers ask for machine guns; soldiers sent | Actual 1932 Lewis-gun photographs; newspaper/telegram-style graphic; ammunition count as a brief kinetic type treatment |
| 00:42–01:03 | Emus evade and scatter; ambush fails | Modern emu running footage clearly used as illustrative wildlife footage; quick but legible reframing and map movement; no fabricated battle reenactment |
| 01:03–01:17 | Round two; birds scatter | Alternate emu footage and period photographs; sound design punctuates cuts without glorifying violence |
| 01:17–01:24 | Soldiers leave | Archival soldiers resting / outback landscape; slow pull-back |
| 01:24–01:30 | 986 confirmed; final punchline | Period photo detail; large “986” then final title “AND LOST.” Hold for final narration |

## Candidate source references and rights checks

1. Wikimedia Commons — “Lewis Gun during Emu War.jpg” (1932; public-domain status stated on file page): https://commons.wikimedia.org/wiki/File:Lewis_Gun_during_Emu_War.jpg
2. Wikimedia Commons — “Sargent McMurray and J. O'Hallroan Emu War.jpg” (1932; public-domain status stated on file page): https://commons.wikimedia.org/wiki/File:Sargent_McMurray_and_J._O%27Hallroan_Emu_War.jpg
3. Wikimedia Commons — “Australian soldiers resting during Emu War.jpg” (1932; public-domain status stated on file page): https://commons.wikimedia.org/wiki/File:Australian_soldiers_resting_during_Emu_War.jpg
4. Wikimedia Commons — “Deceased emu during Emu War.jpg” (1932; public-domain status stated on file page): https://commons.wikimedia.org/wiki/File:Deceased_emu_during_Emu_War.jpg
5. Pixabay wheat-field clip candidate: https://pixabay.com/videos/wheat-wheat-field-agriculture-41093/
6. Pexels Western Australia outback clip candidate: https://www.pexels.com/search/videos/western%20australia%20outback/

Before final export, download each asset, confirm its current license/attribution requirements, record creator/source/license in an asset manifest, and check the actual downloaded resolution and framing.

## Current implementation status

- Repository inspected: Remotion project and existing GitHub Actions render workflow are present.
- Existing render workflow is for an older HF001 project and expects 14 files from a pre-existing Google Drive folder; it is not yet configured for this Emu War film.
- Audio duration previously measured at 90.02 seconds.
- No MP4 has been rendered yet. This document is the production blueprint, not a finished video.


## Automation trigger

- Voiceover import workflow has been enabled for automatic execution when this plan is updated. Download command corrected after the first run failed on the obsolete gdown --id option.


## Render pipeline

- Dedicated Emu War Remotion composition and render workflow added.
- The render workflow starts automatically after the voiceover-import workflow completes successfully.
- Output target: `out/Emu_War_1932.mp4` (1080x1920, H.264, 30 fps).
