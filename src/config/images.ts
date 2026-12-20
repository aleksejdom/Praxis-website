// PLATZHALTER von Unsplash – vor Livegang durch eigene Fotos (lokal in /public/img) ersetzen,
// damit beim Laden keine Daten an Drittserver gehen (DSGVO).
const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
export const IMG = {
  hero: u('1758691462878-6edc3d3da1be', 2000),
  portrait: '/img/aleksej-domowets.webp', // eigenes Foto
  consult: u('1631217868264-e5b90bb7e133'),
  writing: u('1758691461990-03b49d969495'),
  camera: u('1552168324-d612d77725e3', 1200),
  waiting: u('1629909614456-6b1c5c94cecc'),
  tablet: u('1666886573531-48d2e3c2b684'),
  sign: u('1762625570087-6d98fca29531', 1200),
  xray: u('1777444969135-caf869407707'),
  room: u('1629909615184-74f495363b67'),
  dental: u('1629909613654-28e377c37b09', 2000),
};
