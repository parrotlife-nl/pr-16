// Copies self-hosted font files from npm packages into public/fonts (no Google Fonts requests).
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
const files = [
  ['node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2', 'archivo-wdth-normal.woff2'],
  ['node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-italic.woff2', 'archivo-wght-italic.woff2'],
  ['node_modules/@fontsource/share-tech-mono/files/share-tech-mono-latin-400-normal.woff2', 'share-tech-mono.woff2'],
];
mkdirSync('public/fonts', { recursive: true });
for (const [src, dest] of files) {
  if (existsSync(src)) copyFileSync(src, `public/fonts/${dest}`);
  else console.warn(`[fonts] missing ${src}; run npm install. The app falls back to system fonts.`);
}
console.log('[fonts] done');
