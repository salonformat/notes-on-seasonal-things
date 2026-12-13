import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { recipeStudies } from './recipe-studies.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const target = process.env.RECIPE_ART_OUTPUT ?? join(project, 'public/recipe-illustrations');
const indexTarget = process.env.RECIPE_ART_OUTPUT ? `${target}-index` : join(project, 'public/recipe-index-art');
const studies = { ...recipeStudies };
for (const name of ['boeuf', 'mousse', 'quiche', 'spargelspaghetti']) {
  studies[name] = await readFile(new URL(`./recipe-references/${name}.svg`, import.meta.url));
}

const paper = [250, 242, 223];
const width = 900;
const heights = { boeuf: 687, mousse: 687, quiche: 731, spargelspaghetti: 700 };

// Directions follow the grain, folds, or arrangement of each subject.
const pencilDirections = {
  boeuf: -.71, brie: -.53, citron: -.61, erdbeertiramisu: -.27,
  kartoffelsalat: -.61, kokos: -.51, kuerbissuppe: -.5, lachspaket: -.4,
  madeleines: -.82, mousse: -.57, nicoise: -.97, orange: -.43,
  orangenkuchen: -.68, 'pain-perdu': -.29, pfirsiche: -.85, quiche: -.66,
  sommersagne: -.29, spargel: -.1, spargelspaghetti: -.48, steak: -.91,
  tomatentarte: -.56, zitroneneis: -.38,
};

const clamp = (n, low = 0, high = 255) => Math.max(low, Math.min(high, n));
const luminance = ([r, g, b]) => r * .2 + g * .7 + b * .1;
const weightOf = ([r, g, b]) => Math.abs(r - paper[0]) * .25 +
  Math.abs(g - paper[1]) * .45 + Math.abs(b - paper[2]) * .3;

function seededRandom(seed) {
  return () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  };
}

