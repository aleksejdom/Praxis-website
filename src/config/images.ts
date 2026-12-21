// Bildwelt: generierte Stillleben (Higgsfield), beim Build lokal als WebP abgelegt (scripts/fetch-images.mjs).
const g = (name: string) => `/img/gen/${name}.webp`;
export const IMG = {
  hero: g('hero'),
  heroNight: g('hero-night'),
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
  // Referenzen (Screenshots von domowets.de/referenzen, beim Build lokal gespeichert)
  cityplaza: g('proj-cityplaza'), omary: g('proj-omary'), vaihingen: g('proj-vaihingen'), meydanci: g('proj-meydanci'),
};
