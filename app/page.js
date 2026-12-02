// lopernesmester.no: Alle utgaver av Løpernes Mester, nyeste først
import { lmEvents, keyFromSlug } from '@/lib/data';
import { fmtDate } from '@/lib/format';

export const revalidate = 60;

export default async function Home() {
  const list = await lmEvents();
  return (<section className="panel">
    <div className="eyebrow">Løpernes Mester</div><h2 className="h">Fem løpsdisipliner i ett løp</h2>
    <div className="list">{list.map(e => <a key={e.slug} href={`/${keyFromSlug(e.slug)}`}><b>{e.name}</b><div className="muted">{fmtDate(e.event_date)}{e.venue ? ' · ' + e.venue : ''}</div></a>)}</div>
    {!list.length && <p className="muted">Ingen arrangementer publisert ennå.</p>}
  </section>);
}
