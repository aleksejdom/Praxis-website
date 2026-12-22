import type { APIRoute } from 'astro';
import { store, sendMail, owner, clean } from '../../lib/mail';
import { SITE } from '../../config/site';
import { verifyChallenge } from '../../lib/captcha';

export const prerender = false;

// Kostenloser Praxiswebsite-Check (Einstiegsstufe der Value Ladder)
export const POST: APIRoute = async ({ request, redirect }) => {
  const f = await request.formData();
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const fail = (msg: string) => wantsJson ? new Response(JSON.stringify({ ok: false, msg }), { status: 400 }) : new Response(msg, { status: 400 });

  if (clean(f.get('website'))) return wantsJson ? Response.json({ ok: true }) : redirect('/danke', 303); // Honeypot
  let url = clean(f.get('url'), 300);
  const praxis = clean(f.get('praxis'), 120), email = clean(f.get('email'), 160);
  if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
  let validUrl = false;
  try { const u = new URL(url); validUrl = /\./.test(u.hostname); } catch { validUrl = false; }
  if (!validUrl) return fail('Bitte die Adresse Ihrer Praxiswebsite angeben.');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !f.get('dsgvo')) return fail('Bitte E-Mail-Adresse und Einwilligung angeben.');
  if (!verifyChallenge(clean(f.get('captcha_token'), 200), clean(f.get('captcha'), 10))) return fail('Die Rechenaufgabe ist nicht richtig gelöst. Bitte versuchen Sie es erneut.');

  const id = await store('checks', { status: 'neu', createdAt: new Date().toISOString(), url, praxis, email });

  void sendMail({
    to: owner(), replyTo: email,
    subject: `Neuer Website-Check: ${praxis || url}`,
    text: `Check ${id}\n\nWebsite: ${url}\nPraxis: ${praxis || '–'}\nE-Mail: ${email}\n\nPrüfpunkte: Performance & Ladezeit · Barrierefreiheit · Design · Technisches SEO · GEO-Sichtbarkeit · Datenschutz & Pflichtangaben · Patientenführung.\nAuswertung innerhalb von 3 Werktagen zusenden.`,
  }).catch((e) => console.error('[mail owner]', e));
  void sendMail({
    to: email,
    subject: `Ihr kostenloser Website-Check bei ${SITE.brand}`,
    text: `Guten Tag,\n\nvielen Dank für Ihre Anfrage. Ich prüfe ${url} persönlich und sende Ihnen innerhalb von 3 Werktagen eine kurze Auswertung mit den drei wichtigsten Verbesserungen.\n\nDer Check ist kostenlos und unverbindlich.\n\nViele Grüße\n${SITE.person}\n${SITE.brand}`,
  }).catch((e) => console.error('[mail customer]', e));

  return wantsJson ? Response.json({ ok: true, id }) : redirect('/danke', 303);
};
