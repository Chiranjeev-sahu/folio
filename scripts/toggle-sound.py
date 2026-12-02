"""Generate the original, short padded click used by the theme toggle."""
import math
import random
import struct
import wave
from pathlib import Path

rate = 24000
duration = 0.075
random_source = random.Random(47)
samples = []
phase = 0.0
noise = 0.0
for index in range(round(rate * duration)):
    time = index / rate
    phase += 2 * math.pi * (105 + 170 * math.exp(-time / 0.009)) / rate
    noise += 0.6 * (random_source.uniform(-1, 1) - noise)
    attack = 1 - math.exp(-time / 0.0005)
    release = min(1, (duration - time) / 0.008)
    body = math.sin(phase) * math.exp(-time / 0.013)
    overtone = 0.15 * math.sin(2.3 * phase) * math.exp(-time / 0.006)
    contact = 0.28 * noise * math.exp(-time / 0.002)
    samples.append((body + overtone + contact) * attack * release)

# Bake in a quiet level so the cue stays subtle independently of player settings.
scale = 0.16 / max(abs(value) for value in samples)
target = Path(__file__).resolve().parent.parent / 'public/assets/theme-toggle.wav'
with wave.open(str(target), 'wb') as sound:
    sound.setnchannels(1)
    sound.setsampwidth(2)
    sound.setframerate(rate)
    sound.writeframes(b''.join(struct.pack('<h', round(value * scale * 32767)) for value in samples))
print(f'Generated {target.name}: {duration * 1000:.0f}ms, {target.stat().st_size} bytes.')
