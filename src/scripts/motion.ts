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

    // Textmarker (Copic gelb) – zieht beim Scrollen über die Schlüsselwörter
    document.querySelectorAll<HTMLElement>('[data-mark]').forEach((m) => {
      gsap.fromTo(m, { backgroundSize: '0% 72%' }, { backgroundSize: '100% 72%', ease: 'none', immediateRender: true,
        scrollTrigger: { trigger: m, start: 'top 80%', end: 'top 52%', scrub: 0.6 } });
    });

    // Wachstum: Balken füllen sich
    $$('[data-bars]').forEach((el) => gsap.from(el.querySelectorAll('i'), { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.out', stagger: .15,
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 8%', toggleActions: TA } }));

    // Hero-Parallax + Bild-Reveal
    const hero = document.querySelector('[data-parallax]');
    if (hero) {
      gsap.from(hero, { clipPath: 'inset(0 0 0 100% round 40px)', duration: 1.6, ease: 'expo.inOut' });
      gsap.to(hero, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }


    // Referenzen: Stapelkarten – wachsen beim Reinscrollen auf volle Größe, dann sticky
    const cards = $$<HTMLElement>('[data-stack-card]');
    cards.forEach((card, i) => {
      const inner = card.querySelector<HTMLElement>('[data-stack-inner]')!;
      const stickyTop = () => parseFloat(getComputedStyle(card).top) || 0;
      gsap.fromTo(inner, { scale: .82, y: 60 }, { scale: 1, y: 0, ease: 'none', immediateRender: true,
        scrollTrigger: { trigger: card, start: 'top bottom', end: () => `top ${stickyTop()}px`, scrub: .5, invalidateOnRefresh: true } });
      const next = cards[i + 1];
      if (next) {
        const nextTop = () => parseFloat(getComputedStyle(next).top) || 0;
        gsap.fromTo(card, { scale: 1 }, { scale: .93, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${nextTop()}px`, scrub: .5, invalidateOnRefresh: true } });
      }
    });

    // Ablauf: Fortschrittslinie
    const prog = document.querySelector('[data-progress]');
    if (prog) gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  });
});


// Scroll-Positionen neu berechnen, sobald Bilder/Schriften nachladen (verhindert falsche Trigger-Punkte)
{
  let t = 0;
  const refresh = () => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 150); };
  document.querySelectorAll('img').forEach((img) => { if (!img.complete) img.addEventListener('load', refresh, { once: true }); });
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh);
}

// Referenz-Videos: nur die aktive (oberste) Karte spielt ihr Video ab
{
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-stack-card]'));
  const vids = cards.map((c) => c.querySelector('video') as HTMLVideoElement);
  let active = -1;
  const load = (v?: HTMLVideoElement) => {
    if (!v || v.src || !v.dataset.src) return;
    v.addEventListener('loadeddata', () => v.classList.add('ready'), { once: true });
    v.preload = 'auto'; v.src = v.dataset.src; v.load();
  };
  // Alle Videos rechtzeitig vorladen, sobald die Sektion in die Nähe kommt (kein Aufblitzen)
  const stack = document.querySelector('[data-stack]');
  if (stack) {
    const pre = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { vids.forEach(load); pre.disconnect(); } }, { rootMargin: '150% 0px' });
    pre.observe(stack);
  }
  const setActive = (i: number) => {
    if (i === active) return;
    active = i;
    vids.forEach((v, k) => {
      if (k === i) { load(v); if (!reduce) v.play().catch(() => {}); }
      else v.pause();
    });
  };
  cards.forEach((card, i) => {
    ScrollTrigger.create({
      trigger: card,
      start: () => `top ${(parseFloat(getComputedStyle(card).top) || 0) + window.innerHeight * 0.25}px`,
      endTrigger: cards[i + 1] || card,
      end: () => cards[i + 1] ? `top ${(parseFloat(getComputedStyle(cards[i + 1]).top) || 0) + window.innerHeight * 0.25}px` : 'bottom top',
      invalidateOnRefresh: true,
      onToggle: (st) => { if (st.isActive) setActive(i); else if (active === i) { vids[i].pause(); active = -1; } },
    });
  });
}

// Recruiting-Demo: Bewerbung in 2 Minuten – als Loop
{
  const box = document.querySelector<HTMLElement>('[data-jobdemo]');
  if (box && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const q = <T extends Element = HTMLElement>(s: string) => box.querySelector(s) as T;
    const list = q('.jm-list'), form = q('.jm-form'), done = q('.jm-done');
    const cursor = q('[data-cursor]'), apply = q('[data-apply]'), job1 = q('[data-job1]');
    const typeEl = q('[data-type]'), chip = q('[data-chip]'), file = q('[data-file]'), bar = q('[data-bar]');
    const send = q('[data-send]'), ok = box.querySelector('.jm-ok path') as SVGPathElement, toast = q('[data-toast]'), step = q('[data-step]');
    const pos = (el: HTMLElement) => { const b = box.getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: r.left - b.left + r.width * .6 - 11, y: r.top - b.top + r.height * .5 - 11 }; };
    const moveTo = (el: HTMLElement, d = .8) => ({ x: () => pos(el).x, y: () => pos(el).y, duration: d, ease: 'power2.inOut' });
    const click = (el: HTMLElement) => [{ scale: .8, duration: .12 }, { scale: 1, duration: .2 }];
    const name = 'Laura M.';
    const tl = gsap.timeline({ repeat: -1, repeatDelay: .6, paused: true, defaults: { ease: 'power2.out' } });
    tl.set([form, done], { autoAlpha: 0 }).set(list, { autoAlpha: 1, y: 0 }).set(toast, { autoAlpha: 0, y: 20 })
      .set(cursor, { autoAlpha: 0, x: () => box.clientWidth * .5, y: 220 }).set(typeEl, { textContent: '' })
      .call(() => { chip.classList.remove('on'); step.textContent = '1/3'; })
      .set(file, { opacity: 0 }).set(bar, { scaleX: 0 }).set(ok, { strokeDashoffset: 24 })
      .to(cursor, { autoAlpha: 1, duration: .3 }, '+=.5')
      .to(cursor, moveTo(apply, 1))
      .to(job1, { x: 4, duration: .3 }, '<.6')
      .to(cursor, click(apply)[0]).to(apply, { scale: .92, duration: .12 }, '<').to(cursor, click(apply)[1]).to(apply, { scale: 1, duration: .2 }, '<')
      .to(list, { autoAlpha: 0, y: -16, duration: .4 }, '+=.1').set(job1, { x: 0 })
      .fromTo(form, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .45 }, '<.15')
      .to(cursor, moveTo(typeEl, .6), '<')
      .to({ n: 0 }, { n: name.length, duration: 1.1, ease: 'none', onUpdate() { typeEl.textContent = name.slice(0, Math.round((this.targets()[0] as any).n)); } })
      .call(() => { step.textContent = '2/3'; })
      .to(cursor, moveTo(chip, .6)).to(cursor, click(chip)[0]).call(() => chip.classList.add('on')).to(cursor, click(chip)[1])
      .call(() => { step.textContent = '3/3'; })
      .to(cursor, moveTo(file, .6)).to(cursor, click(file)[0]).to(cursor, click(file)[1])
      .to(file, { opacity: 1, duration: .2 }).to(bar, { scaleX: 1, duration: .9, ease: 'power1.inOut' }, '<')
      .to(cursor, moveTo(send, .6)).to(cursor, click(send)[0]).to(send, { scale: .92, duration: .12 }, '<').to(cursor, click(send)[1]).to(send, { scale: 1, duration: .2 }, '<')
      .to(form, { autoAlpha: 0, y: -16, duration: .4 }, '+=.1').to(cursor, { autoAlpha: 0, duration: .3 }, '<')
      .fromTo(done, { autoAlpha: 0, scale: .94 }, { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(1.6)' })
      .to(ok, { strokeDashoffset: 0, duration: .5 }, '<.2')
      .to(toast, { autoAlpha: 1, y: 0, duration: .5, ease: 'back.out(1.6)' }, '+=.4')
      .to([done, toast], { autoAlpha: 0, duration: .4 }, '+=2.2')
      .fromTo(list, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .45 });
    ScrollTrigger.create({ trigger: box, start: 'top 90%', end: 'bottom top', onToggle: (st) => (st.isActive ? tl.play() : tl.pause()) });
  }
}


// Hero-Szene: echte Referenzen im Laptop-Bildschirm (perspektivisch gemappt), wechseln sich ab
{
  const screen = document.querySelector<HTMLElement>('[data-screen]');
  const scene = screen?.parentElement;
  if (screen && scene) {
    // Bildschirm-Ecken im 2000×1125-Motiv (TL, TR, BR, BL)
    const Q = [[1110.6, 226.5], [1729.3, 268.8], [1663.5, 719.6], [1052.5, 631.7]];
    const W = 1600, H = 1000;
    const solve = (A: number[][], b: number[]) => { // Gauß-Elimination 8×8
      const n = b.length, M = A.map((r, i) => [...r, b[i]]);
      for (let c = 0; c < n; c++) {
        let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
        [M[c], M[p]] = [M[p], M[c]];
        for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
      }
      return M.map((r, i) => r[n] / r[i]);
    };
    const fit = () => {
      const s = scene.clientWidth / 2000;
      const src = [[0, 0], [W, 0], [W, H], [0, H]], dst = Q.map(([x, y]) => [x * s, y * s]);
      const A: number[][] = [], b: number[] = [];
      src.forEach(([x, y], i) => { const [u, v] = dst[i];
        A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
        A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v); });
      const [a, bb, c, d, e, f, g, h] = solve(A, b);
      screen.style.transform = `matrix3d(${a},${d},0,${g},${bb},${e},0,${h},0,0,1,0,${c},${f},0,1)`;
      screen.classList.add('ok');
    };
    fit(); new ResizeObserver(fit).observe(scene);

    const vids = Array.from(screen.querySelectorAll('video'));
    vids.forEach((v) => { v.src = v.dataset.src!; v.preload = 'auto'; });
    let i = 0, timer = 0;
    const show = (n: number) => {
      const v = vids[n];
      v.currentTime = 0;
      v.play().then(() => { vids.forEach((o) => o.classList.toggle('on', o === v));
        setTimeout(() => vids.forEach((o) => { if (o !== v) o.pause(); }), 1200); }).catch(() => {});
    };
    const loop = () => { show(i); timer = window.setTimeout(() => { i = (i + 1) % vids.length; loop(); }, 6500); };
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) loop();
    else { vids[0].addEventListener('loadeddata', () => vids[0].classList.add('on'), { once: true }); }
    document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(timer); vids.forEach((v) => v.pause()); } else loop(); });
  }
}
