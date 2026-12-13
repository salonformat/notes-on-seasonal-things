import sharp from 'sharp';

for (const file of process.argv.slice(2)) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const pixels = width * height;
  const visited = new Uint8Array(pixels);
  const queue = new Int32Array(pixels);
  let head = 0, tail = 0;

  const isPaper = (p) => {
    const i = p * 4;
    if (data[i + 3] === 0) return true;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    return Math.min(r, g, b) >= 188 && Math.max(r, g, b) - Math.min(r, g, b) <= 72;
  };
  const add = (p) => {
    if (p < 0 || p >= pixels || visited[p] || !isPaper(p)) return;
    visited[p] = 1; queue[tail++] = p;
  };
  for (let x = 0; x < width; x++) { add(x); add((height - 1) * width + x); }
  for (let y = 0; y < height; y++) { add(y * width); add(y * width + width - 1); }
  while (head < tail) {
    const p = queue[head++], x = p % width;
    data[p * 4 + 3] = 0;
    if (x > 0) add(p - 1);
    if (x + 1 < width) add(p + 1);
    if (p >= width) add(p - width);
    if (p + width < pixels) add(p + width);
  }
  for (let p = 0; p < pixels; p++) {
    const i = p * 4, r = data[i], g = data[i + 1], b = data[i + 2];
    const light = Math.min(r, g, b), chroma = Math.max(r, g, b) - light;
    if (light >= 145 && chroma <= 105) data[i + 3] = 0;
  }
  const temp = `${file}.clean.png`;
  await sharp(data, { raw: info }).png().toFile(temp);
  await sharp(temp).png().toFile(file);
}
