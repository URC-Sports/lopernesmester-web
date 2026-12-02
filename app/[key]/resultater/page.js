// lopernesmester.no/2026/resultater: Live-resultater under løpet, nedtelling før og endelig liste etterpå
import Shell from '@/components/Shell';
import Live from '@/components/Live';
import { load, meta } from '@/lib/page';
import { lmLive } from '@/lib/data';
import { STAGES } from '@/lib/format';

export const generateMetadata = ({ params, searchParams }) => meta(params, searchParams, 'Resultater');

export default async function Resultater({ params, searchParams }) {
  const { k, slug, preview, data } = await load(params, searchParams);
  const e = data.event;
  const initial = (await lmLive(slug, preview, e.phase === 'historikk' ? 300 : 5)) || { phase: e.phase, starts_at: e.starts_at, results: [] };
  const order = (data.stages || []).map(s => s.key).filter(x => STAGES.includes(x));
  const statcards = (data.participants || []).filter(p => p.statcard).map(p => p.runner_id);
  return (<Shell data={data} k={k} tab="resultater" preview={preview}>
    <section className="panel"><div className="eyebrow">{e.phase === 'historikk' ? 'Resultater' : 'Live-resultater'}</div>
      <h2 className="h">{e.phase === 'historikk' ? 'Resultatliste' : 'Hvem leder?'}</h2>
      <Live slug={slug} preview={preview} k={k} initial={initial} order={order.length ? order : STAGES} classes={e.classes || []} statcards={statcards} />
    </section>
  </Shell>);
}
