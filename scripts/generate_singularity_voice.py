import asyncio
import edge_tts
from pathlib import Path

TEXT = """What happens when you travel deep inside a black hole? As gravity pulls you closer, space and time begin to behave in ways that seem impossible. At the center lies one of the greatest mysteries in physics: the singularity.

First, you cross the event horizon. This is the point of no return. Once you pass it, nothing—not even light—can escape the black hole.

Einstein's equations describe how gravity bends spacetime. In 1965, physicist Roger Penrose showed that gravitational collapse can lead to a singularity under certain conditions.

This is called geodesic incompleteness. It means that, within classical general relativity, spacetime itself reaches a limit where our equations can no longer describe what happens.

But does a singularity really contain infinite density? We don't know. The mathematics predicts it, but the true nature of a singularity remains unknown.

Scientists are searching for a theory of quantum gravity to unite Einstein's theory with quantum physics. Perhaps the deepest secrets of the universe are still waiting to be discovered."""
async def main():
    out=Path("public/audio/singularity_vo.mp3")
    out.parent.mkdir(parents=True,exist_ok=True)
    communicate=edge_tts.Communicate(TEXT, "en-US-GuyNeural", rate="+8%", volume="+0%")
    await communicate.save(str(out))
    if not out.exists() or out.stat().st_size < 10000:
        raise RuntimeError("Voiceover generation failed")
    print(f"Voiceover created: {out.stat().st_size} bytes")
asyncio.run(main())
