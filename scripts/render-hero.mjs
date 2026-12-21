// Rendert das Hero-Video (public/vid/hero.mp4): Tag/Nacht-Lichtwechsel + Websites perspektivisch im Laptop.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const W = 1600, H = 900, FPS = 25, SEG = 6, XF = 0.6;
const S = W / 2000; // Ecken gemessen im 2000×1125-Motiv: TL TR BR BL
const Q = [[1110.6, 226.5], [1729.3, 268.8], [1663.5, 719.6], [1052.5, 631.7]].map(([x, y]) => [x * S, y * S]);
const BX = 836, BY = 176, BW = 556, BH = 408; // Ausschnitt um den Bildschirm
const day = 'public/img/gen/hero.webp', night = 'public/img/gen/hero-night.webp';
const refs = ['public/vid/omary.mp4', 'public/media/demo-hautwerk.mp4', 'public/vid/cityplaza.mp4', 'public/media/demo-lindenhof.mp4', 'public/vid/meydanci.mp4', 'public/media/demo-sonnenberg.mp4'];
const out = 'public/vid/hero.mp4', tmp = '/tmp/hero-render';

if (spawnSync('ffmpeg', ['-version']).status !== 0 || ![day, night, ...refs].every(existsSync)) {
  console.warn('[hero] ffmpeg oder Eingaben fehlen – kein Hero-Video'); process.exit(0);
}
mkdirSync(tmp, { recursive: true });
await sharp(day).resize(W, H, { fit: 'fill' }).png().toFile(`${tmp}/day.png`);
await sharp(night).resize(W, H, { fit: 'fill' }).png().toFile(`${tmp}/night.png`);
const pts = Q.map(([x, y]) => `${x - BX},${y - BY}`).join(' ');
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${BW}" height="${BH}"><rect width="100%" height="100%" fill="#000"/><polygon points="${pts}" fill="#fff"/></svg>`)).blur(0.5).png().toFile(`${tmp}/mask.png`);

const N = refs.length, L = N * (SEG - XF); // nahtloser Loop
const args = ['-y', '-hide_banner', '-loglevel', 'error'];
[...refs, refs[0]].forEach((r) => args.push('-stream_loop', '-1', '-t', String(SEG), '-i', r));
const I = N + 1;
args.push('-loop', '1', '-framerate', String(FPS), '-t', String(L), '-i', `${tmp}/day.png`,
  '-loop', '1', '-framerate', String(FPS), '-t', String(L), '-i', `${tmp}/night.png`,
  '-loop', '1', '-framerate', String(FPS), '-t', String(L), '-i', `${tmp}/mask.png`);
const [tl, tr, br, bl] = Q.map(([x, y]) => [(x - BX).toFixed(1), (y - BY).toFixed(1)]);
let f = '';
for (let i = 0; i <= N; i++) f += `[${i}:v]scale=960:600:force_original_aspect_ratio=increase,crop=960:600:(iw-960)/2:0,setsar=1,fps=${FPS},format=yuv420p,settb=AVTB[r${i}];`;
let last = 'r0';
for (let i = 1; i <= N; i++) { f += `[${last}][r${i}]xfade=fade:duration=${XF}:offset=${(i * (SEG - XF)).toFixed(2)}[x${i}];`; last = `x${i}`; }
f += `[${last}]trim=${XF}:${L + XF},setpts=PTS-STARTPTS,scale=${BW}:${BH},`;
f += `perspective=x0=${tl[0]}:y0=${tl[1]}:x1=${tr[0]}:y1=${tr[1]}:x2=${bl[0]}:y2=${bl[1]}:x3=${br[0]}:y3=${br[1]}:sense=destination,format=yuva420p[scr];`;
f += `[${I + 2}:v]format=gray[m];[scr][m]alphamerge[scra];`;
// Tag → Nacht → Tag, passend zur Loop-Länge
const a = L * 0.27, b = L * 0.68, d = L * 0.12;
f += `[${I + 1}:v]format=yuva420p,fade=in:st=${a.toFixed(2)}:d=${d.toFixed(2)}:alpha=1,fade=out:st=${b.toFixed(2)}:d=${d.toFixed(2)}:alpha=1[n];`;
f += `[${I}:v][n]overlay=0:0[bg];[bg][scra]overlay=${BX}:${BY},format=yuv420p[v]`;
args.push('-filter_complex', f, '-map', '[v]', '-t', String(L), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', out);
const t0 = Date.now();
const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
console.log(r.status === 0 ? `[hero] ${out} gerendert (${((Date.now() - t0) / 1000).toFixed(0)} s)` : '[hero] Rendering fehlgeschlagen');
