// Program for løpsdagen fra Simulatoren: Puljer (etter trøyenivå) og starttid per etappe
import Jersey from './Jersey';
import StageIcon from './StageIcon';
import { NAME, fmtSec } from '@/lib/format';

export default function Program({ program }) {
  const order = (program.order || []).filter(k => NAME[k]);
  const puljer = program.puljer || [];
  if (!puljer.length) return null;
  return (<>
    <div className="prog-sum">
      <div><b>{fmtSec(program.start)}</b><span>Første start</span></div>
      <div><b>{fmtSec(program.end)}</b><span>Siste i mål</span></div>
      <div><b>{puljer.length}</b><span>Puljer</span></div>
      {program.size ? <div><b>{program.size}</b><span>Per pulje</span></div> : null}
    </div>
    <div className="scroll"><table className="r prog">
      <thead><tr><th>Pulje</th>{order.map(k => <th key={k} className="c"><StageIcon k={k} size={30} /><div>{NAME[k]}</div></th>)}</tr></thead>
      <tbody>{puljer.map(p => {
        const by = Object.fromEntries((p.stages || []).map(s => [s.key, s]));
        return (<tr key={p.n}><td className="nw"><Jersey v={p.jersey} size={18} /> Pulje {p.n}</td>
          {order.map(k => <td key={k} className="c num">{by[k] ? fmtSec(by[k].start) : '–'}</td>)}</tr>);
      })}</tbody></table></div>
    <p className="muted small">Starttid per etappe. Puljene settes etter trøyenivå, og tidene er foreløpige til endelig program er sendt ut.</p>
  </>);
}
