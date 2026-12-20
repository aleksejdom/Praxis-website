// Bildwelt: generierte Stillleben (Higgsfield), beim Build lokal als WebP abgelegt (scripts/fetch-images.mjs).
const g = (name: string) => `/img/gen/${name}.webp`;
export const IMG = {
  hero: g('hero'),
  portrait: '/img/aleksej-domowets.webp',
  ueberzeugen: g('ueberzeugen'),
  abschluss: g('abschluss'),
  texte: g('texte'),
  foto: g('foto'),
  design: g('design'),
  seo: g('seo'),
  sea: g('sea'),
  recruiting: g('recruiting'),
  technik: g('technik'),
  pflege: g('pflege'),
  // Projekte – PLATZHALTER (Unsplash, beim Build lokal gespeichert); durch echte Screenshots ersetzen
  p1: g('p1'), p2: g('p2'), p3: g('p3'), p4: g('p4'),
};
