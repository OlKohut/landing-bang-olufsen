import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

// [файл, фон, колір тексту, текст, ширина, висота]
const items = [
  ['work-01', '#8ad8c9', '#ffffff', 'TEA &amp; CO', 800, 632],
  ['work-02', '#e9e9e9', '#f95858', 'PIECE PAPER', 800, 632],
  ['work-03', '#3d3d44', '#ffffff', 'VINYL COVER', 800, 632],
  ['work-04', '#d4b894', '#b8402f', 'VOLUME 19', 800, 632],
  ['work-05', '#2f3037', '#2cd5c4', 'MARK STUDIO', 800, 632],
  ['work-06', '#e8a392', '#ffffff', 'PAPER WEB', 800, 632],
  ['work-07', '#dcd8d4', '#3a3a3c', 'WALL ST.', 800, 632],
  ['work-08', '#f0aeb0', '#333333', 'CONA CUT', 800, 632],
  ['work-09', '#3b4558', '#ffffff', 'SEAL FABRIC', 800, 632],
  ['post-01', '#6b5645', '#ffffff', 'BRANDING', 800, 800],
  ['post-02', '#3f4048', '#ffffff', 'PAPER', 800, 800],
  ['post-03', '#7fc3dc', '#ffffff', 'LAYOUTS', 800, 800],
  ['post-04', '#26272b', '#ffffff', 'STUDIO', 800, 800],
];

await mkdir('images-src', { recursive: true });

for (const [name, bg, fg, text, w, h] of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle"
      font-family="Arial, sans-serif" font-weight="700" font-size="64"
      letter-spacing="4" fill="${fg}">${text}</text>
  </svg>`;

  await sharp(Buffer.from(svg)).jpeg({ quality: 92 }).toFile(`images-src/${name}.jpg`);
  console.log(`created images-src/${name}.jpg`);
}
