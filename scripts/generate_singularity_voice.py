import asyncio
import edge_tts
from pathlib import Path

TEXT = """What happens when you travel deep inside a black hole? As gravity pulls you closer, space and time behave in extraordinary ways. At the center lies the mystery of the singularity.

First, you cross the event horizon. Beyond this point, not even light can escape.

Newton imagined time as a universal clock. Einstein changed that picture. His field equation connects spacetime curvature with matter and energy. Matter tells spacetime how to curve.

In 1965, Roger Penrose proved a landmark result about gravitational collapse. His key condition is null convergence: R mu nu contracted with a null direction is greater than or equal to zero.

If a suitable spacetime contains a trapped surface, Penrose's theorem shows that it cannot be future null geodesically complete. At least one path of light reaches a limit.

A trapped surface forms when both families of light rays converge inward. Does this prove infinite density? Not by itself. The true nature of a singularity remains an open question.

Scientists are still searching for quantum gravity."""
async def main():
    out=Path("public/audio/singularity_vo.mp3")
    out.parent.mkdir(parents=True,exist_ok=True)
    communicate=edge_tts.Communicate(TEXT, "en-US-GuyNeural", rate="+8%", volume="+0%")
    await communicate.save(str(out))
    if not out.exists() or out.stat().st_size < 10000:
        raise RuntimeError("Voiceover generation failed")
    print(f"Voiceover created: {out.stat().st_size} bytes")
asyncio.run(main())
