// Arrangementssiden for Løpernes Mester. Server-komponent: ferdig HTML til søkemotorer og deling.
import Jersey from './Jersey';
import { mediaUrl, PORTAL } from '@/lib/data';
import { STAGES, NAME, TAG, fmtDate, fmtMs, nb, isStrava } from '@/lib/format';

function ResultTable({ rows, order }) {
  if (!rows.length) return <p className="muted">Ingen resultater i denne klassen ennå.</p>;
  return (<div className="scroll"><table className="r">
    <thead><tr><th></th><th>Løper</th><th className="num">Poeng</th><th className="num">UR-Score</th><th>Trøyer</th></tr></thead>
    <tbody>{rows.map(r => (
      <tr key={r.registration_id} className={r.rank_gender === 1 ? 't1' : ''}>
        <td className="rk">{r.complete ? r.rank_gender : ''}</td>
        <td>{r.first_name} {r.last_name}{r.nickname ? <i className="muted"> «{r.nickname}»</i> : null}{r.club ? <div className="muted" style={{ fontSize: 12.5 }}>{r.club}</div> : null}</td>
        <td className="num">{nb(r.total / 5)}</td>
        <td className="num">{r.complete ? nb(r.ur_score) : '–'}</td>
        <td className="js">{order.map(k => { const s = (r.stages || {})[k]; return <Jersey key={k} v={s && s.jersey} size={18} title={`${NAME[k]}: ${s ? fmtMs(s.time_ms) : 'ikke løpt'}`} />; })}</td>
      </tr>))}</tbody></table></div>);
}

export default function EventPage({ data, start, res }) {
  const { event: e, content: ct = {}, partners = [], ambassadors = [], news = [], counts = {} } = data;
  const stages = (data.stages || []).filter(s => STAGES.includes(s.key));
  const order = stages.length ? stages.map(s => s.key) : STAGES;
  const photo = mediaUrl(ct.photo_path);
  const done = res.filter(r => r.stages_done > 0);
  const byG = g => done.filter(r => r.gender === g).sort((a, b) => (b.complete - a.complete) || (a.rank_gender - b.rank_gender));
  const names = g => start.filter(r => r.gender === g);

  return (<>
    <section className="hero">
      {photo && <img src={photo} alt="" />}
      <div className="in">
        <div>
          <div className="chips">
            {e.is_test && <span className="chip test">Testside</span>}
            <span className="chip gold">{e.past ? 'Gjennomført' : 'Påmelding'}</span>
          </div>
          <h1>{e.name}</h1>
          <div className="stats">
            <div><b>{e.past ? done.length : counts.registered || 0}</b><span>{e.past ? 'Løpere' : 'Påmeldt'}</span></div>
            <div><b>{e.past ? done.filter(r => r.gender === 'K').length : counts.women || 0}</b><span>Kvinner</span></div>
            <div><b>{e.past ? done.filter(r => r.gender === 'M').length : counts.men || 0}</b><span>Menn</span></div>
          </div>
        </div>
        <div className="when"><b>{fmtDate(e.event_date)}</b><span>{e.venue || (data.location && data.location.name)}</span></div>
      </div>
    </section>

    {ct.intro && <section className="panel"><div className="eyebrow">Om løpet</div><h2 className="h">Hvem er den mest komplette løperen?</h2><p className="body">{ct.intro}</p></section>}

    {news.length > 0 && <section className="panel"><div className="eyebrow">Siste nytt</div><h2 className="h">Fra arrangøren</h2>
      <div className="news">{news.map((n, i) => <article key={i}><time>{fmtDate(n.published_at)}</time><h3>{n.title}</h3>{n.body && <p className="body" style={{ margin: '4px 0 0' }}>{n.body}</p>}</article>)}</div></section>}

    <section className="panel"><div className="eyebrow">Etappene</div><h2 className="h">Fem løpsdisipliner i ett løp</h2>
      <div className="stages">{(stages.length ? stages : STAGES.map(key => ({ key }))).map((s, i) => (
        <div className="stage" key={s.key}><span className="n">{i + 1}</span><h3>{NAME[s.key]}</h3><div className="tag">{TAG[s.key]}</div>
          {s.desc && <p>{s.desc}</p>}
          {s.strava && <a href={s.strava} target="_blank" rel="noopener" style={{ fontSize: 13, fontWeight: 600 }}>{isStrava(s.strava) ? 'Strava-segment' : 'Se traséen'} ↗</a>}
        </div>))}</div></section>

    <section className="panel"><div className="eyebrow">Program og arena</div><h2 className="h">Løpsdagen</h2>
      <p className="soon">Puljer og starttider kommer fra Simulatoren, og arenakartet fra Riggen, når de er fylt ut for arrangementet i portalen.</p></section>

    {done.length > 0 && <section className="panel"><div className="eyebrow">{e.past ? 'Resultater' : 'Live-resultater'}</div><h2 className="h">Resultatliste</h2>
      <div className="cols"><div><h3 className="muted" style={{ fontFamily: 'Barlow Condensed', textTransform: 'uppercase' }}>Kvinner</h3><ResultTable rows={byG('K')} order={order} /></div>
        <div><h3 className="muted" style={{ fontFamily: 'Barlow Condensed', textTransform: 'uppercase' }}>Menn</h3><ResultTable rows={byG('M')} order={order} /></div></div></section>}

    {start.length > 0 && <section className="panel"><div className="eyebrow">Deltakere</div><h2 className="h">{e.past ? 'Disse løp' : 'Startliste'}</h2>
      <div className="cols">{['K', 'M'].map(g => <div key={g}><h3 className="muted" style={{ fontFamily: 'Barlow Condensed', textTransform: 'uppercase' }}>{g === 'K' ? 'Kvinner' : 'Menn'} · {names(g).length}</h3>
        <div className="names">{names(g).map((r, i) => <div key={i}>{r.first_name} {r.last_name}{r.nickname ? <i> «{r.nickname}»</i> : null}</div>)}</div></div>)}</div></section>}

    {ambassadors.length > 0 && <section className="panel"><div className="eyebrow">Ambassadører</div><h2 className="h">Med på laget</h2>
      <div className="cols">{ambassadors.map((a, i) => <div key={i} style={{ display: 'flex', gap: 14 }}>{a.photo_path && <img src={mediaUrl(a.photo_path)} alt="" style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }} />}
        <div><b>{a.name}</b>{a.title && <div className="muted" style={{ fontSize: 13.5 }}>{a.title}</div>}{a.bio && <p style={{ fontSize: 14.5, margin: '6px 0 0' }}>{a.bio}</p>}</div></div>)}</div></section>}

    {ct.practical && <section className="panel"><div className="eyebrow">Praktisk info</div><h2 className="h">Før du kommer</h2><p className="body">{ct.practical}</p></section>}

    {partners.length > 0 && <section className="panel"><div className="eyebrow">Partnere</div><h2 className="h">Takk til</h2>
      <div className="partners">{partners.map(p => <a key={p.slug} className="partner" href={p.website_url || '#'} target="_blank" rel="noopener" title={p.slogan || p.name}>
        {p.logo_path ? <img src={mediaUrl(p.logo_path, 'partner-logos')} alt={p.name} /> : p.name}</a>)}</div></section>}
  </>);
}
