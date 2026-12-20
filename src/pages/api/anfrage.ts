import type { APIRoute } from 'astro';
import { calcQuote, eur, LABELS, type Need, type Size, type Extra, type Care } from '../../config/pricing';
import { store, sendMail, owner, clean } from '../../lib/mail';
import { SITE } from '../../config/site';

export const prerender = false;

const NEEDS = ['neu', 'relaunch', 'verbessern'];
const SIZES = ['einzel', 'gemeinschaft', 'mvz'];
const EXTRAS = ['texte', 'foto', 'fotovideo', 'google', 'termine', 'karriere', 'sea', 'recruiting'];
const CARES = ['basis', 'rundum', 'keine'];

export const POST: APIRoute = async ({ request, redirect }) => {
  const f = await request.formData();
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const fail = (msg: string) => wantsJson ? new Response(JSON.stringify({ ok: false, msg }), { status: 400 }) : new Response(msg, { status: 400 });

  if (clean(f.get('website'))) return wantsJson ? Response.json({ ok: true }) : redirect('/danke', 303); // Honeypot
  const need = clean(f.get('need')) as Need;
  const size = clean(f.get('size')) as Size;
  const care = clean(f.get('care')) as Care;
  const extras = f.getAll('extras').map(String).filter((e) => EXTRAS.includes(e)) as Extra[];
  const praxis = clean(f.get('praxis'), 120), name = clean(f.get('name'), 120), email = clean(f.get('email'), 160);
  const plz = clean(f.get('plz'), 5), url = clean(f.get('url'), 300);
  if (!NEEDS.includes(need) || !SIZES.includes(size) || !CARES.includes(care)) return fail('Bitte alle Fragen beantworten.');
  if (!praxis || !name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !f.get('dsgvo')) return fail('Bitte Kontaktdaten und Einwilligung angeben.');

  const quote = calcQuote(need, size, extras, care);
  const id = await store('anfragen', { status: 'neu', createdAt: new Date().toISOString(), praxis, name, email, plz, url, need, size, extras, care, quote });

  const lines = quote.lines.map((l) => `- ${l.label}: ${eur(l.amount)}`).join('\n');
  await sendMail({
    to: owner(), replyTo: email,
    subject: `Neue Angebotsanfrage: ${praxis} (${eur(quote.once)})`,
    text: `Anfrage ${id}\n\nPraxis: ${praxis}\nName: ${name}\nE-Mail: ${email}\nPLZ: ${plz || '–'}\nWebsite: ${url || '–'}\n\nKalkulation (netto):\n${lines}\nEinmalig: ${eur(quote.once)}\n${quote.monthly ? `Monatlich: ${eur(quote.monthly)} (${LABELS.care[care]}${extras.includes('sea') || extras.includes('recruiting') ? ' + Kampagnenbetreuung, zzgl. Werbebudget' : ''})` : 'Ohne laufende Kosten'}\n${quote.travelNote ?? ''}\n\nBitte prüfen und Angebot freigeben.`,
  }).catch((e) => console.error('[mail owner]', e));
  await sendMail({
    to: email,
    subject: `Ihre Anfrage bei ${SITE.brand}`,
    text: `Guten Tag ${name},\n\nvielen Dank für Ihre Anfrage für ${praxis}. Ich prüfe Ihre Angaben persönlich und sende Ihnen Ihr Angebot innerhalb von 24 Stunden.\n\nViele Grüße\n${SITE.person}\n${SITE.brand}`,
  }).catch((e) => console.error('[mail customer]', e));

  const showRange = (process.env.SHOW_RANGE ?? 'false') === 'true';
  const range = showRange ? `ca. ${eur(Math.round(quote.once * 0.95 / 100) * 100)} – ${eur(Math.round(quote.once * 1.15 / 100) * 100)} netto einmalig` : undefined;
  return wantsJson ? Response.json({ ok: true, id, range }) : redirect('/danke', 303);
};