async function drawPencilStudy(name, guide, height) {
  // The guide is a separately drawn composition. Its pixels inform the strokes
  // but are never copied into the illustration, which starts as blank paper.
  const source = await sharp(Buffer.from(guide)).resize(width, height)
    .removeAlpha().raw().toBuffer();
  const next = seededRandom(name === 'quiche' ? 80121 : 80121 + [...name]
    .reduce((sum, char) => sum * 31 + char.charCodeAt(0) | 0, 0));
  const result = Buffer.alloc(width * height * 3);
  for (let i = 0; i < result.length; i += 3) {
    const tooth = (next() - .5) * 2.5;
    for (let c = 0; c < 3; c++) result[i + c] = Math.round(paper[c] + tooth);
  }

  function sample(x, y) {
    const offset = (clamp(Math.round(y), 0, height - 1) * width +
      clamp(Math.round(x), 0, width - 1)) * 3;
    return [source[offset], source[offset + 1], source[offset + 2]];
  }

  function deposit(ax, ay, bx, by, pigment, thickness, opacity) {
    const radius = thickness / 2;
    const dx = bx - ax;
    const dy = by - ay;
    const lengthSquared = dx * dx + dy * dy;
    const left = Math.max(0, Math.floor(Math.min(ax, bx) - radius - 1));
    const right = Math.min(width - 1, Math.ceil(Math.max(ax, bx) + radius + 1));
    const top = Math.max(0, Math.floor(Math.min(ay, by) - radius - 1));
    const bottom = Math.min(height - 1, Math.ceil(Math.max(ay, by) + radius + 1));
    for (let y = top; y <= bottom; y++) {
      for (let x = left; x <= right; x++) {
        const t = clamp(((x + .5 - ax) * dx + (y + .5 - ay) * dy) / lengthSquared, 0, 1);
        const distance = Math.hypot(ax + t * dx - x - .5, ay + t * dy - y - .5);
        if (distance > radius + .6) continue;
        const alpha = clamp(radius + .6 - distance, 0, 1) * opacity * (.55 + next() * .45);
        const i = (y * width + x) * 3;
        for (let c = 0; c < 3; c++) {
          result[i + c] = Math.round(result[i + c] * (1 - alpha) + pigment[c] * alpha);
        }
      }
    }
  }

  for (let pass = 0; pass < 3; pass++) {
    for (let y = 53; y < height - 43; y += pass === 0 ? 2.45 : 3.5) {
      for (let x = 45; x < 857; x += pass === 0 ? 2.65 : 3.65) {
        const px = x + (next() - .5) * 3.1;
        const py = y + (next() - .5) * 3.1;
        const color = sample(px, py);
        const load = weightOf(color);
        if (load < 9 || next() > clamp(load / 87 + .26, 0, 1)) continue;

        const gx = luminance(sample(px + 1.6, py)) - luminance(sample(px - 1.6, py));
        const gy = luminance(sample(px, py + 1.6)) - luminance(sample(px, py - 1.6));
        const alongEdge = Math.hypot(gx, gy) > 25 && next() > .22;
        const direction = alongEdge ? Math.atan2(gy, gx) + Math.PI / 2 :
          pencilDirections[name] + .11 * Math.sin(px / 80 + py / 63) + (pass === 2 ? .8 : 0);
        const angle = direction + (next() - .5) * (alongEdge ? .4 : .64);
        const length = (pass === 0 ? 6 : 3) + next() * (alongEdge ? 5 : pass === 0 ? 11 : 8);
        const dx = Math.cos(angle) * length;
        const dy = Math.sin(angle) * length;
        const taper = weightOf(sample(px + dx * .32, py + dy * .32)) < 8 ? .38 : 1;
        const tone = (next() - .5) * 22;
        const contrast = alongEdge ? .21 : pass === 0 ? .12 : .16;
        const pigment = color.map((v, i) => Math.round(clamp(v + (v - paper[i]) * contrast + tone)));
        const thickness = (.49 + next() * (pass === 0 ? 3.45 : 1.75)) * (alongEdge ? .84 : 1);
        const opacity = .42 + next() * .39;
        const midX = px + .12 * dy;
        const midY = py - .12 * dx;
        deposit(px - dx * .4, py - dy * .4, midX, midY, pigment, thickness, opacity);
        deposit(midX, midY, px + dx * .51 * taper, py + dy * .51 * taper, pigment, thickness * .78, opacity * .92);
      }
    }
  }
  return sharp(result, { raw: { width, height, channels: 3 } });
}

function liftPaper(pixels) {
  // Recover the pigment's opacity so the drawings sit cleanly on colored paper.
  const result = Buffer.alloc(pixels.length / 3 * 4);
  for (let i = 0, j = 0; i < pixels.length; i += 3, j += 4) {
    const color = [pixels[i], pixels[i + 1], pixels[i + 2]];
    const load = weightOf(color);
    if (load < 2.5) continue;
    const alpha = clamp((load - 2) / 22, 0, 1);
    for (let channel = 0; channel < 3; channel++) {
      result[j + channel] = Math.round(clamp(paper[channel] + (color[channel] - paper[channel]) / alpha));
    }
    result[j + 3] = Math.round(alpha * 255);
  }
  return result;
}

await mkdir(target, { recursive: true });
await mkdir(indexTarget, { recursive: true });
for (const [name, guide] of Object.entries(studies)) {
  const height = heights[name] ?? 650;
  const image = await drawPencilStudy(name, guide, height);
  const pixels = await image.clone().raw().toBuffer();
  await Promise.all([
    image.webp({ quality: 95 }).toFile(join(target, `${name}.webp`)),
    sharp(liftPaper(pixels), { raw: { width, height, channels: 4 } })
      .webp({ quality: 93, alphaQuality: 98 }).toFile(join(indexTarget, `${name}.webp`)),
  ]);
}
console.log(`Rendered ${Object.keys(studies).length} pencil drawings and index cut-outs.`);
