#!/usr/bin/env python3
"""Generate an original, royalty-free ambient underscore for HistoryForge HF001."""
import math
import os
import struct
import wave

SAMPLE_RATE = 44100
DURATION = 56.0
OUTPUT = "public/audio/ambient_music.wav"

# Original, slowly evolving D-minor cinematic pad. No external samples or libraries.
CHORDS = [
    [146.83, 220.00, 293.66, 349.23],  # Dm
    [116.54, 174.61, 233.08, 293.66],  # Bb
    [174.61, 261.63, 349.23, 440.00],  # F
    [130.81, 196.00, 261.63, 329.63],  # C
]

def smoothstep(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3.0 - 2.0 * x)

os.makedirs(os.path.dirname(OUTPUT), exist_ok=True)
total = int(SAMPLE_RATE * DURATION)
frames = bytearray()

with wave.open(OUTPUT, "wb") as wav:
    wav.setnchannels(2)
    wav.setsampwidth(2)
    wav.setframerate(SAMPLE_RATE)

    chunk = bytearray()
    for i in range(total):
        t = i / SAMPLE_RATE
        chord_pos = t / 14.0
        chord_index = int(chord_pos) % len(CHORDS)
        within = t % 14.0
        next_index = (chord_index + 1) % len(CHORDS)
        blend = smoothstep((within - 12.2) / 1.8)

        pad = 0.0
        for note_index in range(4):
            f1 = CHORDS[chord_index][note_index]
            f2 = CHORDS[next_index][note_index]
            freq = f1 * (1.0 - blend) + f2 * blend
            phase = 2.0 * math.pi * freq * t
            # Soft fundamental with a restrained upper harmonic.
            pad += 0.72 * math.sin(phase + note_index * 0.31)
            pad += 0.16 * math.sin(phase * 2.0 + note_index * 0.17)

        pad /= 4.0
        slow_pulse = 0.88 + 0.12 * math.sin(2.0 * math.pi * 0.11 * t)
        low_pulse = 0.025 * math.sin(2.0 * math.pi * 55.0 * t)
        fade_in = smoothstep(t / 2.5)
        fade_out = smoothstep((DURATION - t) / 3.5)
        sample = (pad * 0.105 * slow_pulse + low_pulse) * fade_in * fade_out

        # Very subtle stereo width, avoiding phase cancellation.
        left = max(-0.95, min(0.95, sample * 0.96))
        right = max(-0.95, min(0.95, sample * 1.04))
        chunk.extend(struct.pack("<hh", int(left * 32767), int(right * 32767)))

        if len(chunk) >= SAMPLE_RATE * 4:
            wav.writeframesraw(chunk)
            chunk.clear()

    if chunk:
        wav.writeframesraw(chunk)

print(f"Created {OUTPUT} ({DURATION:.0f}s, {SAMPLE_RATE} Hz stereo)")
