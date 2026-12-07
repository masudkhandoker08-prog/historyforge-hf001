import asyncio, json, subprocess
from pathlib import Path
import edge_tts

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public'/'audio'/'blackhole2d'
OUT.mkdir(parents=True,exist_ok=True)
VOICE='en-US-AriaNeural'
RATE='-4%'
SCENES=[
"""What happens when you travel deep inside a black hole? As gravity pulls you closer, space and time begin to behave in ways that seem impossible. At the center lies one of the greatest mysteries in physics: the singularity.""",
"""First, you cross the event horizon. This is the point of no return. Once you pass it, nothing—not even light—can escape the black hole.""",
"""Einstein's equations describe how gravity bends spacetime. In 1965, physicist Roger Penrose showed that gravitational collapse can lead to a singularity under certain conditions.""",
"""This is called geodesic incompleteness. It means that, within classical general relativity, spacetime itself reaches a limit where our equations can no longer describe what happens.""",
"""But does a singularity really contain infinite density? We don't know. The mathematics predicts it, but the true nature of a singularity remains unknown.""",
"""Scientists are searching for a theory of quantum gravity to unite Einstein's theory with quantum physics. Perhaps the deepest secrets of the universe are still waiting to be discovered."""
]
async def main():
    frames=[]
    for i,text in enumerate(SCENES,1):
        target=OUT/f'VO_0{i}.mp3'
        communicate=edge_tts.Communicate(text,VOICE,rate=RATE)
        await communicate.save(str(target))
        raw=subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(target)],text=True)
        seconds=float(raw.strip())
        # Add a short visual tail after each spoken segment; no gaps between scenes.
        frames.append(int(seconds*30+0.999)+14)
    (ROOT/'src'/'blackhole2d-timing.ts').write_text('export const BLACKHOLE_2D_FRAMES = '+json.dumps(frames)+';\\n',encoding='utf-8')
    print('Scene frames:',frames,'Total seconds:',round(sum(frames)/30,2))
asyncio.run(main())
