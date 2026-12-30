/* Alat bantu bersama: data turunan dari data.js, pembuat elemen, angka, dan animasi. */

/* global DATA, COPY, LOGO */
import { MARK, issuerLogo } from "./icons.js";
/* data.js disalin apa adanya dari v1, yang dua bahasa ({ id, en }). v2 hanya berbahasa Indonesia, jadi ambil id-nya. */
const indo = v => Array.isArray(v) ? v.map(indo)
  : v && typeof v === "object" ? (Object.keys(v).length === 2 && "id" in v && "en" in v ? indo(v.id) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, indo(x)])))
  : v;
export const D = indo(DATA);
export const C = COPY;
const LOGOS = typeof LOGO !== "undefined" ? LOGO : {};

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* h("div", { class: "x", onclick: fn }, anak...) */
export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) for (const k in props) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else if (k === "text") el.textContent = v;
    else if (k === "style" && typeof v === "object") {
      /* properti kustom (--x) wajib lewat setProperty */
      for (const sk in v) if (v[sk] != null) sk.startsWith("--") ? el.style.setProperty(sk, v[sk]) : (el.style[sk] = v[sk]);
    }
    else if (k === "dataset") Object.assign(el.dataset, v);
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const k of kids) {
    if (k == null || k === false) continue;
    if (Array.isArray(k)) add(el, k);
    else el.append(k.nodeType ? k : String(k));
  }
}
export function frag(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const range = (v, a, b) => clamp((v - a) / (b - a));
export const smooth = t => t * t * (3 - 2 * t);
export const easeOut = t => 1 - Math.pow(1 - t, 3);
export const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const frame = () => new Promise(r => requestAnimationFrame(() => r()));

export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
export const narrow = () => innerWidth < 760;
/* skala tampilan desktop (--uz di CSS). getBoundingClientRect dan clientX memakai piksel layar, sedangkan px di gaya
   dan animasi elemen yang di-zoom ikut diperkecil: bagi dengan uz(el) dulu */
export const uz = el => el.currentCSSZoom || 1;

export const EASE = "cubic-bezier(.2,.8,.2,1)";
export const EASE_IO = "cubic-bezier(.65,0,.35,1)";
export const SPRING = "cubic-bezier(.34,1.56,.64,1)";
export const SOFT = "cubic-bezier(.22,1,.36,1)";

/* Animasi masuk: sesudah selesai, elemen kembali ke gaya CSS-nya (keyframe terakhir harus sama dengan CSS). */
export function enter(el, frames, o = {}) {
  if (!el) return Promise.resolve();
  const opts = { duration: 500, easing: SOFT, fill: "backwards", ...(typeof o === "number" ? { duration: o } : o) };
  if (reduced) opts.duration = 1, opts.delay = 0;
  return el.animate(frames, opts).finished.catch(() => {});
}
/* Animasi yang hasil akhirnya ditulis ke style elemen. */
export function play(el, frames, o = {}) {
  if (!el) return Promise.resolve();
  const opts = { duration: 400, easing: SOFT, fill: "forwards", ...(typeof o === "number" ? { duration: o } : o) };
  if (reduced) opts.duration = 1, opts.delay = 0;
  const a = el.animate(frames, opts);
  return a.finished.then(() => { try { a.commitStyles(); } catch (e) { /* elemen tidak tampil */ } a.cancel(); }, () => {});
}
export function stopAnims(el) { el?.getAnimations?.().forEach(a => a.cancel()); }

export const firstName = D.name.trim().split(/\s+/).pop();
export const city = D.city.split(",")[0].trim();
export const FIELD = { design: "Desain", code: "Programming", both: "Desain dan programming", "": "Umum" };
/* kategori karya (29 Des 2026, permintaan pemilik): desain (sosial media), UI/UX, programming. Label "Desain" saja, bukan "Desain sosmed" (terlalu padat di sidebar, permintaan pemilik). Isi tiap proyek dari cats di data.js
   (boleh lebih dari satu); tanpa cats: field design = sosmed, code = programming. short = label di tombol yang sempit */
export const CATS = [
  { key: "sosmed", label: "Desain", short: "Desain", icon: "pen" },
  { key: "uiux", label: "UI/UX", short: "UI/UX", icon: "layers" },
  { key: "code", label: "Programming", short: "Programming", icon: "code" }
];
export const catLabel = k => (CATS.find(c => c.key === k) || {}).label || "";
export const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
export const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");

/* ---------- data turunan ---------- */
export const BRAND = {
  "Figma": ["#1e1e1e", "#fff"], "Canva": ["#00c4cc", "#fff"], "PHP": ["#777bb4", "#fff"], "Laravel": ["#ff2d20", "#fff"],
  "MySQL": ["#4479a1", "#fff"], "Tailwind CSS": ["#0f172a", "#38bdf8"], "Alpine.js": ["#2d3441", "#77c1d2"],
  "HTML": ["#e34f26", "#fff"], "CSS": ["#663399", "#fff"], "Python": ["#3776ab", "#fff"],
  "JavaScript": ["#f7df1e", "#1d1d1f"], "React": ["#20232a", "#61dafb"], "Next.js": ["#000", "#fff"], "Three.js": ["#000", "#fff"],
  "FastAPI": ["#009688", "#fff"], "Supabase": ["#1c1c1c", "#3fcf8e"], "PostgreSQL": ["#4169e1", "#fff"],
  "Cloudflare Workers": ["#f38020", "#fff"], "ESP32": ["#e7352c", "#fff"], "Arduino C++": ["#00878f", "#fff"]
};

export const PROJECTS = D.projects.map((p, i) => ({
  ...p, i,
  urls: [].concat(p.url || []).filter(Boolean),
  kinds: p.type.split(/,| dan /).map(s => cap(s.trim())).filter(Boolean),
  cats: [].concat(p.cats || (p.field === "code" ? "code" : "sosmed")),
  photos: (p.photos || []).filter(Boolean)
}));
export const pic = (name, small) => `proyek/${name}${small ? "-kecil" : ""}.webp`;
/* polaroid: foto kecil proyek dengan nama proyek bertulisan tangan. op = object-position foto */
export const polaroid = (p, op) => h("figure", { class: "pol", style: { "--op": op } },
  h("img", { src: pic(p.photos[0], true), alt: "", decoding: "async", draggable: "false" }), h("figcaption", null, p.title));
export const projectById = id => PROJECTS.find(p => p.id === id);

export const TOOLS = D.tools.map(([name, field, desc]) => ({
  name, field, desc,
  path: LOGOS[name] || "",
  colors: BRAND[name] || ["#1d1d1f", "#fff"],
  projects: PROJECTS.filter(p => p.tools.includes(name))
}));
export const toolByName = n => TOOLS.find(t => t.name === n) || { name: n, path: LOGOS[n] || "", colors: BRAND[n] || ["#1d1d1f", "#fff"], projects: [] };

/* logo merek versi monokrom + biru (revisi 3): logo putih, kotak biru untuk alat desain, hitam untuk alat kode.
   { bg, svg, s } ; s = ukuran logo di dalam kotak ; null kalau tidak ada logonya */
const TILE_BG = { design: "linear-gradient(180deg, #4a90f9, #1f68de)", code: "linear-gradient(180deg, #3a3a3d, #151517)" };
const DESIGN_BRANDS = ["Instagram", "Figma", "Canva", "Behance"];
export const tileBg = name => ((toolByName(name).field || (DESIGN_BRANDS.includes(name) ? "design" : "code")) === "design" ? TILE_BG.design : TILE_BG.code);
export function brandMark(name) {
  const bg = tileBg(name);
  if (MARK[name]) return { ...MARK[name], bg };
  const t = toolByName(name);
  return t.path ? { bg, svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="${t.path}"/></svg>` } : null;
}

/* logo alat sebagai kotak berwarna merek; alat tanpa logo memakai huruf depannya */
export function logo(name, cls = "") {
  const t = toolByName(name), m = brandMark(name);
  const el = h("span", { class: `lg ${cls}`, style: { "--bgc": m?.bg || tileBg(name), "--fg": "#fff", "--s": m?.s }, "aria-hidden": "true" });
  if (m) el.innerHTML = m.svg;
  else el.append(h("b", null, name[0]));
  return el;
}

const isStudy = role => /^(S1|S2|S3|D3|D4)\b/.test(role);
export const EXP = D.experience.map(([period, role, place, field, desc, photo], i) => {
  const now = /sekarang/i.test(period);
  const years = period.match(/\d{4}/g) || [];
  const study = isStudy(role);
  const n = norm(place);
  const project = PROJECTS.find(p => { const t = norm(p.title); return n && t && (n.includes(t) || t.includes(n)); }) || null;
  return { period, role, place, field, desc, photo: photo || "", i, now, study, label: study ? "Kuliah" : now ? "Kini" : years[years.length - 1] || period, project };
});
/* foto pengalaman: pengalaman/nama.webp (lebar asli, maks 1280) dan nama-kecil.webp (640) */
export const expPic = (name, small) => `pengalaman/${name}${small ? "-kecil" : ""}.webp`;

export const CREDS = D.credentials.map(([name, issuer, date, field, link, photo], i) => ({ name, issuer, date, field, link, photo, i }));
export const credColor = c => ({ design: "#2f7bf6", code: "#3a3a3c", both: "#8e8e93" }[c.field] || "#8e8e93");
/* ikon sertifikat: logo penerbit (monokrom, di atas kotak putih) kalau ada; kalau tidak, inisial di atas warna bidang */
export function credIcon(c) {
  const svg = issuerLogo(c.issuer);
  return svg ? h("span", { class: "ico mark", "aria-hidden": "true", html: svg })
    : h("span", { class: "ico", style: { background: credColor(c) }, "aria-hidden": "true" }, initials(c.issuer) || "S");
}
export const initials = s => s.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();

/* ---------- waktu ---------- */
const dayShort = new Intl.DateTimeFormat("id-ID", { weekday: "short", day: "numeric", month: "short" });
const dayLong = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long" });
export const two = n => String(n).padStart(2, "0");
export const hhmm = d => `${two(d.getHours())}:${two(d.getMinutes())}`;
export const dateShort = d => dayShort.format(d).replace(/\./g, "");
export const dateLong = d => dayLong.format(d);
/* jam di kota pemilik (WIB) */
export function cityTime(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(now);
  const g = t => +parts.find(p => p.type === t).value;
  return { h: g("hour") % 24, m: g("minute"), s: g("second") };
}

/* ---------- pesan lewat email (aplikasi email atau Gmail di browser) ----------
   Nomor WhatsApp sengaja tidak dipakai: data.js terbuka untuk pengunjung (permintaan pemilik di v1, 28 Des 2026). */
export const mailLink = (subject, body) => `mailto:${D.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const gmailLink = (subject, body) => `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(D.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
/* [nama, link, akun] dari data.js */
export const SOCIALS = (D.socials || []).filter(s => s && s[1]);

/* ---------- event kecil antar modul ---------- */
const bus = new EventTarget();
export const emit = (type, detail) => bus.dispatchEvent(new CustomEvent(type, { detail }));
export const on = (type, fn) => bus.addEventListener(type, e => fn(e.detail));
