'use client';
// Løypekartet: Etappene som heltrukne linjer med etappeikonene ved start (Leaflet + Kartverket)
import { useEffect, useRef } from 'react';
import { NAME, COLOR } from '@/lib/format';

const TILES = 'https://cache.kartverket.no/v1/wmts/1.0.0/topograatone/default/webmercator/{z}/{y}/{x}.png';
function leaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (window.__lf) return window.__lf;
  window.__lf = new Promise((res, rej) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.onload = () => res(window.L); s.onerror = rej; document.head.appendChild(s);
  });
  return window.__lf;
}

export default function CourseMap({ lines, order }) {
  const ref = useRef(null);
  useEffect(() => {
    let map, dead = false;
    leaflet().then(L => {
      if (dead || !ref.current) return;
      map = L.map(ref.current, { scrollWheelZoom: false, attributionControl: true });
      L.tileLayer(TILES, { maxZoom: 19, attribution: '© <a href="https://www.kartverket.no/">Kartverket</a>' }).addTo(map);
      const all = [];
      order.forEach(k => {
        const ln = (lines[k] || []).filter(p => Array.isArray(p) && isFinite(p[0]) && isFinite(p[1]));
        if (ln.length < 2) return;
        all.push(...ln);
        L.polyline(ln, { color: '#fff', weight: 7, opacity: .7 }).addTo(map);
        L.polyline(ln, { color: COLOR[k], weight: 4, opacity: 1 }).bindTooltip(NAME[k], { sticky: true }).addTo(map);
        L.marker(ln[0], { icon: L.divIcon({ className: '', iconSize: [38, 38], iconAnchor: [19, 19], html: `<div class="mk" style="border-color:${COLOR[k]}"><img src="/icons/${k}.svg" alt=""></div>` }) })
          .bindTooltip(NAME[k] + ': Start', { direction: 'top', offset: [0, -16] }).addTo(map);
      });
      if (all.length) map.fitBounds(all, { padding: [24, 24] }); else map.setView([63.42, 10.39], 12);
    }).catch(() => {});
    return () => { dead = true; if (map) map.remove(); };
  }, [lines, order]);
  return <div ref={ref} className="map" />;
}
