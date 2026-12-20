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
  items.forEach((item, i) => {
    const btn = item.querySelector('button')!;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((it) => { it.classList.remove('open'); it.querySelector('button')!.setAttribute('aria-expanded', 'false'); });
      if (!isOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
      imgs.forEach((im, j) => im.classList.toggle('on', j === (isOpen ? 0 : i)));
    });
  });
}

/* ---------- Kontakt-Dialog ---------- */
const dialog = document.getElementById('kontakt') as HTMLDialogElement | null;
$$('[data-open-contact]').forEach((el) => el.addEventListener('click', (e) => {
  if (!dialog?.showModal) return;
  e.preventDefault();
  dialog.showModal();
}));
dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

const cform = document.querySelector<HTMLFormElement>('[data-contact-form]');
cform?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = cform.querySelector('.status')!;
  if (!cform.checkValidity()) { status.textContent = 'Bitte Name, Kontakt und Einwilligung angeben.'; return; }
  status.textContent = 'Wird gesendet …';
  const res = await fetch('/api/kontakt', { method: 'POST', body: new FormData(cform) }).catch(() => null);
  status.textContent = res?.ok ? 'Danke! Ich melde mich am selben Werktag.' : 'Das hat nicht geklappt. Bitte rufen Sie kurz an oder schreiben Sie per WhatsApp.';
  if (res?.ok) cform.reset();
});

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
    $$('[data-bento]').forEach((grid) => gsap.from(grid.children, { autoAlpha: 0, y: 50, scale: .97, duration: 1, ease: 'power3.out', stagger: .07,
      scrollTrigger: { trigger: grid, start: 'top 82%', once: true } }));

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
