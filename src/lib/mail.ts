import nodemailer from 'nodemailer';
import fs from 'node:fs/promises';
import path from 'node:path';

const env = (k: string) => process.env[k] ?? import.meta.env[k];

export async function store(kind: string, data: object) {
  const dir = path.resolve(env('DATA_DIR') || './data', kind);
  await fs.mkdir(dir, { recursive: true });
  const id = `${new Date().toISOString().replace(/[:.]/g, '-')}-${Math.random().toString(36).slice(2, 8)}`;
  await fs.writeFile(path.join(dir, `${id}.json`), JSON.stringify({ id, ...data }, null, 2));
  return id;
}

export async function sendMail(opts: { to: string; subject: string; text: string; replyTo?: string }) {
  const host = env('SMTP_HOST');
  if (!host) { console.log('[mail] SMTP nicht konfiguriert – nur gespeichert:', opts.subject); return false; }
  const t = nodemailer.createTransport({
    host, port: Number(env('SMTP_PORT') || 587), secure: Number(env('SMTP_PORT')) === 465,
    auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
    connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 20000,
  });
  const info = await t.sendMail({ from: env('MAIL_FROM') || env('SMTP_USER'), ...opts });
  console.log('[mail] gesendet an', opts.to, info.response);
  return true;
}

export const owner = () => env('MAIL_OWNER') || env('SMTP_USER') || '';

export const clean = (v: FormDataEntryValue | null, max = 500) => String(v ?? '').trim().slice(0, max);
