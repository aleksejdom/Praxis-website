import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s) as any) as T[];

/* ---------- Header: Hintergrund + beim Runterscrollen ausblenden ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const mobileCta = document.querySelector<HTMLElement>('[data-mobile-cta]');
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 40);
  header?.classList.toggle('hide', y > 400 && y > lastY);
  mobileCta?.classList.toggle('show', y > window.innerHeight * 0.7);
  lastY = y;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Accordion Grid mit Bildwechsel ---------- */
const acc = document.querySelector('[data-acc]');
if (acc) {
  const items = $$('[data-acc-item]', acc);
  const imgs = $$('[data-acc-img]', acc);
  const open = (i: number) => {
    items.forEach((it, j) => {
      it.classList.toggle('open', j === i);
      it.querySelector('button')!.setAttribute('aria-expanded', String(j === i));
    });
    imgs.forEach((im, j) => im.classList.toggle('on', j === i));
  };
  // Maus: beim Überfahren öffnen (mit kurzer Verzögerung gegen Flackern)
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let t: number | undefined;
  items.forEach((item, i) => {
    const btn = item.querySelector('button')!;
    if (canHover) {
      item.addEventListener('mouseenter', () => { clearTimeout(t); t = window.setTimeout(() => open(i), 120); });
      item.addEventListener('mouseleave', () => clearTimeout(t));
    }
    // Klick, Touch und Tastatur
    btn.addEventListener('click', () => open(i));
  });
}


/* ---------- Öffnungszeiten-Simulation (Beispielpraxis) ---------- */
const hoursEl = document.querySelector<HTMLElement>('[data-hours]');
if (hoursEl) {
  // Beispiel-Öffnungszeiten: [Tag]: [[von, bis], ...] in Minuten
  const H: Record<number, [number, number][]> = {
    1: [[480, 720], [840, 1080]], 2: [[480, 720], [840, 1080]], 3: [[480, 720]], 4: [[480, 720], [840, 1080]], 5: [[480, 720]], 6: [], 0: [],
  };
  const fmt = (m: number) => `${Math.floor(m / 60)}${m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''} Uhr`;
  const parts = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const map: Record<string, number> = { So: 0, Mo: 1, Di: 2, Mi: 3, Do: 4, Fr: 5, Sa: 6 };
  const wd = map[(parts.find((p) => p.type === 'weekday')?.value || 'Mo').replace('.', '')] ?? 1;
  const now = Number(parts.find((p) => p.type === 'hour')?.value) * 60 + Number(parts.find((p) => p.type === 'minute')?.value);
  hoursEl.querySelector(`[data-d="${wd}"]`)?.classList.add('today');
  const slot = H[wd].find(([a, b]) => now >= a && now < b);
  const text = hoursEl.querySelector('[data-hours-text]')!;
  if (slot) text.textContent = `Heute geöffnet · bis ${fmt(slot[1])}`;
  else {
    hoursEl.classList.add('closed');
    const later = H[wd].find(([a]) => a > now);
    if (later) text.textContent = `Gerade geschlossen · ab ${fmt(later[0])} wieder da`;
    else {
      let d = (wd + 1) % 7, n = 1; while (!H[d].length && n < 7) { d = (d + 1) % 7; n++; }
      const names = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
      text.textContent = `Heute geschlossen · ${n === 1 ? 'morgen' : names[d]} ab ${fmt(H[d][0][0])}`;
    }
  }
}

