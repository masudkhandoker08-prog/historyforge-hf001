import asyncio
from pathlib import Path
import edge_tts

TEXT = """What happens when a massive star collapses under its own gravity? Its core falls inward—and a black hole is born.

Cross the event horizon, the point of no return, and even light cannot escape.

Einstein's field equation links spacetime curvature to matter and energy. Its left side describes geometry; its right side, energy and momentum. Matter shapes spacetime; curved spacetime guides motion.

In 1965, Roger Penrose introduced the trapped surface: a region where both future-directed families of light rays converge inward—even rays expected to move outward.

His singularity theorem showed that, under specific assumptions, a trapped surface implies future null geodesic incompleteness: at least one lightlike path cannot continue indefinitely.

For showing black-hole formation is a robust prediction of general relativity, Penrose received half the 2020 Nobel Prize in Physics.

But this does not reveal exactly what happens at the centre. That mystery may require quantum gravity."""
async def main():
    out = Path("public/audio/singularity_vo.mp3")
    out.parent.mkdir(parents=True, exist_ok=True)
    voice = edge_tts.Communicate(TEXT, "en-US-GuyNeural", rate="+4%", volume="+0%")
    await voice.save(str(out))
    if not out.exists() or out.stat().st_size < 10000:
        raise RuntimeError("Voiceover generation failed")
    print(f"Voiceover created: {out.stat().st_size} bytes")

asyncio.run(main())
