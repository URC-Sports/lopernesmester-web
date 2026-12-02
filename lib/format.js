export const STAGES = ['gate', 'sprint', 'teknisk', 'vertikal', 'utfor'];
export const NAME = { gate: 'Gate', sprint: 'Sprint', teknisk: 'Teknisk', vertikal: 'Vertikal', utfor: 'Utfor' };
export const TAG = { gate: 'Flat asfalt, løpsøkonomi', sprint: 'Eksplosiv toppfart', teknisk: 'Svinger, hinder, spenst', vertikal: 'Bratt motbakke', utfor: 'Utforbakke, mykt underlag' };
const MND = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
export const fmtDate = d => { if (!d) return ''; const [y, m, day] = d.slice(0, 10).split('-').map(Number); return `${day}. ${MND[m - 1]} ${y}`; };
const TZ = 'Europe/Oslo';
export const fmtClock = ts => ts ? new Date(ts).toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit', timeZone: TZ }) : '';
export const fmtStamp = ts => ts ? new Date(ts).toLocaleString('nb-NO', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: TZ }) : '';
// Sekunder etter midnatt (Simulatoren) til klokkeslett
export const fmtSec = s => { if (s == null) return ''; const t = Math.round(s / 60), h = Math.floor(t / 60) % 24, m = t % 60; return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
export const fmtMs = ms => { if (ms == null) return '–'; const t = ms / 1000, m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(s % 1 ? 1 : 0).replace('.', ','); };
export const nb = (v, d = 1) => v == null ? '–' : Number(v).toLocaleString('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d });
export const isStrava = u => /strava\.com/.test(u || '');
export const JERSEY = { svart: ['#111', '#666', 'Svart', 'Elite'], rod: ['#8a1a1a', '#e08080', 'Rød', ''], bla: ['#1a2a7a', '#7a9bbf', 'Blå', 'Supermosjonist'], gronn: ['#1a4a2a', '#a8c5a0', 'Grønn', 'Mosjonist'], gul: ['#7a5e00', '#d4a020', 'Gul', ''], hvit: ['#cfcfcf', '#888', 'Hvit', 'Fullført etappe'] };
export const SKILLS = [['uth', 'UTH', 'Utholdenhet'], ['str', 'STR', 'Styrke'], ['oko', 'ØKO', 'Løpsøkonomi'], ['flx', 'FLX', 'Fleksibilitet'], ['frt', 'FRT', 'Fart'], ['mot', 'MOT', 'Motstandsevne']];
export const PHASE = { kommende: 'Kommer', pagaende: 'Pågår nå', historikk: 'Gjennomført' };
export const COLOR = { gate: '#3b7dd8', sprint: '#e8a317', teknisk: '#4f9a6a', vertikal: '#d0453b', utfor: '#8a5cc7' };
const osloDay = ts => new Date(ts).toLocaleDateString('sv-SE', { timeZone: TZ });
// Dato, og klokkeslett når tidsrommet er samme dag (f.eks. 14. august 2027 · 10:00–14:00)
export const fmtWhen = e => { if (e.live_from && e.live_to && osloDay(e.live_from) === osloDay(e.live_to)) return `${fmtDate(osloDay(e.live_from))} · ${fmtClock(e.live_from)}–${fmtClock(e.live_to)}`; return fmtDate(e.event_date); };
export const fullName = r => [r.first_name, r.last_name].filter(Boolean).join(' ');
export const fmtGap = ms => ms == null ? '' : ms <= 0 ? '' : '+' + fmtMs(ms);
export const NEWS_KIND = { nyhet: 'Nyhet', deltaker: 'Deltakerhistorie', duell: 'Duell', annet: 'Aktuelt' };