/* ---------- Konfigurator (Schritt für Schritt) ---------- */
const cfg = document.querySelector<HTMLFormElement>('[data-cfg]');
if (cfg) {
  cfg.classList.add('js');
  const steps = $$('[data-step]', cfg);
  const bar = cfg.querySelector<HTMLElement>('[data-cfg-bar]')!;
  const count = cfg.querySelector<HTMLElement>('[data-cfg-count]')!;
  const back = cfg.querySelector<HTMLButtonElement>('[data-cfg-back]')!;
  const next = cfg.querySelector<HTMLButtonElement>('[data-cfg-next]')!;
  const nextLabel = next.querySelector('span')!;
  const status = cfg.querySelector<HTMLElement>('[data-cfg-status]')!;
  let cur = 0;
  let autoT = 0;
  let shownAt = 0;
  const show = (i: number) => {
    clearTimeout(autoT);
    shownAt = Date.now();
    cur = i;
    steps.forEach((s, j) => s.classList.toggle('active', j === i));
    bar.style.width = `${((i + 1) / steps.length) * 100}%`;
    count.textContent = `Frage ${i + 1} von ${steps.length}`;
    back.hidden = i === 0;
    nextLabel.textContent = i === steps.length - 1 ? 'Angebot anfordern' : 'Weiter';
    status.textContent = '';
    if (!reduce) gsap.fromTo(steps[i], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .45, ease: 'power3.out' });
  };
  const valid = (i: number) => {
    const s = steps[i];
    if (s.hasAttribute('data-multi')) return true;
    const radios = $$<HTMLInputElement>('input[type=radio]', s);
    if (radios.length) return radios.some((r) => r.checked);
    return $$<HTMLInputElement>('input[required]', s).every((inp) => inp.type === 'checkbox' ? inp.checked : inp.checkValidity());
  };
  // Einfachauswahl springt automatisch weiter
  steps.forEach((s, i) => {
    if (s.hasAttribute('data-multi') || s.hasAttribute('data-last')) return;
    $$<HTMLInputElement>('input[type=radio]', s).forEach((r) => r.addEventListener('change', () => { clearTimeout(autoT); autoT = window.setTimeout(() => { if (cur === i) show(Math.min(i + 1, steps.length - 1)); }, 260); }));
  });
  back.addEventListener('click', () => show(Math.max(0, cur - 1)));
  cfg.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Doppelklick-Schutz: direkt nach automatischem Weiterspringen nicht nochmal springen
    if (Date.now() - shownAt < 700) return;
    if (!valid(cur)) { status.textContent = cur === steps.length - 1 ? 'Bitte Praxisname, Name, E-Mail und Einwilligung angeben.' : 'Bitte wählen Sie eine Antwort.'; return; }
    if (cur < steps.length - 1) { show(cur + 1); return; }
    status.textContent = 'Wird gesendet …';
    const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch('/api/anfrage', { method: 'POST', body: new FormData(cfg), headers: { accept: 'application/json' }, signal: ctrl.signal }).catch(() => null);
    clearTimeout(to);
    if (!res?.ok) { status.textContent = 'Das hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie direkt.'; return; }
    const data = await res.json().catch(() => ({}));
    cfg.classList.add('sent');
    const done = cfg.querySelector<HTMLElement>('[data-cfg-done]')!;
    done.hidden = false;
    if (data.range) cfg.querySelector<HTMLElement>('[data-cfg-range]')!.textContent = `Erste Einschätzung: ${data.range}`;
    done.focus();
  });
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  show(0);
}

