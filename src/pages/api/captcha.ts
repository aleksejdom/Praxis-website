import type { APIRoute } from 'astro';
import { createChallenge } from '../../lib/captcha';

export const prerender = false;

export const GET: APIRoute = () => Response.json(createChallenge(), { headers: { 'cache-control': 'no-store' } });
