// Henter data fra Supabase (urc-portal) med den offentlige nøkkelen. Sikkerheten ligger i RLS og RPC-ene.
import { SUPABASE_URL, ANON } from './env';
export { SUPABASE_URL, ANON, PORTAL, mediaUrl, withPv } from './env';

// Offentlige sider bygges på nytt hvert minutt (ISR). Forhåndsvisning (skjult arrangement) hentes alltid ferskt.
export async function rpc(fn, args = {}, revalidate = 60) {
  if (process.env.LM_FIXTURES) { const fs = await import('node:fs/promises'); try { return JSON.parse(await fs.readFile(`${process.env.LM_FIXTURES}/${fn}.json`, 'utf8')); } catch { return null; } }
  let r;
  try {
    r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
      ...(revalidate === 0 ? { cache: 'no-store' } : { next: { revalidate } }),
    });
  } catch { return null; }
  if (!r.ok) return null;
  return r.json();
}

export const pv = p => (p && /^[0-9a-f-]{36}$/i.test(p) ? p : null);
export const lmEvents = () => rpc('lm_events').then(x => x || []);
export const lmPage = (slug, preview) => rpc('lm_page', { p_slug: slug, p_preview: pv(preview) }, pv(preview) ? 0 : 60);
export const lmLive = (slug, preview, revalidate = 15) => rpc('lm_live', { p_slug: slug, p_preview: pv(preview) }, pv(preview) ? 0 : revalidate);

// lopernesmester.no/2026 = arrangementet lm26. Andre adresser er slug direkte (f.eks. en testkopi).
export const slugFromKey = key => /^20\d\d$/.test(key) ? 'lm' + key.slice(2) : key;
export const keyFromSlug = slug => { const m = /^lm(\d\d)$/.exec(slug); return m ? '20' + m[1] : slug; };
