// Offentlige verdier som også brukes i nettleseren (live-resultatene). Anon-nøkkelen er offentlig; sikkerheten ligger i RLS og RPC-ene.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://imusgggkhhizaqlszgln.supabase.co';
export const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltdXNnZ2draGhpemFxbHN6Z2xuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM2MDM1MTUsImV4cCI6MjEwOTE3OTUxNX0.vxL3pIuIuPjjfBOsFHhxkZ4Q1zsVoQQWZLNDpcAtalU';
export const PORTAL = 'https://portal.urcsports.no';
export const mediaUrl = (path, bucket = 'public-media') =>
  !path ? null : /^https?:\/\//.test(path) ? path : `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path.split('/').map(encodeURIComponent).join('/')}`;
const okPv = p => p && /^[0-9a-f-]{36}$/i.test(p);
// Lenker beholder forhåndsvisningsnøkkelen for skjulte arrangementer
export const withPv = (href, preview) => okPv(preview) ? `${href}?forhandsvis=${preview}` : href;
// Kall en RPC direkte fra nettleseren (live-resultatene)
export async function rpcClient(fn, args) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: 'POST', cache: 'no-store',
    headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error(fn + ': ' + r.status);
  return r.json();
}
