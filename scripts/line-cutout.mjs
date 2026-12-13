import sharp from 'sharp';

for (let i = 2; i < process.argv.length; i += 2) {
  const input = process.argv[i], output = process.argv[i + 1];
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let p = 0; p < data.length; p += 4) {
    const light = Math.min(data[p], data[p + 1], data[p + 2]);
    data[p + 3] = light >= 150 ? 0 : light <= 105 ? 255 : Math.round((150 - light) * 255 / 45);
  }
  await sharp(data, { raw: info }).png().toFile(output);
}
