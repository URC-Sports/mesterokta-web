// Henter data fra Supabase (urc-portal) med den offentlige nøkkelen. Sikkerheten ligger i RLS og RPC-ene.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://imusgggkhhizaqlszgln.supabase.co';
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltdXNnZ2draGhpemFxbHN6Z2xuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM2MDM1MTUsImV4cCI6MjEwOTE3OTUxNX0.vxL3pIuIuPjjfBOsFHhxkZ4Q1zsVoQQWZLNDpcAtalU';
export const PORTAL = 'https://portal.urcsports.no';

// Sidene bygges på nytt i bakgrunnen hvert minutt (ISR), så endringer i portalen slår raskt gjennom
export async function rpc(fn, args = {}) {
  // Kun lokal testing uten nett: MO_FIXTURES=/sti/til/mappe med <rpc>.json
  if (process.env.MO_FIXTURES) { const fs = await import('node:fs/promises'); try { return JSON.parse(await fs.readFile(`${process.env.MO_FIXTURES}/${fn}.json`, 'utf8')); } catch { return null; } }
  let r;
  try { r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
    next: { revalidate: 60 },
  }); } catch { return null; }
  if (!r.ok) return null;
  return r.json();
}

export const moCards = () => rpc('mo_cards').then(x => x || []);
export const moPage = (path, year) => rpc('mo_page', { p_path: path, p_year: year ?? null, p_slug: null });
export const seriesSessions = slug => rpc('series_sessions', { p_slug: slug });

export const mediaUrl = (path, bucket = 'public-media') =>
  path && /^https?:\/\//.test(path) ? path : path ? `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path.split('/').map(encodeURIComponent).join('/')}` : null;

export const signupUrl = (path, year) => `${PORTAL}/pamelding?m=${encodeURIComponent(path)}${year ? '&ar=' + year : ''}#form`;
export const resultsUrl = (path, year) => `${PORTAL}/pamelding?m=${encodeURIComponent(path)}${year ? '&ar=' + year : ''}#res`;

// Arkivadresse: mesterokta.no/mo26/trondheim
export const archiveSeg = season => 'mo' + String(season).slice(-2);
export const parseArchive = seg => { const m = /^mo(\d\d)$/.exec(seg || ''); return m ? 2000 + +m[1] : null; };
