// Einfache Rechenaufgabe gegen Spam: Ergebnis wird serverseitig per HMAC-Token geprüft (zustandslos).
import crypto from 'node:crypto';

const SECRET = process.env.CAPTCHA_SECRET || crypto.randomBytes(32).toString('hex');
const TTL_MS = 30 * 60 * 1000;
const sign = (s: string) => crypto.createHmac('sha256', SECRET).update(s).digest('hex').slice(0, 32);

export function createChallenge() {
  const a = 2 + Math.floor(Math.random() * 8), b = 1 + Math.floor(Math.random() * 9);
  const exp = Date.now() + TTL_MS;
  const nonce = crypto.randomBytes(6).toString('hex');
  return { question: `${a} + ${b}`, token: `${exp}.${nonce}.${sign(`${a + b}.${exp}.${nonce}`)}` };
}

export function verifyChallenge(token: string, answer: string) {
  const [expStr, nonce, sig] = String(token || '').split('.');
  const exp = Number(expStr);
  if (!exp || !nonce || !sig || Date.now() > exp) return false;
  const n = parseInt(String(answer || '').trim(), 10);
  if (!Number.isFinite(n)) return false;
  const expected = sign(`${n}.${exp}.${nonce}`);
  return expected.length === sig.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
}
