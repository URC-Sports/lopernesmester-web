// lopernesmester.no/2026: Informasjon om arrangementet
import Shell from '@/components/Shell';
import StageIcon from '@/components/StageIcon';
import Program from '@/components/Program';
import CourseMap from '@/components/CourseMap';
import { load, meta } from '@/lib/page';
import { mediaUrl, withPv } from '@/lib/env';
import { STAGES, NAME, TAG, fmtDate, fmtClock, isStrava, NEWS_KIND } from '@/lib/format';

export const generateMetadata = ({ params, searchParams }) => meta(params, searchParams);

const TIER = { hovedpartner: 'Hovedpartner', partner: 'Partner', leverandor: 'Leverandør', vert: 'Vert', leder: 'Arrangør' };
const ROLE = { leder: 'Leder', deltaker: 'Deltaker', gjest: 'Gjest' };

export default async function Info({ params, searchParams }) {
  const { k, preview, data } = await load(params, searchParams);
  const { event: e, content: ct = {}, partners = [], ambassadors = [], news = [], tools = {}, heats = [] } = data;
  const stages = (data.stages || []).filter(s => STAGES.includes(s.key));
  const list = stages.length ? stages : STAGES.map(key => ({ key }));
  const program = tools.lopssimulator?.program;
  const lines = Object.fromEntries(list.map(s => [s.key, (s.line && s.line.length ? s.line : program?.lines?.[s.key]) || []]));
  const hasMap = Object.values(lines).some(l => l.length > 1);
  const arena = tools.arenarigg?.public?.path ? mediaUrl(tools.arenarigg.public.path) : null;
  const lead = news.slice(0, 2);

  return (<Shell data={data} k={k} tab="info" preview={preview}>
    {ct.intro && <section className="panel"><div className="eyebrow">Om løpet</div><h2 className="h">Hvem er den mest komplette løperen?</h2><p className="body">{ct.intro}</p></section>}

    <section className="panel"><div className="eyebrow">Etappene</div><h2 className="h">Fem løpsdisipliner i ett løp</h2>
      <div className="stages">{list.map(s => (
        <div className="stage" key={s.key}><StageIcon k={s.key} size={46} /><h3>{NAME[s.key]}</h3><div className="tag">{TAG[s.key]}</div>
          {s.desc && <p>{s.desc}</p>}
          {s.strava && <a href={s.strava} target="_blank" rel="noopener" className="small b">{isStrava(s.strava) ? 'Strava-segment' : 'Se traséen'} ↗</a>}
        </div>))}</div></section>

    <section className="panel"><div className="eyebrow">Program</div><h2 className="h">Løpsdagen</h2>
      {program?.puljer?.length ? <Program program={program} />
        : heats.length ? <div className="scroll"><table className="r"><thead><tr><th>Pulje</th><th className="num">Start</th></tr></thead>
            <tbody>{heats.map((h, i) => <tr key={i}><td>{h.name}</td><td className="num">{fmtClock(h.start_at)}</td></tr>)}</tbody></table></div>
        : <p className="soon">{e.starts_at ? `Første start kl. ${fmtClock(e.starts_at)}. ` : ''}Puljer og starttider kommer når programmet er klart.</p>}
    </section>

    {hasMap && <section className="panel"><div className="eyebrow">Løypekart</div><h2 className="h">Etappene i terrenget</h2>
      <CourseMap lines={lines} order={list.map(s => s.key)} />
      <div className="legend">{list.filter(s => lines[s.key].length > 1).map(s => <span key={s.key}><StageIcon k={s.key} size={22} />{NAME[s.key]}</span>)}</div></section>}

    {arena && <section className="panel"><div className="eyebrow">Arena</div><h2 className="h">Arenaen</h2>
      <a href={arena} target="_blank" rel="noopener"><img className="arena" src={arena} alt={'Arenakart' + (tools.arenarigg.public.name ? ': ' + tools.arenarigg.public.name : '')} /></a></section>}

    {lead.length > 0 && <section className="panel"><div className="eyebrow">Aktuelt</div><h2 className="h">Siste nytt</h2>
      <div className="news">{lead.map(n => <article key={n.id}><time>{NEWS_KIND[n.kind] || 'Aktuelt'} · {fmtDate(n.published_at)}</time><h3><a href={withPv(`/${k}/aktuelt`, preview) + '#s-' + n.id}>{n.title}</a></h3></article>)}</div>
      <p><a className="small b" href={withPv(`/${k}/aktuelt`, preview)}>Alle saker →</a></p></section>}

    {ct.practical && <section className="panel"><div className="eyebrow">Praktisk info</div><h2 className="h">Før du kommer</h2><p className="body">{ct.practical}</p></section>}

    {ambassadors.length > 0 && <section className="panel"><div className="eyebrow">Profiler</div><h2 className="h">Med på laget</h2>
      <div className="cards">{ambassadors.map((a, i) => <div className="pcard" key={i}>
        {a.photo_path ? <img src={mediaUrl(a.photo_path)} alt="" /> : <div className="ph">{(a.name || '?').slice(0, 1)}</div>}
        <div><b>{a.name}</b>{a.title && <div className="muted small">{a.title}</div>}{ROLE[a.role] && <span className="chip mini">{ROLE[a.role]}</span>}
          {a.bio && <p className="small">{a.bio}</p>}</div></div>)}</div></section>}

    {partners.length > 0 && <section className="panel"><div className="eyebrow">Partnere</div><h2 className="h">Takk til</h2>
      <div className="cards">{partners.map(p => { const In = p.website_url ? 'a' : 'div'; return (
        <In key={p.slug} className="pcard partner" {...(p.website_url ? { href: p.website_url, target: '_blank', rel: 'noopener' } : {})}>
          <div className="logo">{p.logo_path ? <img src={mediaUrl(p.logo_path, 'partner-logos')} alt={p.name} /> : <b>{p.name}</b>}</div>
          <div><b>{p.name}</b>{TIER[p.tier] && <div className="muted small">{TIER[p.tier]}</div>}{p.slogan && <p className="small">{p.slogan}</p>}</div></In>); })}</div></section>}
  </Shell>);
}
