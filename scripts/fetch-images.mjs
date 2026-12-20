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
    await sharp(buf).resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
    ok++;
    console.log('[images]', name, 'ok');
  } catch (e) {
    console.warn('[images]', name, 'fehlgeschlagen:', e.message);
  }
}
console.log(`[images] ${ok}/${Object.keys(list).length} bereit`);

// Referenz-Videos unverändert übernehmen (public/vid/)
const vids = JSON.parse(await fs.readFile(new URL('./videos.json', import.meta.url), 'utf8'));
const vout = path.resolve('public/vid');
await fs.mkdir(vout, { recursive: true });
for (const [name, url] of Object.entries(vids)) {
  const target = path.join(vout, `${name}.mp4`);
  try { await fs.access(target); continue; } catch {}
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fs.writeFile(target, Buffer.from(await res.arrayBuffer()));
    console.log('[videos]', name, 'ok');
  } catch (e) { console.warn('[videos]', name, 'fehlgeschlagen:', e.message); }
}
