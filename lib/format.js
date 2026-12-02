export const STAGES = ['gate', 'sprint', 'teknisk', 'vertikal', 'utfor'];
export const NAME = { gate: 'Gate', sprint: 'Sprint', teknisk: 'Teknisk', vertikal: 'Vertikal', utfor: 'Utfor' };
export const TAG = { gate: 'Flat asfalt, løpsøkonomi', sprint: 'Eksplosiv toppfart', teknisk: 'Svinger, hinder, spenst', vertikal: 'Bratt motbakke', utfor: 'Utforbakke, mykt underlag' };
const MND = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
export const fmtDate = d => { if (!d) return ''; const [y, m, day] = d.slice(0, 10).split('-').map(Number); return `${day}. ${MND[m - 1]} ${y}`; };
export const fmtMs = ms => { if (ms == null) return '–'; const t = ms / 1000, m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(s % 1 ? 1 : 0).replace('.', ','); };
export const nb = (v, d = 1) => v == null ? '–' : Number(v).toLocaleString('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d });
export const isStrava = u => /strava\.com/.test(u || '');
// Trøyeikon (samme som i Mesterøkta-appen og portalen)
export const JERSEY = { svart: ['#111', '#666', 'Svart'], rod: ['#8a1a1a', '#e08080', 'Rød'], bla: ['#1a2a7a', '#7a9bbf', 'Blå'], gronn: ['#1a4a2a', '#a8c5a0', 'Grønn'], gul: ['#7a5e00', '#d4a020', 'Gul'], hvit: ['#cfcfcf', '#888', 'Hvit'] };
