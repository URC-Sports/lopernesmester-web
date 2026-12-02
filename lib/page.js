// Felles for sidene under /[key]: Finn arrangementet og forhåndsvisningsnøkkelen
import { notFound } from 'next/navigation';
import { lmPage, slugFromKey, mediaUrl, pv } from './data';

export async function load(params, searchParams) {
  const { key } = await params;
  const sp = (await searchParams) || {};
  const preview = pv(sp.forhandsvis);
  const slug = slugFromKey(key);
  const data = await lmPage(slug, preview);
  if (!data?.event) notFound();
  return { k: key, slug, preview, data };
}

export async function meta(params, searchParams, suffix) {
  const { key } = await params;
  const sp = (await searchParams) || {};
  const d = await lmPage(slugFromKey(key), pv(sp.forhandsvis));
  if (!d?.event) return {};
  const title = suffix ? `${suffix} · ${d.event.name}` : d.event.name;
  const img = mediaUrl(d.content?.photo_path);
  const desc = (d.content?.intro || 'Fem løpsdisipliner i ett løp. Hvem er den mest komplette løperen?').slice(0, 180);
  return { title: { absolute: title + ' · Løpernes Mester' }, description: desc,
           openGraph: { title, description: desc, images: img ? [img] : undefined },
           robots: (d.event.is_test || !d.event.is_public) ? { index: false, follow: false } : undefined };
}
