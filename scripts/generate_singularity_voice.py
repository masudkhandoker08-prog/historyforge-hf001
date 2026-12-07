import asyncio
from pathlib import Path
import edge_tts

TEXT = """What happens when a massive star collapses under its own gravity? Its core keeps falling inward, and a black hole is born.

At the event horizon, the point of no return, even light can no longer escape.

But why does gravity become so extreme? Einstein's field equation connects the curvature of spacetime to matter and energy. In simple terms, matter shapes spacetime, and curved spacetime guides motion.

The left side describes geometry. The right side describes energy and momentum. This is the rulebook behind modern gravity.

In 1965, Roger Penrose introduced the idea of a trapped surface. Imagine a sphere where both sets of future-directed light rays are forced inward. Even the rays that should travel outward begin to converge.

His singularity theorem showed that, under specific physical and geometric assumptions, such a surface means spacetime cannot remain complete along every future light path.

For this discovery that black-hole formation is a robust prediction of general relativity, Penrose received half of the 2020 Nobel Prize in Physics.

Does the theorem reveal exactly what happens at the centre? No. It signals a breakdown in the classical description. A complete answer may require quantum gravity."""
async def main():
    out = Path("public/audio/singularity_vo.mp3")
    out.parent.mkdir(parents=True, exist_ok=True)
    voice = edge_tts.Communicate(TEXT, "en-US-GuyNeural", rate="+4%", volume="+0%")
    await voice.save(str(out))
    if not out.exists() or out.stat().st_size < 10000:
        raise RuntimeError("Voiceover generation failed")
    print(f"Voiceover created: {out.stat().st_size} bytes")

asyncio.run(main())
