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

// Satoshi (Fontshare, ITF Free Font License) beim Build lokal speichern – kein Laden von Fremdservern im Browser
try {
  const fdir = path.resolve('public/fonts/satoshi');
  await fs.mkdir(fdir, { recursive: true });
  const cssUrl = 'https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900,301,401,501,701&display=swap';
  let css = await (await fetch(cssUrl)).text();
  const urls = [...new Set([...css.matchAll(/url\(['"]?(\/\/[^'")]+|https?:\/\/[^'")]+)['"]?\)/g)].map((m) => m[1]))];
  for (const u of urls) {
    const full = u.startsWith('//') ? 'https:' + u : u;
    const name = path.basename(new URL(full).pathname);
    const target = path.join(fdir, name);
    try { await fs.access(target); } catch {
      const r = await fetch(full); if (!r.ok) throw new Error(`HTTP ${r.status} ${name}`);
      await fs.writeFile(target, Buffer.from(await r.arrayBuffer()));
    }
    css = css.split(u).join(`/fonts/satoshi/${name}`);
  }
  await fs.writeFile(path.join(fdir, 'satoshi.css'), css);
  console.log('[fonts] Satoshi:', urls.length, 'Dateien');
} catch (e) { console.warn('[fonts] Satoshi fehlgeschlagen:', e.message); }
