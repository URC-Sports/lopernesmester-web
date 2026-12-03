'use client';
// Live-resultatene. Før start: Nedtelling. Underveis: Spør etter et lett stempel hvert 2,5 sekund og henter lista bare når noe er nytt.
// Etterpå: Statisk liste totalt og per etappe, for kjønn og klasse.
import { useEffect, useMemo, useRef, useState } from 'react';
import Jersey from './Jersey';
import StageIcon from './StageIcon';
import { rpcClient, withPv } from '@/lib/env';
import { NAME, fmtMs, fmtGap, fmtClock, nb, JERSEY } from '@/lib/format';

const sig = r => JSON.stringify(Object.entries(r.stages || {}).map(([k, s]) => [k, s.time_ms, s.status]).sort());
const ranked = (rows, val) => { let last = null, rk = 0; return rows.map((r, i) => { const v = val(r); if (v !== last) { rk = i + 1; last = v; } return { r, rk }; }); };

function Countdown({ ms }) {
  const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  const cell = (v, l) => <div><b>{String(v).padStart(2, '0')}</b><span>{l}</span></div>;
  return <div className="count">{d > 0 && cell(d, d === 1 ? 'dag' : 'dager')}{cell(h, 'timer')}{cell(m, 'min')}{cell(x, 'sek')}</div>;
}

