/* Cuaca kota pemilik dari Open-Meteo (gratis, tanpa kunci). Kalau gagal atau kotanya belum dikenal: null,
   dan tampilan memakai jam kota saja. Tidak ada angka cuaca karangan. */
import { city } from "./core.js";

const COORDS = { jakarta: [-6.2088, 106.8456] };

export const weather = (async () => {
  const c = COORDS[city.toLowerCase()];
  if (!c) return null;
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 7000);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${c[0]}&longitude=${c[1]}`
      + `&current=temperature_2m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day&forecast_hours=4&timezone=Asia%2FJakarta`;
    const r = await fetch(url, { signal: ctl.signal });
    clearTimeout(timer);
    if (!r.ok) return null;
    const j = await r.json();
    const H = j.hourly;
    if (!j.current || !H || !H.time) return null;
    return {
      now: { t: Math.round(j.current.temperature_2m), code: j.current.weather_code, day: j.current.is_day !== 0 },
      hours: H.time.map((tm, i) => ({ h: +tm.slice(11, 13), t: Math.round(H.temperature_2m[i]), code: H.weather_code[i], day: H.is_day ? H.is_day[i] !== 0 : true }))
    };
  } catch (e) {
    return null;
  }
})();
