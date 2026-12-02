'use client';
// Deltakerlista med søk. Stat Card-knappen vises bare når arrangementet er ferdig og Stat Card er offentlig.
import { useMemo, useState } from 'react';
import { withPv } from '@/lib/env';
import { SPORT_LABEL } from '@/lib/sports';

export default function Participants({ list, k, preview, done }) {
  const [q, setQ] = useState('');
  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    const hit = p => !s || [p.first_name, p.last_name, p.nickname, p.club, p.bib].filter(Boolean).join(' ').toLowerCase().includes(s);
    const m = new Map();
    list.filter(hit).forEach(p => { const g = p.class_label || (p.gender === 'K' ? 'Kvinner' : 'Menn'); if (!m.has(g)) m.set(g, []); m.get(g).push(p); });
    return [...m.entries()];
  }, [list, q]);
  const hasBib = list.some(p => p.bib != null);
  return (<>
    <input className="search" type="search" placeholder="Søk etter navn, kallenavn eller klubb" value={q} onChange={e => setQ(e.target.value)} />
    {!groups.length && <p className="muted">Ingen treff.</p>}
    {groups.map(([g, ps]) => (<div key={g} className="pgroup">
      <h3 className="sub">{g} · {ps.length}</h3>
      <div className="plist">{ps.map(p => (
        <div className="prow" key={p.runner_id}>
          {hasBib && <span className="bib">{p.bib ?? ''}</span>}
          <div className="who"><b>{p.first_name} {p.last_name}</b>{p.nickname && <i> «{p.nickname}»</i>}
            <div className="muted small">{[p.club, SPORT_LABEL[p.sport]].filter(Boolean).join(' · ')}</div></div>
          {done && p.statcard && <a className="btn" href={withPv(`/${k}/deltakere/${p.runner_id}`, preview)}>Stat Card</a>}
        </div>))}</div>
    </div>))}
  </>);
}
