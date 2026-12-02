// lopernesmester.no/2026/deltakere: Påmeldte (Stat Card-knapp når arrangementet er ferdig)
import Shell from '@/components/Shell';
import Participants from '@/components/Participants';
import { load, meta } from '@/lib/page';

export const generateMetadata = ({ params, searchParams }) => meta(params, searchParams, 'Deltakere');

export default async function Deltakere({ params, searchParams }) {
  const { k, preview, data } = await load(params, searchParams);
  const ps = data.participants || [], done = data.event.phase === 'historikk';
  return (<Shell data={data} k={k} tab="deltakere" preview={preview}>
    <section className="panel"><div className="eyebrow">Deltakere</div><h2 className="h">{done ? 'Disse løp' : 'Påmeldte løpere'}</h2>
      {!ps.length ? <p className="soon">Ingen påmeldte ennå.</p> : <Participants list={ps} k={k} preview={preview} done={done} />}
      {!done && ps.length > 0 && <p className="muted small">Stat Card for hver løper blir tilgjengelig her når arrangementet er ferdig.</p>}
    </section>
  </Shell>);
}
