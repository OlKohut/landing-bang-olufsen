import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'images-src';
const OUT = 'src/assets/images';
const WIDTHS = [400, 800, 1200, 1440, 2880];

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((file) => /\.(jpe?g|png)$/i.test(file));

for (const file of files) {
  const name = path.parse(file).name;
  const { width: sourceWidth } = await sharp(path.join(SRC, file)).metadata();

  // не збільшуємо зображення: лише ширини, що не перевищують оригінал
  for (const width of WIDTHS.filter((w) => w <= sourceWidth)) {
    const base = sharp(path.join(SRC, file)).resize({ width });

    await Promise.all([
      base.clone().avif({ quality: 50 }).toFile(`${OUT}/${name}-${width}.avif`),
      base.clone().webp({ quality: 75 }).toFile(`${OUT}/${name}-${width}.webp`),
      base.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}/${name}-${width}.jpg`),
    ]);
  }

  console.log(`done: ${file}`);
}
