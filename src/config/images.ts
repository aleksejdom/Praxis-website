// Bildwelt: generierte Stillleben (Higgsfield), beim Build lokal als WebP abgelegt (scripts/fetch-images.mjs).
const g = (name: string) => `/img/gen/${name}.webp`;
// Unsplash-PLATZHALTER nur noch für „Projekte“ – durch echte Screenshots eigener Projekte ersetzen.
const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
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
  // Projekte (Platzhalter)
  p1: u('1629909613654-28e377c37b09', 1600),
  p2: u('1631217868264-e5b90bb7e133'),
  p3: u('1629909614456-6b1c5c94cecc'),
  p4: u('1777444969135-caf869407707'),
};
