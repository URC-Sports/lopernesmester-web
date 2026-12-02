// lopernesmester.no/2026 (arrangementet lm26), eller lopernesmester.no/<slug>
import { notFound } from 'next/navigation';
import EventPage from '@/components/EventPage';
import { lmPage, startlist, results, slugFromKey, mediaUrl } from '@/lib/data';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { key } = await params;
  const d = await lmPage(slugFromKey(key));
  if (!d?.event) return {};
  const img = mediaUrl(d.content?.photo_path);
  const desc = (d.content?.intro || 'Fem løpsdisipliner i ett løp. Hvem er den mest komplette løperen?').slice(0, 180);
  return { title: d.event.name, description: desc, openGraph: { title: d.event.name, description: desc, images: img ? [img] : undefined },
           robots: d.event.is_test ? { index: false } : undefined };
}

export default async function Page({ params }) {
  const { key } = await params;
  const slug = slugFromKey(key);
  const data = await lmPage(slug);
  if (!data?.event) notFound();
  const [start, res] = await Promise.all([startlist(slug), results(slug)]);
  return <EventPage data={data} start={start} res={res} />;
}