/* ---------- GSAP: nur ohne „Bewegung reduzieren“ ---------- */
// Animationen spielen beim Hinein-Scrollen in beide Richtungen und laufen beim Verlassen zurück
const TA = 'play reverse play reverse';
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  document.fonts.ready.then(() => {
    // Split Text Reveal (zeilenweise mit Maske)
    $$('[data-split]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines', linesClass: 'split-line', mask: 'lines', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .09,
          scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 8%', toggleActions: TA } }) });
      return split;
    });

    // Staggered Word Animation
    $$('[data-stagger]').forEach((el) => {
      SplitText.create(el, { type: 'words', autoSplit: true,
        onSplit: (self) => gsap.from(self.words, { autoAlpha: 0, y: 18, filter: 'blur(6px)', duration: .8, ease: 'power3.out', stagger: .035,
          scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 8%', toggleActions: TA } }) });
    });

    // Scroll Text Highlight
    $$('[data-highlight]').forEach((el) => {
      SplitText.create(el, { type: 'words', autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words, { opacity: .16 }, { opacity: 1, ease: 'none', stagger: .1,
          scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 45%', scrub: true } }) });
    });

    // Fade up
    $$('[data-reveal]').forEach((el) => gsap.from(el, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 8%', toggleActions: TA } }));

    // Bento gestaffelt
    $$('[data-bento]').forEach((grid) => gsap.from(grid.children, { autoAlpha: 0, y: 50, scale: .97, duration: 1, ease: 'power3.out', stagger: .07, clearProps: 'transform',
      scrollTrigger: { trigger: grid, start: 'top 82%', end: 'bottom 8%', toggleActions: TA } }));


    // Bento: Maus-Spotlight
    $$('[data-tile]').forEach((tile) => tile.addEventListener('pointermove', (e) => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
      tile.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));

    // Kachel „Gefunden werden“: Suche tippen, Praxis klettert auf Platz 1
    const serp = document.querySelector<HTMLElement>('[data-serp]');
    if (serp) {
      const q = serp.querySelector<HTMLElement>('[data-serp-q]')!;
      const full = q.textContent || '';
      const top = serp.querySelector<HTMLElement>('[data-serp-top]')!;
      const others = $$('[data-serp-other]', serp);
      const stars = serp.querySelector<HTMLElement>('[data-stars]')!;
      const rank = serp.querySelector<HTMLElement>('.rank')!;
      const step = () => top.offsetHeight + 10;
      const typed = { n: 0 };
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.2, paused: true });
      tl.set(typed, { n: 0 })
        .set([top, ...others], { autoAlpha: 0, y: 0 })
        .set(rank, { scale: 0, autoAlpha: 0 })
        .set(stars, { clipPath: 'inset(0 100% 0 0)' })
        .to(typed, { n: full.length, duration: 1.2, ease: 'none', onUpdate: () => { q.textContent = full.slice(0, Math.round(typed.n)); } })
        .add(() => { gsap.set(top, { y: step() * 2 }); gsap.set(others, { y: -step() }); })
        .to([...others, top], { autoAlpha: 1, duration: .4, stagger: .12 })
        .to(top, { y: 0, duration: 1, ease: 'expo.inOut' }, '+=.4')
        .to(others, { y: 0, duration: 1, ease: 'expo.inOut' }, '<')
        .to(stars, { clipPath: 'inset(0 0% 0 0)', duration: .8, ease: 'power2.out' })
        .to(rank, { scale: 1, autoAlpha: 1, duration: .5, ease: 'back.out(2.5)' }, '-=.3');
      ScrollTrigger.create({ trigger: serp, start: 'top 85%', end: 'bottom top', onToggle: (st) => st.isActive ? tl.play() : tl.pause() });
    }

    // Kachel „Entlasten“: Frage → Antwort → Termin
    const chat = document.querySelector<HTMLElement>('[data-chat]');
    if (chat) {
      const [qb, ab, hrs, toast, notice] = Array.from(chat.children) as HTMLElement[];
      const all = [qb, ab, hrs, toast, notice];
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.8, paused: true });
      tl.set(all, { autoAlpha: 0, y: 14, scale: .96 })
        .to(qb, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(2)' }, .3)
        .to(ab, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(2)' }, '+=.7')
        .to(hrs, { autoAlpha: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(2)' }, '+=.5')
        .from(hrs.querySelectorAll('.h-days span'), { y: 8, autoAlpha: 0, duration: .3, stagger: .05 }, '<.1')
        .to(toast, { autoAlpha: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(2.2)' }, '+=.9')
        .to(notice, { autoAlpha: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(2)' }, '+=.7')
        .to(all, { autoAlpha: 0, y: -8, duration: .4, stagger: .05 }, '+=2.6');
      ScrollTrigger.create({ trigger: chat, start: 'top 90%', end: 'bottom top', onToggle: (st) => st.isActive ? tl.play() : tl.pause() });
    }

    // Kachel „Neue MFAs finden“: Bewerbungen kommen rein
    const apps = document.querySelector<HTMLElement>('[data-apps]');
    if (apps) {
      const items = Array.from(apps.children) as HTMLElement[];
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true });
      tl.set(items, { autoAlpha: 0, x: 40 })
        .to(items, { autoAlpha: 1, x: 0, duration: .6, ease: 'power3.out', stagger: .9 }, .3)
        .to(items, { autoAlpha: 0, x: -20, duration: .4, stagger: .08 }, '+=2.6');
      ScrollTrigger.create({ trigger: apps, start: 'top 90%', end: 'bottom top', onToggle: (st) => st.isActive ? tl.play() : tl.pause() });
    }



    // „Das bekommen Sie“: Listenpunkte nacheinander
    $$('[data-list]').forEach((list) => {
      const items = list.querySelectorAll('li');
      const tl = gsap.timeline({ scrollTrigger: { trigger: list, start: 'top 85%', end: 'bottom 8%', toggleActions: TA } });
      tl.from(items, { autoAlpha: 0, x: -40, duration: .7, ease: 'power3.out', stagger: .07 })
        .from(list.querySelectorAll('li svg'), { scale: 0, rotate: -90, duration: .5, ease: 'back.out(3)', stagger: .07 }, .2);
    });


    // Risiko-Sektion: Linien zeichnen, Icons und Texte erscheinen
    $$('[data-g]').forEach((grid) => {
      const items = grid.querySelectorAll('.g-item');
      const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start: 'top 85%', end: 'bottom 8%', toggleActions: TA } });
      tl.from(grid.querySelectorAll('.g-line'), { scaleX: 0, duration: 1.1, ease: 'expo.inOut', stagger: .15 })
        .from(grid.querySelectorAll('.g-item svg'), { scale: 0, rotate: -45, autoAlpha: 0, duration: .6, ease: 'back.out(2.5)', stagger: .15 }, .4)
        .from(grid.querySelectorAll('.g-item h3, .g-item p'), { autoAlpha: 0, y: 24, duration: .7, ease: 'power3.out', stagger: .08 }, .5);
      void items;
    });

    // Wartungsverträge: Karten und Listenpunkte
    $$('[data-care]').forEach((grid) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start: 'top 85%', end: 'bottom 8%', toggleActions: TA } });
      tl.from(grid.children, { autoAlpha: 0, y: 60, rotate: (i: number) => (i ? 1.5 : -1.5), duration: 1, ease: 'expo.out', stagger: .15 })
        .from(grid.querySelectorAll('li'), { autoAlpha: 0, x: -20, duration: .5, ease: 'power3.out', stagger: .05 }, .4)
        .from(grid.querySelectorAll('.badge'), { scale: 0, duration: .5, ease: 'back.out(3)' }, .7);
    });


    // CTA-Kachel: filigrane Outline zeichnet sich im Loop
    const art = document.querySelector<SVGSVGElement>('[data-cta-art]');
    if (art) {
      const shapes = Array.from(art.querySelectorAll<SVGGeometryElement>('rect, path, circle'));
      shapes.forEach((el) => { const l = el.getTotalLength(); gsap.set(el, { strokeDasharray: l, strokeDashoffset: l }); });
      const base = shapes.filter((e) => !e.classList.contains('hl'));
      const hl = shapes.filter((e) => e.classList.contains('hl'));
      const tl = gsap.timeline({ repeat: -1, repeatDelay: .8, paused: true });
      tl.to(base, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: .06 })
        .to(hl, { strokeDashoffset: 0, duration: 1, ease: 'power2.out', stagger: .25 })
        .to(art, { opacity: .35, duration: .6 }, '+=1.6')
        .add(() => shapes.forEach((el) => gsap.set(el, { strokeDashoffset: el.getTotalLength() })))
        .set(art, { opacity: 1 });
      ScrollTrigger.create({ trigger: art, start: 'top 95%', end: 'bottom top', onToggle: (st) => st.isActive ? tl.play() : tl.pause() });
    }

    // Wachstum: Balken füllen sich
    $$('[data-bars]').forEach((el) => gsap.from(el.querySelectorAll('i'), { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.out', stagger: .15,
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 8%', toggleActions: TA } }));

    // Hero-Parallax + Bild-Reveal
    const hero = document.querySelector('[data-parallax]');
    if (hero) {
      gsap.from(hero, { clipPath: 'inset(0 0 0 100% round 40px)', duration: 1.6, ease: 'expo.inOut' });
      gsap.to(hero, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      // Loop: langsamer Kamera-Push wie eine Echtzeitaufnahme
      gsap.fromTo(hero.querySelector('[data-hero-img]'), { scale: 1.02, xPercent: 0 }, { scale: 1.1, xPercent: -2, duration: 18, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    }
    const fx = document.querySelector<HTMLElement>('[data-hero-fx]');
    if (fx) {
      // Wanderndes Tageslicht
      gsap.to(fx.querySelector('.light'), { xPercent: 60, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      // Abstrakter Ring dreht langsam
      gsap.to(fx.querySelector('.ring'), { rotate: 360, duration: 60, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
      // Puls-Linie zeichnet sich wiederholt
      const ecg = fx.querySelector<SVGPathElement>('.ecg path')!;
      const len = ecg.getTotalLength();
      gsap.set(ecg, { strokeDasharray: len, strokeDashoffset: len });
      gsap.timeline({ repeat: -1, repeatDelay: .6 })
        .to(ecg, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut' })
        .to(ecg, { strokeDashoffset: -len, duration: 1.6, ease: 'power2.in' }, '+=.8');
      // Benachrichtigungen im Wechsel
      const notes = Array.from(fx.querySelectorAll<HTMLElement>('.note'));
      const nt = gsap.timeline({ repeat: -1, delay: 1.4 });
      notes.forEach((n) => {
        nt.fromTo(n, { autoAlpha: 0, y: 24, scale: .94, filter: 'blur(6px)' }, { autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: .7, ease: 'back.out(1.8)' })
          .to(n, { y: -6, duration: 1.8, ease: 'sine.inOut' })
          .to(n, { autoAlpha: 0, y: -24, filter: 'blur(6px)', duration: .5, ease: 'power2.in' });
      });
      ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onToggle: (st) => st.isActive ? nt.play() : nt.pause() });
    }

    // Projekte: Reveal beim Scrollen + Parallax
    $$('[data-proj-frame]').forEach((frame) => {
      const media = frame.querySelector('[data-proj-media]');
      const cap = frame.parentElement?.querySelector('[data-proj-cap]');
      const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 85%', end: 'bottom 8%', toggleActions: TA } });
      tl.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.4, ease: 'expo.inOut' })
        .fromTo(media, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, '<.1');
      if (cap) tl.from(cap.children, { autoAlpha: 0, y: 20, duration: .8, stagger: .1, ease: 'power3.out' }, '-=1.2');
      gsap.fromTo(media, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Projekte: WebGL-Shader beim Mouse-over (Linse + leichter Farbversatz)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) initProjectShaders();

    // Ablauf: Fortschrittslinie
    const prog = document.querySelector('[data-progress]');
    if (prog) gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  });
});

/* ---------- WebGL-Shader für Projektbilder ---------- */
function initProjectShaders() {
  const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; v.y = 1. - v.y; gl_Position = vec4(p, 0., 1.); }`;
  const FS = `precision mediump float;
    varying vec2 v; uniform sampler2D t; uniform vec2 m; uniform float h; uniform float time; uniform vec2 cover;
    void main(){
      vec2 uv = (v - .5) * cover + .5;
      vec2 d = v - m;
      float dist = length(d * vec2(1.4, 1.));
      float lens = h * smoothstep(.45, .0, dist);
      uv -= d * lens * .18;
      uv += vec2(sin(v.y * 12. + time * 1.6), cos(v.x * 10. + time * 1.3)) * .004 * h;
      float shift = .006 * lens + .002 * h;
      vec4 c = texture2D(t, uv);
      c.r = texture2D(t, uv + vec2(shift, 0.)).r;
      c.b = texture2D(t, uv - vec2(shift, 0.)).b;
      c.rgb += lens * .06;
      gl_FragColor = c;
    }`;
  $$<HTMLElement>('[data-proj-frame]').forEach((frame) => {
    const media = frame.querySelector<HTMLElement>('[data-proj-media]')!;
    const img = media.querySelector<HTMLImageElement>('img')!;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    media.appendChild(canvas);
    const gl = canvas.getContext('webgl', { premultipliedAlpha: false, antialias: true });
    if (!gl) { canvas.remove(); return; }
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uM = U('m'), uH = U('h'), uT = U('time'), uC = U('cover');
    const tex = gl.createTexture();
    let ready = false;
    const state = { mx: .5, my: .5, tx: .5, ty: .5, h: 0, th: 0 };
    const size = () => {
      const r = media.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (img.naturalWidth) {
        const ca = r.width / r.height, ia = img.naturalWidth / img.naturalHeight;
        gl.uniform2f(uC, ca > ia ? 1 : ca / ia, ca > ia ? ia / ca : 1);
      }
    };
    const upload = () => {
      try {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        ready = true; size(); draw(0); media.classList.add('gl');
      } catch { canvas.remove(); }
    };
    let raf = 0;
    const draw = (t: number) => {
      state.mx += (state.tx - state.mx) * .1; state.my += (state.ty - state.my) * .1; state.h += (state.th - state.h) * .08;
      gl.uniform2f(uM, state.mx, state.my); gl.uniform1f(uH, state.h); gl.uniform1f(uT, t / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const loop = (t: number) => {
      draw(t);
      if (state.th > 0 || state.h > .002) raf = requestAnimationFrame(loop); else { raf = 0; state.h = 0; draw(t); }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    if (img.complete && img.naturalWidth) upload(); else img.addEventListener('load', upload, { once: true });
    new ResizeObserver(() => { if (ready) { size(); draw(performance.now()); } }).observe(media);

    // Eigener Cursor-Ring
    const cursor = document.createElement('span'); cursor.className = 'proj-cursor'; cursor.setAttribute('aria-hidden', 'true');
    frame.appendChild(cursor);
    frame.addEventListener('pointerenter', () => { state.th = 1; kick(); gsap.to(cursor, { scale: 1, duration: .4, ease: 'back.out(2)' }); });
    frame.addEventListener('pointerleave', () => { state.th = 0; state.tx = .5; state.ty = .5; kick(); gsap.to(cursor, { scale: 0, duration: .3 }); });
    frame.addEventListener('pointermove', (e) => {
      const r = media.getBoundingClientRect(); const f = frame.getBoundingClientRect();
      state.tx = (e.clientX - r.left) / r.width; state.ty = (e.clientY - r.top) / r.height;
      gsap.to(cursor, { x: e.clientX - f.left, y: e.clientY - f.top, duration: .35, ease: 'power3.out' });
      kick();
    });
  });
}
