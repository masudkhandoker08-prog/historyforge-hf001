import asyncio
import math
import os
import struct
import wave
import edge_tts

OUT_DIR = "public/audio"
os.makedirs(OUT_DIR, exist_ok=True)

NARRATION = """The Sun vanishes. And you'd still see it shining.

This is only a thought experiment. The Sun cannot simply disappear. But imagine it did, instantly.

Sunlight takes about eight minutes and twenty seconds to reach Earth. So for that long, the sky stays bright, and the Sun still looks normal.

Changes in the Sun's gravitational field also travel at the speed of light. So Earth keeps orbiting a Sun that is already gone.

Then the news arrives. Daylight disappears. The Sun's pull on Earth ends.

But Earth does not stop, or fall toward the Sun. It keeps going in a straight line, in the direction it was already moving, at roughly thirty kilometers per second.

The light and the change in gravity both obey the same cosmic speed limit. Earth only responds when that change finally reaches it. Nothing can send the news faster.

In our universe, not even gravity outruns light."""

async def make_voice():
    voice = edge_tts.Communicate(
        NARRATION,
        voice="en-US-GuyNeural",
        rate="+2%",
        pitch="-2Hz",
    )
    await voice.save(os.path.join(OUT_DIR, "sun-vanished-vo.mp3"))

def make_ambient():
    # Original, quiet science-documentary drone; generated locally with stdlib.
    sample_rate = 24000
    duration = 60
    frames = []
    for i in range(sample_rate * duration):
        t = i / sample_rate
        fade_in = min(1.0, t / 3.0)
        fade_out = min(1.0, (duration - t) / 3.0)
        envelope = max(0.0, min(fade_in, fade_out))
        slow = 0.72 + 0.12 * math.sin(2 * math.pi * 0.035 * t)
        pad = (
            0.20 * math.sin(2 * math.pi * 55.0 * t) +
            0.13 * math.sin(2 * math.pi * 82.41 * t) +
            0.08 * math.sin(2 * math.pi * 110.0 * t) +
            0.035 * math.sin(2 * math.pi * (220.0 + 1.2 * math.sin(t * 0.4)) * t)
        )
        value = int(max(-1.0, min(1.0, pad * slow * envelope)) * 32767 * 0.24)
        frames.append(struct.pack("<hh", value, value))
    with wave.open(os.path.join(OUT_DIR, "sun-vanished-bed.wav"), "wb") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(sample_rate)
        wav.writeframes(b"".join(frames))

async def main():
    await make_voice()
    make_ambient()

if __name__ == "__main__":
    asyncio.run(main())
