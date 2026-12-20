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
  const show = (i: number) => {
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
    $$<HTMLInputElement>('input[type=radio]', s).forEach((r) => r.addEventListener('change', () => setTimeout(() => show(Math.min(i + 1, steps.length - 1)), 260)));
  });
  back.addEventListener('click', () => show(Math.max(0, cur - 1)));
  cfg.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!valid(cur)) { status.textContent = cur === steps.length - 1 ? 'Bitte Praxisname, Name, E-Mail und Einwilligung angeben.' : 'Bitte wählen Sie eine Antwort.'; return; }
    if (cur < steps.length - 1) { show(cur + 1); return; }
    status.textContent = 'Wird gesendet …';
    const res = await fetch('/api/anfrage', { method: 'POST', body: new FormData(cfg), headers: { accept: 'application/json' } }).catch(() => null);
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
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  document.fonts.ready.then(() => {
    // Split Text Reveal (zeilenweise mit Maske)
    $$('[data-split]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines', linesClass: 'split-line', mask: 'lines', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .09,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } }) });
      return split;
    });

    // Staggered Word Animation
    $$('[data-stagger]').forEach((el) => {
      SplitText.create(el, { type: 'words', autoSplit: true,
        onSplit: (self) => gsap.from(self.words, { autoAlpha: 0, y: 18, filter: 'blur(6px)', duration: .8, ease: 'power3.out', stagger: .035,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true } }) });
    });

    // Scroll Text Highlight
    $$('[data-highlight]').forEach((el) => {
      SplitText.create(el, { type: 'words', autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words, { opacity: .16 }, { opacity: 1, ease: 'none', stagger: .1,
          scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 45%', scrub: true } }) });
    });

    // Fade up
    $$('[data-reveal]').forEach((el) => gsap.from(el, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

    // Bento gestaffelt
    $$('[data-bento]').forEach((grid) => gsap.from(grid.children, { autoAlpha: 0, y: 50, scale: .97, duration: 1, ease: 'power3.out', stagger: .07, clearProps: 'transform',
      scrollTrigger: { trigger: grid, start: 'top 82%', once: true } }));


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
      const [qb, ab, toast, notice] = Array.from(chat.children) as HTMLElement[];
      const all = [qb, ab, toast, notice];
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.8, paused: true });
      tl.set(all, { autoAlpha: 0, y: 14, scale: .96 })
        .to(qb, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(2)' }, .3)
        .to(ab, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(2)' }, '+=.7')
        .to(toast, { autoAlpha: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(2.2)' }, '+=.6')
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


    // Wachstum: Balken füllen sich
    $$('[data-bars]').forEach((el) => gsap.from(el.querySelectorAll('i'), { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.out', stagger: .15,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

    // Hero-Parallax + Bild-Reveal
    const hero = document.querySelector('[data-parallax]');
    if (hero) {
      gsap.from(hero, { clipPath: 'inset(0 0 0 100% round 40px)', duration: 1.6, ease: 'expo.inOut' });
      gsap.to(hero.querySelector('img'), { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    // Projekte: leichte Parallax im Bild
    $$('[data-proj-img]').forEach((img) => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

    // Ablauf: Fortschrittslinie
    const prog = document.querySelector('[data-progress]');
    if (prog) gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  });
});
