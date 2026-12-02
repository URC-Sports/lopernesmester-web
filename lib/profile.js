// Løpertype: Samme beregning som Stat Card i Mesterøkta-appen (log-tider, kjønnsjustert, krympet spredning)
import { STAGES, NAME } from './format';

const P = { T1: 0.8, T2: 0.3, K: 30, MIN_POOL: 10, MIN_CLASS: 3 };
const PURE = { gate: 'Gateløper', sprint: 'Sprinter', teknisk: 'Tekniker', vertikal: 'Klatrer', utfor: 'Utforløper' };
const SKY = ['teknisk', 'vertikal', 'utfor'];
export const PROFILE_INFO = {
  'Gateløper': 'Du er best når underlaget er flatt og hardt og farten skal holdes jevn. Rytme, løpsøkonomi og aerob kapasitet er dine sterkeste sider, mens store variasjoner i underlag og terreng koster deg mer enn andre.',
  'Sprinter': 'Toppfart er våpenet ditt. Du skiller deg tydelig ut på den korteste etappen, der eksplosivitet og akselerasjon avgjør, men du er svakere når løypa blir lengre og krever mer utholdenhet.',
  'Klatrer': 'Når det går bratt oppover drar du ifra. Du har en stor motor og sterke bein, og flytter kroppen effektivt i bratt terreng. Det er på Vertikal du skiller deg mest ut.',
  'Tekniker': 'Du er best når rytmen brytes. Svinger, hinder og skiftende underlag er der du skiller deg ut, takket være en kombinasjon av god utholdenhet, koordinasjon, balanse og evnen til å lese terrenget raskt.',
  'Utforløper': 'Du evner å slippe deg løs der andre bremser. Du tåler fart og støt nedover, har styrken til å holde kontrollen og navigere godt sammen med utholdenheten til å holde trykket hele veien ned.',
  'Mellomdistanseløper': 'Du kombinerer høy toppfart med god aerob kapasitet. Sprint og Gate er dine sterkeste etapper, og du er best når farten er høy og du kan presse hele veien.',
  'Langdistanseløper': 'Du har høy aerob kapasitet, god løpsøkonomi og mental styrke. Gate og Vertikal er dine sterkeste etapper, og du holder trykket over tid, også når løypa blir kupert.',
  'Skyrunner': 'Du er hjemme i fjellet. Du er sterk oppover, nedover og i teknisk terreng, og du er best når løypa krever alt på en gang: Motor i bakken, kontroll nedover og flyt der underlaget varierer.',
  'Allrounder': 'Du har ingen tydelig svake egenskaper. Prestasjonene dine er jevne på tvers av alle fem disiplinene, og det er nettopp det URC handler om: Den ultimate løperen er den som mestrer alt.',
};

const times = r => {
  const t = {};
  for (const k of STAGES) { const s = (r.stages || {})[k]; if (!s || s.status !== 'ok' || !s.time_ms) return null; t[k] = s.time_ms; }
  return t;
};

export function computeProfile(own, rows) {
  const g = own.gender;
  if (g !== 'M' && g !== 'K') return null;
  const pool = rows.map(x => ({ id: x.id, g: x.gender, t: times(x) })).filter(x => x.t && (x.g === 'M' || x.g === 'K'));
  const me = pool.find(x => x.id === own.id);
  if (!me) return null;
  if (pool.length < P.MIN_POOL || pool.filter(x => x.g === g).length < P.MIN_CLASS) return { pending: true };
  const mean = { M: {}, K: {} };
  ['M', 'K'].forEach(sx => { const grp = pool.filter(x => x.g === sx); STAGES.forEach(k => { mean[sx][k] = grp.length ? grp.reduce((a, x) => a + Math.log(x.t[k]), 0) / grp.length : 0; }); });
  const n = pool.length, sd = {};
  STAGES.forEach(k => {
    const c = pool.map(x => Math.log(x.t[k]) - mean[x.g][k]);
    const mu = c.reduce((a, b) => a + b, 0) / n;
    sd[k] = Math.sqrt(c.reduce((a, b) => a + (b - mu) * (b - mu), 0) / (n - 1));
  });
  const sdCommon = Math.sqrt(STAGES.reduce((a, k) => a + sd[k] * sd[k], 0) / STAGES.length);
  const w = n / (n + P.K), z = {};
  STAGES.forEach(k => { const s = w * sd[k] + (1 - w) * sdCommon; z[k] = s > 0 ? -(Math.log(me.t[k]) - mean[g][k]) / s : 0; });
  const zMean = STAGES.reduce((a, k) => a + z[k], 0) / STAGES.length;
  const d = {}; STAGES.forEach(k => { d[k] = z[k] - zMean; });
  const order = STAGES.slice().sort((a, b) => d[b] - d[a]);
  const a = order[0], b = order[1];
  const spread = d[order[0]] - d[order[order.length - 1]], gap = d[a] - d[b];
  const isPair = (x, y) => (a === x && b === y) || (a === y && b === x);
  let type, secondary = null;
  if (spread < P.T1) type = 'Allrounder';
  else if (gap >= P.T2) type = PURE[a];
  else if (SKY.includes(a) && SKY.includes(b)) type = 'Skyrunner';
  else if (isPair('sprint', 'gate')) type = 'Mellomdistanseløper';
  else if (isPair('gate', 'vertikal')) type = 'Langdistanseløper';
  else { type = PURE[a]; secondary = NAME[b]; }
  return { type, secondary };
}
