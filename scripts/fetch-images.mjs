// Lädt die generierten Bilder beim Build herunter und speichert sie als WebP unter public/img/gen/.
// So werden alle Bilder vom eigenen Server ausgeliefert (DSGVO, Performance).
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const list = JSON.parse(await fs.readFile(new URL('./images.json', import.meta.url), 'utf8'));
const out = path.resolve('public/img/gen');
await fs.mkdir(out, { recursive: true });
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
    if (name.startsWith('proj-')) img = sharp(await img.trim({ background: '#000000', threshold: 30 }).toBuffer());
    await img.resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
    ok++;
    console.log('[images]', name, 'ok');
  } catch (e) {
    console.warn('[images]', name, 'fehlgeschlagen:', e.message);
  }
}
console.log(`[images] ${ok}/${Object.keys(list).length} bereit`);
