// Stat Card: Samme oppbygning som i Mesterøkta-appen (etapper med trøyer, ferdigheter, løpertype, UR-Score og stjerner). Ingen nedlasting her.
import Jersey from './Jersey';
import StageIcon from './StageIcon';
import { SPORT_LABEL } from '@/lib/sports';
import { PROFILE_INFO } from '@/lib/profile';
import { SKILLS, nb } from '@/lib/format';

const Star = ({ c }) => <svg width="30" height="30" viewBox="0 0 24 24"><path fill={c} d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z" /></svg>;

export default function StatCard({ p, r, order, profile }) {
  const visual = r.complete && r.ur_score != null ? Math.round(r.ur_score) / 2 : 0;
  return (<div className="statcard">
    <div className="sc-head">
      <div className="sc-tag">Stat Card</div>
      <img className="sc-logo" src="/urc-logo.svg" alt="URC" />
      <div className="sc-name">{p.first_name} {p.last_name}{p.nickname && <span className="nick"> «{p.nickname}»</span>}</div>
      {p.sport && SPORT_LABEL[p.sport] && <div className="sc-sport">Favorittsport: {SPORT_LABEL[p.sport]}</div>}
    </div>
    <div className="sc-stages">{order.map(k => { const s = (r.stages || {})[k]; const ok = s && s.status === 'ok';
      return <div key={k} className={'sc-cell' + (ok ? '' : ' off')}><StageIcon k={k} size={40} /><Jersey v={ok ? s.jersey : null} size={18} /></div>; })}</div>
    {r.complete ? <>
      <div className="sc-label">Ferdigheter</div>
      <div className="sc-skills">{SKILLS.map(([key, abbr, name]) => (
        <div key={key} title={name}><div className="top"><b>{abbr}</b><span>{nb(r[key])}</span></div><div className="bar"><span style={{ width: Math.min(100, r[key] || 0) + '%' }} /></div></div>))}</div>
      <div className="sc-special"><span>Løpertype</span>
        {!profile ? <b>–</b> : profile.pending ? <em className="muted small">Klar når alle er i mål</em>
          : <div className="sc-type"><b title={PROFILE_INFO[profile.type]}>{profile.type}</b>{profile.secondary && <div className="muted small">Sterk også på {profile.secondary}</div>}</div>}</div>
      <div className="urrow"><span>UR-Score</span><b>{nb(r.ur_score)}</b></div>
      <div className="stars"><div className="srow">{[0, 1, 2, 3, 4].map(i => <Star key={i} c="#2a4f7a" />)}</div>
        <div className="srow fill" style={{ width: (visual / 5) * 100 + '%' }}>{[0, 1, 2, 3, 4].map(i => <Star key={i} c="#f5a623" />)}</div></div>
    </> : <div className="locked">Stat Card låses opp når løperen har fullført alle fem etappene.</div>}
    <div className="sc-foot">@urc.sports</div>
  </div>);
}
