import type { APIRoute } from 'astro';
import { store, sendMail, owner, clean } from '../../lib/mail';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const f = await request.formData();
  if (clean(f.get('website'))) return Response.json({ ok: true });
  const name = clean(f.get('name'), 120), kontakt = clean(f.get('kontakt'), 160), nachricht = clean(f.get('nachricht'), 3000);
  if (!name || !kontakt || !f.get('dsgvo')) return Response.json({ ok: false }, { status: 400 });
  const id = await store('kontakt', { createdAt: new Date().toISOString(), name, kontakt, nachricht });
  await sendMail({
    to: owner(), replyTo: kontakt.includes('@') ? kontakt : undefined,
    subject: `Neue Nachricht von ${name}`,
    text: `Nachricht ${id}\n\nName: ${name}\nKontakt: ${kontakt}\n\n${nachricht || '(keine Nachricht)'}`,
  }).catch((e) => console.error('[mail]', e));
  return Response.json({ ok: true });
};
