// lopernesmester.no/2026/deltakere/<løper>: Stat Card og etappene for én løper (bare etter arrangementet)
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import StatCard from '@/components/StatCard';
import Jersey from '@/components/Jersey';
import StageIcon from '@/components/StageIcon';
import { load, meta } from '@/lib/page';
import { lmLive } from '@/lib/data';
import { withPv } from '@/lib/env';
import { computeProfile, PROFILE_INFO } from '@/lib/profile';
import { STAGES, NAME, fmtMs, fmtGap, nb, JERSEY } from '@/lib/format';

export const generateMetadata = async ({ params, searchParams }) => {
  const m = await meta(params, searchParams, 'Stat Card');
  return { ...m, robots: { index: false, follow: false } };
};

export default async function Statcard({ params, searchParams }) {
  const { runner } = await params;
  const { k, slug, preview, data } = await load(params, searchParams);
  const p = (data.participants || []).find(x => x.runner_id === runner);
  if (!p || !p.statcard || data.event.phase !== 'historikk') notFound();
  const live = await lmLive(slug, preview, 300);
  const rows = live?.results || [];
  const r = rows.find(x => x.runner_id === runner);
  if (!r) notFound();
  const order = (data.stages || []).map(s => s.key).filter(x => STAGES.includes(x));
  const ord = order.length ? order : STAGES;
  const profile = r.complete ? computeProfile(r, rows) : null;
  const sameG = rows.filter(x => x.gender === r.gender && x.complete).length;
  return (<Shell data={data} k={k} tab="deltakere" preview={preview}>
    <section className="panel">
      <a className="small b" href={withPv(`/${k}/deltakere`, preview)}>← Alle deltakere</a>
      <div className="sc-wrap">
        <StatCard p={p} r={r} order={ord} profile={profile} />
        <div className="sc-side">
          <div className="eyebrow">{r.class_label || (r.gender === 'K' ? 'Kvinner' : 'Menn')}</div>
          <h2 className="h">{r.complete && r.rank_gender ? `${r.rank_gender}. plass av ${sameG}` : `${r.stages_done} av 5 etapper`}</h2>
          {r.complete && r.rank_class && r.class_label && <p className="muted">{r.rank_class}. plass i {r.class_label.toLowerCase()}</p>}
          <div className="prog-sum">
            <div><b>{nb(r.total / 5)}</b><span>Poeng</span></div>
            <div><b>{r.complete ? nb(r.ur_score) : '–'}</b><span>UR-Score</span></div>
          </div>
          <table className="r">
            <thead><tr><th>Etappe</th><th className="num">Tid</th><th className="num">Plass</th><th className="num">Poeng</th><th></th></tr></thead>
            <tbody>{ord.map(key => { const s = (r.stages || {})[key]; return (
              <tr key={key}><td className="nw"><StageIcon k={key} size={22} /> {NAME[key]}</td>
                <td className="num">{s?.status === 'ok' ? fmtMs(s.time_ms) : s ? s.status.toUpperCase() : '–'}{s?.status === 'ok' && s.winner_ms && s.time_ms > s.winner_ms && <div className="muted small">{fmtGap(s.time_ms - s.winner_ms)}</div>}</td>
                <td className="num">{s?.rank || '–'}</td><td className="num">{s?.points != null ? nb(s.points) : '–'}</td>
                <td><Jersey v={s?.jersey} size={20} title={s?.jersey ? JERSEY[s.jersey][2] + ' trøye' : ''} /></td></tr>); })}</tbody></table>
          {profile?.type && <p className="small"><b>{profile.type}:</b> {PROFILE_INFO[profile.type]}</p>}
          <p><a className="small b" href={withPv(`/${k}/resultater`, preview)}>Se hele resultatlista →</a></p>
        </div>
      </div>
    </section>
  </Shell>);
}
