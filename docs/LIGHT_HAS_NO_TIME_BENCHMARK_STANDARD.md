# 10-second benchmark — competitor reference standard

## Reference
The first saved reference is `HistoryForge/Competitor References/Competitor Video 1.mp4`. It is a phone screen recording of the YouTube video “If Light Doesn't Experience Time, How…”, not a clean source export. Its player controls, recommendation cards, and ads are capture artifacts and are excluded from visual scoring. Compare the actual science animation only.

## What the first ten seconds must achieve
- Professional dark-space presentation with a controlled luminous focal point and fine particle detail.
- Immediate visual intrigue; no dead opening or static title-card hold.
- Continuous, deliberate motion with smooth easing, wavefront movement, and a clear visual progression.
- Strong depth through layered particles, glow falloff, foreground/background separation, and camera-aware composition.
- Clean 9:16 framing, crisp vector edges, restrained palette, and no visual clutter.
- No countdown bar, subtitle box, or subtitles. No copied frames, logos, or distinctive competitor artwork.

## Benchmark candidate
`scripts/manim/light_has_no_time_benchmark.py` renders an original 10-second vertical Manim scene: a deep-space particle field, luminous wavefronts, and a travelling light pulse. It is a visual-engine test, not the final approved opening.

## Acceptance gate
Do not call it competitor-equivalent until the rendered artifact has been inspected at full size for:
1. Motion smoothness and absence of stutter.
2. Visual density, depth, glow quality, and compositional polish.
3. A compelling first 1–2 seconds and a readable visual idea by second 5.
4. Correct 1080x1920 / 30fps / approximately 10s output.
5. No unwanted UI, progress bar, subtitle container, or captions.

After this Manim render, create a matched Remotion version with the same visual brief and compare both outputs. Choose the engine based on the actual rendered results, not assumptions.
