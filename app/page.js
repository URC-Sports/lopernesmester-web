// lopernesmester.no: Alle utgaver av Løpernes Mester, kommende og pågående først
import { lmEvents, keyFromSlug } from '@/lib/data';
import { fmtDate, PHASE } from '@/lib/format';

export const revalidate = 60;
const RANK = { pagaende: 0, kommende: 1, historikk: 2 };

export default async function Home() {
  const list = (await lmEvents()).slice().sort((a, b) => (RANK[a.phase] ?? 3) - (RANK[b.phase] ?? 3) || String(b.event_date).localeCompare(String(a.event_date)));
  return (<section className="panel">
    <div className="eyebrow">Løpernes Mester</div><h2 className="h">Fem løpsdisipliner i ett løp</h2>
    <p className="body">Gate, Sprint, Teknisk, Vertikal og Utfor. Hvem er den mest komplette løperen?</p>
    <div className="list">{list.map(e => <a key={e.slug} href={`/${keyFromSlug(e.slug)}`}>
      <span className={'chip ' + (e.phase === 'pagaende' ? 'live' : 'gold')}>{e.phase === 'pagaende' && <i className="dot" />}{PHASE[e.phase]}</span>
      <b>{e.name}</b><div className="muted">{fmtDate(e.event_date)}{e.venue ? ' · ' + e.venue : ''}</div></a>)}</div>
    {!list.length && <p className="muted">Ingen arrangementer publisert ennå.</p>}
  </section>);
}
