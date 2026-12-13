import { mkdirSync, writeFileSync } from 'node:fs';

const rate = 44100;
const out = new URL('../public/sounds/', import.meta.url);
mkdirSync(out, { recursive: true });

const noise = (i) => ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 2 - 1;
const envelope = (t, length, attack = 0.01) =>
  Math.min(1, t / attack) * Math.max(0, 1 - t / length) ** 2;

function wav(name, seconds, sample) {
  const count = Math.floor(rate * seconds);
  const buffer = Buffer.alloc(44 + count * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + count * 2, 4);
  buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(rate, 24);
  buffer.writeUInt32LE(rate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(count * 2, 40);
  for (let i = 0; i < count; i++) {
    const t = i / rate;
    const value = Math.max(-1, Math.min(1, sample(t, i, seconds)));
    buffer.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
  }
  writeFileSync(new URL(`${name}.wav`, out), buffer);
}

wav(
  'meat-drop',
  0.3,
  (t, i, l) =>
    envelope(t, l, 0.004) *
    (0.7 * Math.sin(2 * Math.PI * (105 - t * 90) * t) + noise(i) * 0.12),
);
wav(
  'vegetable-drop',
  0.2,
  (t, i, l) =>
    envelope(t, l, 0.003) *
    (0.42 * Math.sin(2 * Math.PI * 390 * t) + noise(i) * 0.18),
);
wav(
  'herb-rustle',
  0.42,
  (t, i, l) => envelope(t, l, 0.03) * (noise(i) - noise(i - 1)) * 0.24,
);
wav(
  'fire-low',
  0.5,
  (t, i, l) => envelope(t, l, 0.02) * (noise(i) - noise(i - 2)) * 0.08,
);
wav(
  'fire-sear',
  0.55,
  (t, i, l) =>
    envelope(t, l, 0.01) *
    (noise(i) - noise(i - 3)) *
    (0.16 + (i % 1100 < 18 ? 0.28 : 0)),
);
wav(
  'fire-high',
  0.5,
  (t, i, l) =>
    envelope(t, l, 0.008) *
    (noise(i) - noise(i - 5)) *
    (0.22 + (i % 730 < 12 ? 0.32 : 0)),
);
wav(
  'wine-pour',
  0.38,
  (t, i, l) =>
    envelope(t, l, 0.015) *
    (noise(Math.floor(i / 5)) * 0.11 +
      Math.sin(2 * Math.PI * (150 - t * 130) * t) * 0.22),
);
wav(
  'wine-sizzle',
  0.7,
  (t, i, l) => envelope(t, l, 0.008) * (noise(i) - noise(i - 4)) * 0.21,
);
wav(
  'lid-close',
  0.36,
  (t, i, l) =>
    envelope(t, l, 0.002) *
    (Math.sin(2 * Math.PI * 92 * t) * 0.65 + noise(i) * 0.08),
);
wav(
  'gentle-bubble',
  0.65,
  (t, _i, l) =>
    envelope(t, l, 0.01) * Math.sin(2 * Math.PI * (190 - t * 155) * t) * 0.42,
);
