'use client';
// Kart med hele ruta (stiplet), etappene i farger og nummererte startpunkter. Kartverket topografisk gråtone.
import { useEffect, useRef } from 'react';
import { COLOR, NAME, TAG, fmtLen, isStrava } from '@/lib/format';
import 'leaflet/dist/leaflet.css';

const TILES = 'https://cache.kartverket.no/v1/wmts/1.0.0/topograatone/default/webmercator/{z}/{y}/{x}.png';

export default function CourseMap({ course, route }) {
  const el = useRef(null);
  useEffect(() => {
    let map;
    (async () => {
      const L = (await import('leaflet')).default;
      if (!el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([63.43, 10.39], 14);
      L.tileLayer(TILES, { attribution: '© Kartverket', maxZoom: 18 }).addTo(map);
      const all = [];
      if (route?.line?.length > 1) { L.polyline(route.line, { color: '#0d1b2e', weight: 4, opacity: .55, dashArray: '2 7', lineCap: 'round' }).addTo(map); all.push(...route.line); }
      course.forEach((c, i) => {
        const link = c.strava_url ? `<br><a href="${c.strava_url}" target="_blank" rel="noopener">${isStrava(c.strava_url) ? 'Strava-segment' : 'Se traséen'} ↗</a>` : '';
        const pop = `<b style="color:${COLOR[c.key]}">${i + 1}. ${NAME[c.key]}</b><br>${c.description || TAG[c.key]}${c.distance_m ? '<br>' + fmtLen(c.distance_m) + (c.climb_m ? ' · ' + c.climb_m + ' hm' : '') : ''}${link}`;
        if (c.line?.length > 1) { L.polyline(c.line, { color: COLOR[c.key], weight: 5, opacity: .92 }).bindPopup(pop).addTo(map); all.push(...c.line); }
        const start = c.start || c.line?.[0];
        if (start) {
          const icon = L.divIcon({ className: '', iconSize: [28, 28], iconAnchor: [14, 14],
            html: `<div style="width:28px;height:28px;border-radius:50%;background:${COLOR[c.key]};border:2.5px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.45);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:16px;line-height:23px;text-align:center">${i + 1}</div>` });
          L.marker(start, { icon }).bindPopup(pop).addTo(map); all.push(start);
        }
      });
      if (all.length) map.fitBounds(L.latLngBounds(all), { padding: [24, 24], maxZoom: 16 });
    })();
    return () => map?.remove();
  }, [course, route]);
  return <div ref={el} className="map" />;
}
