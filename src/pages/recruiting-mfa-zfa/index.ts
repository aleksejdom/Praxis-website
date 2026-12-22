// Recruiting wird nicht mehr angeboten: alte URL dauerhaft auf die Startseite weiterleiten
import type { APIRoute } from 'astro';
export const prerender = false;
export const GET: APIRoute = () => new Response(null, { status: 301, headers: { Location: '/' } });
