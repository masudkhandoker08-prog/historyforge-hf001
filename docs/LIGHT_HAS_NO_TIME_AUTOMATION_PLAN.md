# HistoryForge — Light Has No Time (60s) Automation Plan

## Goal
Build a repeatable, free-tool-first pipeline that can render a 60-second vertical 2D minimalist science Short from approved source assets and code, using GitHub Actions. The existing main branch remains untouched while this work is developed on `light-has-no-time-automation`.

## Existing repository findings
- The project already uses Remotion 4 and has GitHub Actions render workflows.
- Existing compositions include `SunVanished2D`, `SunVanishedBlueprint`, and HF001 motion-graphics editions.
- The existing render workflow is Remotion-only; Manim is not currently installed or invoked.
- Existing audio generation creates an original ambient music bed, but does not provide documentary narration TTS.

## Proposed production stack
1. **Manim Community Edition** — scientific animation assets: light cones, spacetime diagrams, worldlines, and equation/geometry explanations.
2. **Remotion** — story-driven 2D scenes, camera-like moves, transitions, pacing, title cards, audio mix, and final 1080x1920 MP4 assembly.
3. **GitHub Actions** — install dependencies, render Manim scene assets, render the Remotion composition, validate output duration/resolution/audio, and upload MP4 as a downloadable workflow artifact.
4. **Audio** — original ambient score generated locally by the repository script. Narration needs a deliberate choice: upload approved voiceover audio, or test an offline free TTS voice. Claude Free web is not an API and cannot be called by GitHub Actions as an automatic scriptwriter/voice service.

## Rendering target
- 1080x1920, 9:16, 30 fps
- 60 seconds / 1800 frames
- H.264 MP4
- No countdown bar, no subtitle box, and no subtitles unless explicitly approved
- Cinematic documentary narration, intelligible and dominant over music
- Cinematic ambient + futuristic music, with purposeful and restrained SFX

## Scientific accuracy guardrails
The phrase “light has no time” is shorthand, not a claim about a photon's subjective experience. Explain that the spacetime interval (proper time) along a lightlike path is zero, and that a photon has no valid rest frame. Never describe a photon's perspective as if it were an ordinary observer's frame.

## Delivery and safety
- Keep all new work on this feature branch until the user reviews and approves it.
- Do not alter or delete existing HF001/Sun Vanished assets or workflows.
- Do not commit narration, external media, or credentials without explicit approval.
- GitHub Actions free usage is limited by account/repository plan and usage policy; this workflow must not assume unlimited rendering.
- A successful code commit is not proof that the rendered MP4 is visually good. Inspect the artifact before calling the video complete.

## Next implementation sequence
1. Approve the 60-second script and six-scene visual plan.
2. Build and locally validate the Manim scientific inserts.
3. Build the matching Remotion composition and integrate the Manim clips.
4. Choose narration input (approved recorded VO or a tested offline free TTS voice).
5. Add a manual-dispatch GitHub Actions workflow and render a low-resolution preview first.
6. Render the final 1080x1920 version only after preview approval.
