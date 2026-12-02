// Henter data fra Supabase (urc-portal) med den offentlige nøkkelen. Sikkerheten ligger i RLS og RPC-ene.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://imusgggkhhizaqlszgln.supabase.co';
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltdXNnZ2draGhpemFxbHN6Z2xuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM2MDM1MTUsImV4cCI6MjEwOTE3OTUxNX0.vxL3pIuIuPjjfBOsFHhxkZ4Q1zsVoQQWZLNDpcAtalU';
export const PORTAL = 'https://portal.urcsports.no';

// Sidene bygges på nytt i bakgrunnen hvert minutt (ISR), så endringer i portalen slår raskt gjennom
export async function rpc(fn, args = {}, revalidate = 60) {
  if (process.env.LM_FIXTURES) { const fs = await import('node:fs/promises'); try { return JSON.parse(await fs.readFile(`${process.env.LM_FIXTURES}/${fn}.json`, 'utf8')); } catch { return null; } }
  let r;
  try {
    r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
      next: { revalidate },
    });
  } catch { return null; }
  if (!r.ok) return null;
  return r.json();
}

export const lmEvents = () => rpc('lm_events').then(x => x || []);
export const lmPage = slug => rpc('lm_page', { p_slug: slug });
export const startlist = slug => rpc('event_startlist', { p_slug: slug }).then(x => x || []);
export const results = slug => rpc('event_results', { p_slug: slug }, 30).then(x => x || []);

export const mediaUrl = (path, bucket = 'public-media') =>
  !path ? null : /^https?:\/\//.test(path) ? path : `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path.split('/').map(encodeURIComponent).join('/')}`;

// lopernesmester.no/2026 = arrangementet lm26. Andre adresser er slug direkte (f.eks. en testkopi).
export const slugFromKey = key => /^20\d\d$/.test(key) ? 'lm' + key.slice(2) : key;
export const keyFromSlug = slug => { const m = /^lm(\d\d)$/.exec(slug); return m ? '20' + m[1] : slug; };
