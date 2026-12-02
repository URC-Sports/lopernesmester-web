// Felles topp for arrangementssidene: Banner og faner (Informasjon, Aktuelt, Deltakere, Resultater)
import { mediaUrl, withPv } from '@/lib/env';
import { PHASE, fmtWhen } from '@/lib/format';

export default function Shell({ data, k, tab, preview, children }) {
  const e = data.event, ps = data.participants || [];
  const photo = mediaUrl(data.content?.photo_path);
  const live = e.phase === 'pagaende';
  const tabs = [['info', '', 'Informasjon', 'Info'], ['aktuelt', '/aktuelt', 'Aktuelt'], ['deltakere', '/deltakere', 'Deltakere'],
                ['resultater', '/resultater', live ? 'Live' : 'Resultater', live ? 'Live' : 'Resultat']];
  const big = tab === 'info';
  return (<>
    <section className={'hero' + (big ? '' : ' slim')}>
      {photo && <img src={photo} alt="" />}
      <div className="in">
        <div>
          <div className="chips">
            {(e.is_test || !e.is_public) && <span className="chip test">{e.is_test ? 'Testside' : 'Ikke publisert'}</span>}
            <span className={'chip ' + (live ? 'live' : 'gold')}>{live && <i className="dot" />}{PHASE[e.phase] || ''}</span>
          </div>
          <h1>{e.name}</h1>
          {big && <div className="stats">
            <div><b>{ps.length}</b><span>{e.phase === 'historikk' ? 'Deltakere' : 'Påmeldt'}</span></div>
            <div><b>{ps.filter(p => p.gender === 'K').length}</b><span>Kvinner</span></div>
            <div><b>{ps.filter(p => p.gender === 'M').length}</b><span>Menn</span></div>
          </div>}
        </div>
        <div className="when"><b>{fmtWhen(e)}</b><span>{e.venue || data.location?.name}</span></div>
      </div>
    </section>
    <nav className="tabs">{tabs.map(([id, path, label, short]) =>
      <a key={id} href={withPv(`/${k}${path}`, preview)} className={tab === id ? 'on' : ''}>{id === 'resultater' && live && <i className="dot" />}<span className="l">{label}</span><span className="s">{short || label}</span></a>)}</nav>
    {children}
  </>);
}
