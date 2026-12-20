// Preismodell – alle Preise netto in Euro. Hier anpassen, der Rest rechnet automatisch.
export type Need = 'neu' | 'relaunch' | 'verbessern';
export type Size = 'einzel' | 'gemeinschaft' | 'mvz';
export type Extra = 'texte' | 'foto' | 'fotovideo' | 'google' | 'termine' | 'karriere' | 'sea' | 'recruiting';
export type Care = 'basis' | 'rundum' | 'keine';

export const PRICING = {
  base: {
    neu: { einzel: 1200, gemeinschaft: 4400, mvz: 6500 },
    relaunch: { einzel: 1600, gemeinschaft: 4800, mvz: 6900 }, // neu + 400 €
    verbessern: { einzel: 990, gemeinschaft: 1490, mvz: 2290 },
  },
  texte: { einzel: 900, gemeinschaft: 1300, mvz: 2000 },
  foto: 1000, // 1–4 Stunden
  fotovideo: 2400,
  google: 790,
  termine: 290,
  karriere: 590,
  sea: 490, // Einrichtung Leistungs-Kampagne(n)
  recruiting: 590, // Einrichtung Recruiting-Kampagne
  monthlyExtra: { sea: 290, recruiting: 190 }, // Betreuung pro Monat, zzgl. Werbebudget
  anfahrt: { proKm: 0.5, freiKm: 30, startPlz: '70173' }, // hin + zurück
  care: { basis: 59, rundum: 129, mvzFaktor: 1.5 },
  optional: { seo: 390, ads: 290 },
};

export const LABELS = {
  need: { neu: 'Neue Website', relaunch: 'Relaunch', verbessern: 'Bestehende Website verbessern' },
  size: { einzel: 'Einzelpraxis', gemeinschaft: 'Gemeinschaftspraxis', mvz: 'MVZ' },
  extra: {
    texte: 'Texte aus Ihrem Fachwissen',
    foto: 'Fotoshooting (1–4 Std.)',
    fotovideo: 'Fotoshooting + Praxisfilm',
    google: 'Google-Sichtbarkeit (Profil, lokales SEO, GEO)',
    termine: 'Online-Termine einbinden',
    karriere: 'Karriereseite',
    sea: 'Leistungs-Kampagnen bei Google (SEA) – Einrichtung',
    recruiting: 'Recruiting-Kampagne – Einrichtung',
  },
  care: { basis: 'Wartungsvertrag Basis', rundum: 'Wartungsvertrag Rundum', keine: 'Ohne Wartungsvertrag' },
};

export interface Quote {
  lines: { label: string; amount: number }[];
  once: number;
  monthly: number;
  travelNote?: string;
}

export function calcQuote(need: Need, size: Size, extras: Extra[], care: Care, km?: number): Quote {
  const lines: Quote['lines'] = [];
  lines.push({ label: `${LABELS.need[need]} · ${LABELS.size[size]}`, amount: PRICING.base[need][size] });
  const ex = new Set(extras);
  if (ex.has('fotovideo')) ex.delete('foto');
  for (const e of ex) {
    const amount = e === 'texte' ? PRICING.texte[size] : (PRICING as any)[e];
    lines.push({ label: LABELS.extra[e], amount });
  }
  let travelNote: string | undefined;
  if ((ex.has('foto') || ex.has('fotovideo')) && typeof km === 'number' && km > PRICING.anfahrt.freiKm) {
    const amount = Math.round((km * 2 - PRICING.anfahrt.freiKm) * PRICING.anfahrt.proKm);
    lines.push({ label: `Anfahrt (${km} km einfach)`, amount });
  } else if (ex.has('foto') || ex.has('fotovideo')) {
    travelNote = 'Anfahrt wird nach Entfernung ergänzt (erste 30 km frei).';
  }
  const once = lines.reduce((s, l) => s + l.amount, 0);
  let monthly = care === 'keine' ? 0 : Math.round(PRICING.care[care] * (size === 'mvz' ? PRICING.care.mvzFaktor : 1));
  if (ex.has('sea')) monthly += PRICING.monthlyExtra.sea;
  if (ex.has('recruiting')) monthly += PRICING.monthlyExtra.recruiting;
  return { lines, once, monthly, travelNote };
}

export const eur = (n: number) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
