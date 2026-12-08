import asyncio
import math
import os
import struct
import wave
import edge_tts

OUT_DIR = "public/audio"
os.makedirs(OUT_DIR, exist_ok=True)

NARRATION = """What if the Sun vanished right now? The sky would not go dark immediately. This is a thought experiment: the Sun cannot simply disappear. But sunlight needs about eight minutes and twenty seconds to reach Earth. So for those eight minutes, daylight would look completely normal. The photons already on their way would keep arriving. Watch the countdown. While Earth still feels the Sun's pull, the change in its gravity cannot reach us instantly either. Gravity's changes travel at the speed of light. Earth would keep moving along its orbit until that change arrived. Then the sunlight would stop. And the Sun's gravitational pull would no longer guide Earth's orbit. Earth would not freeze or fall straight inward. It would continue in a straight line, tangent to its orbit, at about 29.8 kilometres per second. The surprising part? Light and gravity share the same cosmic speed limit. The sky stays normal first, then everything changes."""

async def make_voice():
    voice = edge_tts.Communicate(
        NARRATION,
        voice="en-US-GuyNeural",
        rate="+4%",
        pitch="-1Hz",
    )
    await voice.save(os.path.join(OUT_DIR, "sun-vanished-vo.mp3"))

def make_wav(path, samples):
    with wave.open(path, "wb") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(24000)
        wav.writeframes(samples)

def make_ambient():
    sr, duration = 24000, 60
    frames = bytearray()
    for i in range(sr * duration):
        t = i / sr
        fade = min(1.0, t / 2.5, (duration - t) / 2.5)
        build = 0.55 + 0.28 * min(1.0, t / 28.0)
        pulse = 0.78 + 0.22 * math.sin(2 * math.pi * (0.11 + 0.025 * min(t/40,1)) * t)
        pad = (
            0.22 * math.sin(2 * math.pi * 55.0 * t) +
            0.15 * math.sin(2 * math.pi * 82.41 * t) +
            0.09 * math.sin(2 * math.pi * 110.0 * t) +
            0.035 * math.sin(2 * math.pi * (164.8 + 1.5 * math.sin(t*0.32)) * t) +
            0.025 * math.sin(2 * math.pi * 220.0 * t)
        )
        # Controlled tension rise, then a softer resolution for the final payoff.
        if t > 48:
            build *= max(0.48, 1.0 - (t-48)/24)
        value = int(max(-1.0, min(1.0, pad * pulse * build * fade)) * 32767 * 0.34)
        frames.extend(struct.pack("<hh", value, value))
    make_wav(os.path.join(OUT_DIR, "sun-vanished-bed.wav"), frames)

def make_sfx():
    sr, duration = 24000, 60
    frames = bytearray()
    events = [(0.35, 1.5, 52.0), (24.7, 1.0, 72.0), (39.6, 1.35, 46.0), (52.0, 0.9, 64.0)]
    for i in range(sr * duration):
        t = i / sr
        value = 0.0
        for start, length, base in events:
            local = t - start
            if 0 <= local <= length:
                env = math.sin(math.pi * local / length) ** 2
                sweep = base * (1.0 + 1.8 * local / length)
                low = math.sin(2 * math.pi * sweep * local)
                airy = math.sin(2 * math.pi * (sweep*3.2) * local) * (1.0-local/length)
                value += env * (0.65*low + 0.12*airy)
        value = max(-1.0, min(1.0, value)) * 0.30
        sample = int(value * 32767)
        frames.extend(struct.pack("<hh", sample, sample))
    make_wav(os.path.join(OUT_DIR, "sun-vanished-sfx.wav"), frames)

async def main():
    await make_voice()
    make_ambient()
    make_sfx()

if __name__ == "__main__":
    asyncio.run(main())
