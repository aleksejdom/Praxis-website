// Lädt die generierten Bilder beim Build herunter und speichert sie als WebP unter public/img/gen/.
// So werden alle Bilder vom eigenen Server ausgeliefert (DSGVO, Performance).
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const list = JSON.parse(await fs.readFile(new URL('./images.json', import.meta.url), 'utf8'));
const out = path.resolve('public/img/gen');
await fs.mkdir(out, { recursive: true });
// Entfernt dunkle Balken oben/unten (zeilenweise Helligkeit prüfen)
async function cropBars(buf) {
  const { data, info } = await sharp(buf).greyscale().raw().toBuffer({ resolveWithObject: true });
  const rowMean = (y) => { let s = 0; for (let x = 0; x < info.width; x++) s += data[y * info.width + x]; return s / info.width; };
  let top = 0, bottom = info.height - 1;
  while (top < info.height / 4 && rowMean(top) < 40) top++;
  while (bottom > info.height * 3 / 4 && rowMean(bottom) < 40) bottom--;
  // Mindestens 5,5 % oben/unten (Letterbox der 16:9-Vorschaubilder), plus 2 px Sicherheit
  const minBar = Math.round(info.height * 0.055);
  top = Math.max(top + 2, minBar); bottom = Math.min(bottom - 2, info.height - 1 - minBar);
  const height = bottom - top + 1;
  console.log('[images] Balken entfernt:', top, info.height - 1 - bottom);
  return sharp(buf).extract({ left: 0, top, width: info.width, height });
}

let ok = 0;
for (const [name, url] of Object.entries(list)) {
  const target = path.join(out, `${name}.webp`);
  try { await fs.access(target); ok++; continue; } catch {}
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    let img = sharp(buf);
    // Referenz-Screenshots: schwarze Balken (Letterbox) oben/unten abschneiden
    if (name.startsWith('proj-')) img = await cropBars(buf);
    await img.resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
    ok++;
    console.log('[images]', name, 'ok');
  } catch (e) {
    console.warn('[images]', name, 'fehlgeschlagen:', e.message);
  }
}
console.log(`[images] ${ok}/${Object.keys(list).length} bereit`);