export default function Live({ slug, preview, k, initial, order, classes, statcards }) {
  const args = useMemo(() => ({ p_slug: slug, p_preview: preview || null }), [slug, preview]);
  const [live, setLive] = useState(initial);
  const [phase, setPhase] = useState(initial.phase);
  const [startsAt, setStartsAt] = useState(initial.starts_at);
  const [skew, setSkew] = useState(initial.now ? new Date(initial.now).getTime() - Date.now() : 0);
  const [now, setNow] = useState(0); // 0 til siden er montert (unngår ulik tekst på server og i nettleser)
  const [err, setErr] = useState(false);
  const [fresh, setFresh] = useState(new Set());
  const [view, setView] = useState('total');
  const [gender, setGender] = useState('K');
  const [cls, setCls] = useState('alle');
  const stamp = useRef(null), phaseRef = useRef(initial.phase), prev = useRef(null);

  // Polling: Stempel ofte, hele lista bare ved endring. Pauser når fanen ikke er synlig.
  useEffect(() => {
    if (initial.phase === 'historikk') return;
    let t, dead = false;
    const full = async () => {
      const d = await rpcClient('lm_live', args); if (dead || !d) return;
      const old = prev.current, nu = new Map(d.results.map(r => [r.id, sig(r)]));
      if (old) { const ch = new Set(); nu.forEach((v, id) => { if (old.get(id) !== v) ch.add(id); }); if (ch.size) { setFresh(ch); setTimeout(() => setFresh(new Set()), 6000); } }
      prev.current = nu; setLive(d);
    };
    const loop = async () => {
      if (dead) return;
      if (document.hidden) { t = setTimeout(loop, 1500); return; }
      try {
        const s = await rpcClient('lm_live_stamp', args);
        if (dead) return;
        if (s) {
          setSkew(new Date(s.now).getTime() - Date.now()); setStartsAt(s.starts_at); setErr(false);
          if (s.stamp !== stamp.current || s.phase !== phaseRef.current) { stamp.current = s.stamp; await full(); }
          phaseRef.current = s.phase; setPhase(s.phase);
          if (s.phase === 'historikk') return;
        }
      } catch { setErr(true); }
      t = setTimeout(loop, phaseRef.current === 'pagaende' ? 2500 : 20000);
    };
    loop();
    const vis = () => { if (!document.hidden) { clearTimeout(t); loop(); } };
    document.addEventListener('visibilitychange', vis);
    return () => { dead = true; clearTimeout(t); document.removeEventListener('visibilitychange', vis); };
  }, [args, initial.phase]);

  useEffect(() => { setNow(Date.now()); }, []);
  const target = startsAt ? new Date(startsAt).getTime() : null;
  const serverNow = now + skew;
  const counting = now > 0 && phase !== 'historikk' && target && serverNow < target;
  useEffect(() => { if (!counting) return; const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, [counting]);

  const all = live.results || [];
  const done = phase === 'historikk';
  const sc = useMemo(() => new Set(statcards || []), [statcards]);
  const classList = (classes || []).filter(c => all.some(r => r.class === c.key));
  const rows = all.filter(r => r.gender === gender && (cls === 'alle' || r.class === cls));
  const jerseys = r => order.map(key => { const s = (r.stages || {})[key]; return <Jersey key={key} v={s && s.status === 'ok' ? s.jersey : null} size={19} title={`${NAME[key]}: ${s ? (s.status === 'ok' ? fmtMs(s.time_ms) : s.status.toUpperCase()) : 'ikke løpt'}`} />; });
  const nameCell = (r, js) => (<td className="who">
    {done && sc.has(r.runner_id) ? <a href={withPv(`/${k}/deltakere/${r.runner_id}`, preview)}><b>{r.first_name} {r.last_name}</b></a> : <b>{r.first_name} {r.last_name}</b>}
    {r.nickname && <i> «{r.nickname}»</i>}
    <div className="muted small">{[r.bib != null ? '#' + r.bib : null, r.club, cls === 'alle' && classList.length > 1 ? r.class_label : null].filter(Boolean).join(', ')}</div>
    {js && <div className="jsm">{jerseys(r)}{!r.complete && <span className="muted small"> {r.stages_done}/5</span>}</div>}</td>);

  let table;
  if (view === 'total') {
    const sorted = rows.filter(r => r.stages_done > 0).sort((a, b) => (done ? (b.complete - a.complete) : 0) || (b.total - a.total) || (b.stages_done - a.stages_done));
    const list = ranked(sorted, r => (done ? (r.complete ? 1 : 0) : 0) + ':' + r.total);
    table = !list.length ? <p className="soon">Ingen resultater her ennå.</p> : (
      <div className="scroll"><table className="r live">
        <thead><tr><th></th><th>Løper</th><th className="c hm">Etapper</th><th className="num">Poeng</th><th className="num">UR</th></tr></thead>
        <tbody>{list.map(({ r, rk }) => (<tr key={r.id} className={(rk === 1 && (r.complete || !done) ? 't1 ' : '') + (fresh.has(r.id) ? 'new' : '')}>
          <td className="rk">{done && !r.complete ? '' : rk}</td>{nameCell(r, true)}
          <td className="js c hm">{jerseys(r)}
            {!r.complete && <div className="muted small">{r.stages_done}/5</div>}</td>
          <td className="num b">{nb(r.total / 5)}</td>
          <td className="num">{r.complete ? nb(r.ur_score) : '–'}</td></tr>))}</tbody></table></div>);
  } else {
    const withS = rows.filter(r => (r.stages || {})[view]);
    const ok = withS.filter(r => r.stages[view].status === 'ok').sort((a, b) => a.stages[view].time_ms - b.stages[view].time_ms);
    const rest = withS.filter(r => r.stages[view].status !== 'ok');
    const best = ok.length ? ok[0].stages[view].time_ms : null;
    const list = ranked(ok, r => r.stages[view].time_ms);
    table = !withS.length ? <p className="soon">Ingen tider på {NAME[view]} ennå.</p> : (
      <div className="scroll"><table className="r live">
        <thead><tr><th></th><th>Løper</th><th className="num">Tid</th><th className="num">Diff</th><th className="num">Poeng</th><th className="c">Trøye</th></tr></thead>
        <tbody>{list.map(({ r, rk }) => { const s = r.stages[view]; return (<tr key={r.id} className={(rk === 1 ? 't1 ' : '') + (fresh.has(r.id) ? 'new' : '')}>
          <td className="rk">{rk}</td>{nameCell(r)}<td className="num b">{fmtMs(s.time_ms)}</td><td className="num muted">{fmtGap(s.time_ms - best)}</td>
          <td className="num">{s.points != null ? nb(s.points) : '–'}</td><td className="c"><Jersey v={s.jersey} size={20} title={JERSEY[s.jersey]?.[2]} /></td></tr>); })}
          {rest.map(r => <tr key={r.id} className="out"><td className="rk"></td>{nameCell(r)}<td className="num">{r.stages[view].status.toUpperCase()}</td><td></td><td></td><td></td></tr>)}</tbody></table></div>);
  }

  const nG = g => all.filter(r => r.gender === g && r.stages_done > 0).length;
  return (<>
    <div className={'livebar ' + phase}>
      {counting ? <><div><div className="eyebrow">Start om</div><Countdown ms={target - serverNow} /></div>
          <p className="muted small">Første start kl. {fmtClock(startsAt)}. Resultatene dukker opp her fortløpende når løpet er i gang.</p></>
        : phase === 'pagaende' ? <><span className="chip live"><i className="dot" />Live</span>
          <span className="muted small">Oppdateres automatisk{live.last_result ? `. Siste tid registrert kl. ${new Date(live.last_result).toLocaleTimeString('nb-NO', { timeZone: 'Europe/Oslo' })}` : ''}{err ? '. Mister forbindelsen, prøver igjen …' : ''}</span></>
        : phase === 'kommende' ? <span className="muted">Live-resultatene starter når løpet begynner.</span>
        : <span className="muted">Endelige resultater. {all.filter(r => r.complete).length} fullførte alle fem etappene.</span>}
    </div>
    <div className="controls">
      <div className="seg">{[['K', 'Kvinner'], ['M', 'Menn']].map(([g, l]) => <button key={g} className={gender === g ? 'on' : ''} onClick={() => setGender(g)}>{l} <span>{nG(g)}</span></button>)}</div>
      {classList.length > 1 && <select value={cls} onChange={e => setCls(e.target.value)} aria-label="Klasse">
        <option value="alle">Alle klasser</option>{classList.map(c => <option key={c.key} value={c.key}>{c.name}</option>)}</select>}
    </div>
    <div className="vtabs">
      <button className={view === 'total' ? 'on' : ''} onClick={() => setView('total')}><img className="sic" src="/urc-logo.svg" width={26} height={26} alt="" />Totalt</button>
      {order.map(key => <button key={key} className={view === key ? 'on' : ''} onClick={() => setView(key)}><StageIcon k={key} size={26} />{NAME[key]}</button>)}
    </div>
    {table}
  </>);
}
