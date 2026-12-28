/* Semua gambar vektor buatan sendiri: ikon UI, ikon aplikasi dock, ikon hero, stiker, cuaca, wallpaper. */

const G = {
  person: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.9-3.8 3.8-5.8 7.2-5.8s6.3 2 7.2 5.8"/>',
  folder: '<path d="M3.5 7.5a2 2 0 0 1 2-2h3.8l2 2h7.2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  chat: '<path d="M20 11.5c0 4-3.6 7-8 7-1.2 0-2.3-.2-3.3-.6L4 19l1.2-3.6C4.4 14.3 4 12.9 4 11.5c0-4 3.6-7 8-7s8 3 8 7z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.6v1.8M12 19.6v1.8M2.6 12h1.8M19.6 12h1.8M5.4 5.4l1.3 1.3M17.3 17.3l1.3 1.3M5.4 18.6l1.3-1.3M17.3 6.7l1.3-1.3"/>',
  moon: '<path d="M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
  pen: '<path d="M12 3.5l6 6.6-3.2 8.4H9.2L6 10.1z"/><path d="M12 3.5v7.3"/><circle cx="12" cy="12.4" r="1.5"/><path d="M8.6 21h6.8"/>',
  code: '<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.6 5l-3.2 14"/>',
  tag: '<path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.4 6.4a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.4"/>',
  left: '<path d="M14.5 6l-6 6 6 6"/>',
  right: '<path d="M9.5 6l6 6-6 6"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  ext: '<path d="M14 4.5h5.5V10M19.5 4.5L11 13M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  up: '<path d="M12 19V6M6.5 11.5L12 6l5.5 5.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  insta: '<rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.7"/><circle cx="16.9" cy="7.1" r=".9" fill="currentColor" stroke="none"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.6"/><path d="M4.2 7.4L12 13l7.8-5.6"/>',
  phone: '<path d="M6.6 3.8h2.6l1.4 4-1.9 1.3a11.4 11.4 0 0 0 6.2 6.2l1.3-1.9 4 1.4v2.6a1.6 1.6 0 0 1-1.7 1.6C10.6 18.6 5.4 13.4 5 5.5a1.6 1.6 0 0 1 1.6-1.7z"/>',
  doc: '<path d="M7 3.5h7l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z"/><path d="M13.8 3.6V8h4.6M8.6 12.5h6.8M8.6 16h4.6"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  print: '<path d="M7 9V4h10v5M7 17.5H5.2a1.7 1.7 0 0 1-1.7-1.7v-5.1A1.7 1.7 0 0 1 5.2 9h13.6a1.7 1.7 0 0 1 1.7 1.7v5.1a1.7 1.7 0 0 1-1.7 1.7H17"/><rect x="7" y="14" width="10" height="6.5" rx="1"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>',
  spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1-5.1-1.9 5.1-1.9z"/>',
  layers: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5M3.5 16.2L12 20.7l8.5-4.5"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="9.8" r="1.8"/><path d="M4 17.5l5-5 4 4 2.5-2.5 4.5 4.5"/>',
  brief: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.4"/><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.6 12.6h16.8"/>',
  award: '<circle cx="12" cy="9.5" r="5.5"/><path d="M8.7 14l-1.7 6.5 5-2.6 5 2.6-1.7-6.5"/>',
  note: '<path d="M5.5 4.5h13a1 1 0 0 1 1 1V15l-4.5 4.5H5.5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1z"/><path d="M19.4 15h-3.9a.6.6 0 0 0-.6.6v3.9M8 9h8M8 12.5h5"/>',
  term: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.6"/><path d="M7.5 10l2.6 2.2L7.5 14.5M12.5 15h4"/>',
  user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  /* tanda akun (digambar sendiri, garis): LinkedIn, GitHub, Behance */
  linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.6"/><path d="M8.2 10.6v5.9M8.2 7.7v.1M11.8 16.5v-5.9M11.8 13.2c0-1.7 1.1-2.7 2.5-2.7s2.4 1 2.4 2.7v3.3"/>',
  github: '<path d="M7.2 4.6l2.3 2.3a8.6 8.6 0 0 1 5 0l2.3-2.3.7 3.6a6.2 6.2 0 0 1 1.3 3.9c0 3.4-2.6 5.4-6 5.4h-1.6c-3.4 0-6-2-6-5.4a6.2 6.2 0 0 1 1.3-3.9z"/><path d="M10.2 17.5V21M13.8 17.5V21M10.2 19.4c-2.4.5-3.4-.5-4.4-1.9"/>',
  behance: '<path d="M3.5 7h4.6a2.3 2.3 0 0 1 0 4.6H3.5zM3.5 11.6h5.1a2.4 2.4 0 0 1 0 4.8H3.5zM3.5 7v9.4M14 13.4h6.4c0-2.3-1.4-3.9-3.2-3.9s-3.2 1.7-3.2 3.8 1.4 3.7 3.3 3.7c1.3 0 2.3-.6 2.8-1.6M15 7.6h4.4"/>'
};
export const ic = (name, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${G[name] || ""}</svg>`;

/* ---------- bentuk logo merek yang tidak ada di logos.js ----------
   Dipakai logo() di core.js dan ikon di judul hero. Sejak revisi 3 semua logo putih di atas kotak biru (alat desain)
   atau hitam (alat kode); warnanya diatur brandMark() di core.js, bg di sini diabaikan.
   Instagram: path Simple Icons 16.41.0 (CC0). Figma memakai path dari logos.js. Canva tidak ada di Simple Icons,
   jadi tanda "C"-nya digambar ulang. Logo tetap milik pemiliknya. */
const IG = "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077";
export const MARK = {
  Instagram: { bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)", s: "60%",
    svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="${IG}"/></svg>` },
  Canva: { bg: "linear-gradient(135deg, #00c4cc 6%, #5a46f4 64%, #7d2ae8)", s: "66%",
    svg: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M44.6 22.4c-2.7-3.6-6.6-5.4-11-5.4-8.9 0-15.6 7-15.6 15.6 0 8.1 5.9 14.4 14 14.4 5.1 0 9.2-2.3 12.2-6.2" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" transform="skewX(-9) translate(5 0)"/></svg>' }
};

/* ---------- logo penerbit sertifikat (revisi 3, digambar ulang monokrom: biru, abu, hitam, putih) ----------
   Dipakai credIcon() di core.js, di atas kotak putih. Logo tetap milik pemiliknya. */
const ISSUER = [
  [/microsoft/i, '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7.5" height="7.5" fill="#1d1d1f"/><rect x="12.5" y="4" width="7.5" height="7.5" fill="#8e8e93"/><rect x="4" y="12.5" width="7.5" height="7.5" fill="#2f7bf6"/><rect x="12.5" y="12.5" width="7.5" height="7.5" fill="#a9c9ff"/></svg>'],
  [/specialskill/i, '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"><path d="M16.6 6.5h-6.2a3 3 0 0 0-1.2 5.8l3.4 1.5" stroke="#2f7bf6"/><path d="M11.4 10.2l3.4 1.5a3 3 0 0 1-1.2 5.8H7.4" stroke="#3a3a3c"/></svg>'],
  [/language development center|\bldc\b/i, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l8 4.5v8.9l-6.3 3.7-1.2 2.7-1-2.3L4 15.8V6.9z" fill="none" stroke="#2f7bf6" stroke-width="1.5" stroke-linejoin="round"/><text x="12" y="14.2" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.4" font-weight="800" letter-spacing="-.3" fill="#1d1d1f">ldc</text></svg>']
];
export const issuerLogo = name => (ISSUER.find(([re]) => re.test(name)) || [])[1] || null;

/* ---------- ikon aplikasi di dock (64x64) ---------- */
const tile = (id, a, b, inner) => `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="g-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="15" fill="url(#g-${id})"/><rect x="2" y="2" width="60" height="60" rx="15" fill="none" stroke="rgba(0,0,0,.1)"/><path d="M17 2h30a15 15 0 0 1 15 15v6H2v-6A15 15 0 0 1 17 2z" fill="rgba(255,255,255,.14)"/>${inner}</svg>`;
export const APP_ICON = {
  work: `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="g-fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5eaef6"/><stop offset="1" stop-color="#3b8de4"/></linearGradient><linearGradient id="g-ff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3d8ff"/><stop offset="1" stop-color="#62b4f7"/></linearGradient></defs><path d="M6 16a5 5 0 0 1 5-5h13l5 5h24a5 5 0 0 1 5 5v29a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="url(#g-fb)"/><rect x="11" y="19" width="42" height="14" rx="2" fill="#fff"/><path d="M6 27a5 5 0 0 1 5-5h42a5 5 0 0 1 5 5v23a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="url(#g-ff)"/><path d="M11 22h42a5 5 0 0 1 5 5v1H6v-1a5 5 0 0 1 5-5z" fill="rgba(255,255,255,.35)"/></svg>`,
  chat: tile("chat", "#4a90f9", "#1f68de", '<path d="M32 16c-10.5 0-19 6.9-19 15.4 0 4.9 2.8 9.2 7.2 12l-1.6 6.3 7.3-3.8c1.9.5 4 .8 6.1.8 10.5 0 19-6.9 19-15.3S42.5 16 32 16z" fill="#fff"/>'),
  experience: tile("exp", "#ffffff", "#e6e6eb", '<rect x="14" y="24" width="36" height="25" rx="5" fill="#1d1d1f"/><path d="M25 24v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none" stroke="#1d1d1f" stroke-width="4"/><rect x="14" y="33" width="36" height="3" fill="#fff" opacity=".22"/><rect x="29" y="31" width="6" height="7" rx="2" fill="#2f7bf6"/>'),
  credentials: tile("cr", "#ffffff", "#e6e6eb", '<circle cx="32" cy="27" r="11" fill="#1d1d1f"/><circle cx="32" cy="27" r="6" fill="#2f7bf6"/><path d="M25 35l-4 15 6-3 4 5 3-15zM39 35l4 15-6-3-4 5-3-15z" fill="#1d1d1f"/>'),
  stack: tile("st", "#3a3a3c", "#0d0d0f", '<path d="M32 15l17 9-17 9-17-9z" fill="#fff"/><path d="M15 32l17 9 17-9M15 40l17 9 17-9" fill="none" stroke="#fff" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/>'),
  photos: tile("ph", "#ffffff", "#e6e6eb", '<rect x="13" y="17" width="38" height="31" rx="6" fill="#1d1d1f"/><circle cx="25" cy="28" r="4.5" fill="#fff"/><path d="M15 45l11-11 8 8 5-5 10 10v1H15z" fill="#2f7bf6"/>'),
  notes: tile("nt", "#d8d8de", "#b7b7bf", '<rect x="15" y="15" width="34" height="36" rx="4" fill="#fff"/><path d="M21 24h22" stroke="#2f7bf6" stroke-width="3" stroke-linecap="round"/><path d="M21 31h22M21 38h14" stroke="#8e8e93" stroke-width="3" stroke-linecap="round"/>'),
  terminal: tile("tm", "#2c2c2e", "#111113", '<path d="M18 24l9 8-9 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M31 41h14" stroke="#4a90f9" stroke-width="4" stroke-linecap="round"/>'),
  cv: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 4h26l12 12v42a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="#fff" stroke="rgba(0,0,0,.14)"/><path d="M40 4v9a3 3 0 0 0 3 3h9" fill="#e8e8ed" stroke="rgba(0,0,0,.14)"/><text x="31.5" y="47" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="#1d1d1f" letter-spacing="-.5">CV</text><rect x="18" y="20" width="16" height="3" rx="1.5" fill="#c7c7cc"/><rect x="18" y="27" width="24" height="3" rx="1.5" fill="#e0e0e5"/></svg>`
};

/* ---------- stiker garis dengan tepi putih ---------- */
function starPath(cx, cy, R, r, n = 5) {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / n, rad = i % 2 ? r : R;
    d += (i ? "L" : "M") + (cx + Math.cos(a) * rad).toFixed(1) + " " + (cy + Math.sin(a) * rad).toFixed(1);
  }
  return d + "Z";
}
const ART = {
  star: [{ d: starPath(32, 34, 25, 11), fill: "#2f7bf6" }, { d: "M53 8l2 5M58 14l-5 1M10 52l-3 4M6 47l5 1" }],
  pen: [{ d: "M32 6l15 18-8 24H25l-8-24z", fill: "#fff" }, { d: "M32 6v20" }, { d: "M32 33a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", fill: "#1d1d1f" }, { d: "M23 56h18" }],
  code: [{ d: "M9 12h46a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5z", fill: "#fff" }, { d: "M4 21h56" }, { d: "M24 29l-7 7 7 7M40 29l7 7-7 7M35 27l-6 18" }],
  chip: [{ d: "M20 17h24a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3V20a3 3 0 0 1 3-3z", fill: "#fff" }, { d: "M26 25h12v14H26z", fill: "#1d1d1f" }, { d: "M25 10v7M32 10v7M39 10v7M25 47v7M32 47v7M39 47v7M10 25h7M10 32h7M10 39h7M47 25h7M47 32h7M47 39h7" }],
  cup: [{ d: "M13 26h30v13a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z", fill: "#fff" }, { d: "M43 30h4a6 6 0 0 1 0 12h-4" }, { d: "M21 8c3 3-2 6 1 10M29 8c3 3-2 6 1 10M37 8c3 3-2 6 1 10" }, { d: "M9 56h38" }],
  cursor: [{ d: "M14 8l30 13-12 4-5 12z", fill: "#fff" }, { d: "M34 38l8 8M41 30l5-2M30 44l-1 5" }],
  heart: [{ d: "M32 54S9 40.5 9 24.6C9 16.6 15 11 22.2 11c4.4 0 7.8 2.3 9.8 5.8 2-3.5 5.4-5.8 9.8-5.8C49 11 55 16.6 55 24.6 55 40.5 32 54 32 54z", fill: "#2f7bf6" }, { d: "M20 22c1-2.6 3-4 5.6-4.2" }, { d: "M55 6l1.4 4.6M61 13l-4.6.8" }],
  phone: [{ d: "M21 4h22a6 6 0 0 1 6 6v44a6 6 0 0 1-6 6H21a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z", fill: "#fff" }, { d: "M21 14h22v22H21z", fill: "#cfe2ff" }, { d: "M27 30l5-6 4 4 3-3 4 5" }, { d: "M21 43h14M21 49h9" }, { d: "M28 9h8" }],
  layout: [{ d: "M8 9h48a5 5 0 0 1 5 5v36a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V14a5 5 0 0 1 5-5z", fill: "#fff" }, { d: "M3 19h58" }, { d: "M10 26h16v21H10z", fill: "#2f7bf6" }, { d: "M33 28h21M33 35h16M33 42h11" }, { d: "M9 14h.5M14 14h.5" }],
  bubble: [{ d: "M11 9h42a7 7 0 0 1 7 7v21a7 7 0 0 1-7 7H31L19 55V44h-8a7 7 0 0 1-7-7V16a7 7 0 0 1 7-7z", fill: "#fff" }, { d: "M32 36s-8.5-4.8-8.5-10.6a4.4 4.4 0 0 1 8.5-1.7 4.4 4.4 0 0 1 8.5 1.7C40.5 31.2 32 36 32 36z", fill: "#2f7bf6" }],
  sparkle: [{ d: "M28 4c2 14.6 8 20.6 22.4 22.6C36 28.6 30 34.6 28 49.2 26 34.6 20 28.6 5.6 26.6 20 24.6 26 18.6 28 4z", fill: "#cfe2ff" }, { d: "M50 40c.8 4.6 2.8 6.6 7.4 7.4-4.6.8-6.6 2.8-7.4 7.4-.8-4.6-2.8-6.6-7.4-7.4 4.6-.8 6.6-2.8 7.4-7.4z", fill: "#2f7bf6" }],
  squiggle: [{ d: "M4 38c5-11 10-11 13 0s8 11 13 0 8-11 13 0 8 11 13 0" }, { d: "M10 22l3-5M17 20l1-6M24 21l-1-5" }],
  arrow: [{ d: "M8 10c16-1 31 7 37 30" }, { d: "M35.6 34.4L45.4 42l4.2-11.6" }],
  smile: [{ d: "M32 6a26 26 0 1 1 0 52 26 26 0 0 1 0-52z", fill: "#e5e5ea" }, { d: "M23.5 25v4.5M40.5 25v4.5" }, { d: "M20.5 36.5c5.4 8 17.6 8 23 0" }]
};
export function sticker(name) {
  const parts = ART[name] || [];
  const cut = parts.map(p => `<path d="${p.d}" fill="#fff"/>`).join("");
  const ink = parts.map(p => `<path d="${p.d}"${p.fill ? ` fill="${p.fill}"` : ""}/>`).join("");
  return `<svg viewBox="-8 -8 80 80" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">${cut}</g><g fill="none" stroke="#1d1d1f" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${ink}</g></svg>`;
}
export function textSticker(text) {
  const w = Math.round(text.length * 21 + 26);
  return `<svg viewBox="0 0 ${w} 58" aria-hidden="true"><text x="${w / 2}" y="40" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="34" letter-spacing="-1" fill="#1d1d1f" stroke="#fff" stroke-width="12" stroke-linejoin="round" paint-order="stroke">${text}</text></svg>`;
}

/* ---------- cuaca (kode WMO dari Open-Meteo) ---------- */
const WX = {
  sun: '<circle cx="16" cy="16" r="6" fill="#ffd43b"/><g stroke="#ffd43b" stroke-width="2.4" stroke-linecap="round"><path d="M16 3v3M16 26v3M3 16h3M26 16h3M6.8 6.8l2.1 2.1M23.1 23.1l2.1 2.1M6.8 25.2l2.1-2.1M23.1 8.9l2.1-2.1"/></g>',
  partly: '<circle cx="12" cy="12" r="5.5" fill="#ffd43b"/><path d="M11 26h13a5 5 0 0 0 .4-10 7 7 0 0 0-13.2 1.6A4.3 4.3 0 0 0 11 26z" fill="#fff"/>',
  cloud: '<path d="M9 25h15a6 6 0 0 0 .5-12A8.5 8.5 0 0 0 8.4 15 5.2 5.2 0 0 0 9 25z" fill="#fff"/>',
  rain: '<path d="M9 20h15a6 6 0 0 0 .5-12A8.5 8.5 0 0 0 8.4 10 5.2 5.2 0 0 0 9 20z" fill="#fff"/><path d="M11 23l-1.5 4M17 23l-1.5 4M23 23l-1.5 4" stroke="#bfe0ff" stroke-width="2.4" stroke-linecap="round"/>',
  storm: '<path d="M9 19h15a6 6 0 0 0 .5-12A8.5 8.5 0 0 0 8.4 9 5.2 5.2 0 0 0 9 19z" fill="#fff"/><path d="M17 18l-4 6h4l-2 5" stroke="#ffd43b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  fog: '<path d="M6 12h20M4 17h24M7 22h18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>',
  moon: '<path d="M22.5 19.6A9 9 0 0 1 12.4 7.5a9 9 0 1 0 10.1 12.1z" fill="#fff4c2"/>',
  pmoon: '<path d="M17 13.4A6.4 6.4 0 0 1 10.6 5a6.4 6.4 0 1 0 6.4 8.4z" fill="#fff4c2"/><path d="M11 26h13a5 5 0 0 0 .4-10 7 7 0 0 0-13.2 1.6A4.3 4.3 0 0 0 11 26z" fill="#fff"/>'
};
/* kode WMO; day = false memakai bulan untuk langit cerah */
export const wxKind = (code, day = true) => code <= 1 ? (day ? "sun" : "moon") : code <= 2 ? (day ? "partly" : "pmoon") : code <= 3 ? "cloud" : code <= 48 ? "fog" : code <= 82 ? "rain" : "storm";
export const wxIcon = kind => `<svg viewBox="0 0 32 32" aria-hidden="true">${WX[kind] || WX.partly}</svg>`;
export const wxLabel = kind => ({ sun: "cerah", moon: "cerah", partly: "cerah berawan", pmoon: "cerah berawan", cloud: "berawan", rain: "hujan", storm: "badai petir", fog: "berkabut" }[kind]);

/* ---------- wallpaper: blueprint (kotak 40px, garis tebal tiap 200px, penggaris, garis sudut) ----------
   siang biru blueprint, malam biru tua. p = awalan id supaya dua salinan di satu halaman tidak bentrok. */
export function wallpaper(p = "w") {
  let ticks = "", nums = "";
  for (let x = 0; x <= 1600; x += 20) {
    const big = x % 200 === 0, mid = x % 100 === 0;
    ticks += `M${x} 0v${big ? 26 : mid ? 18 : 10}`;
    if (big && x) nums += `<text x="${x + 5}" y="38">${x / 40}</text>`;
  }
  for (let y = 0; y <= 1000; y += 20) {
    const big = y % 200 === 0, mid = y % 100 === 0;
    ticks += `M0 ${y}h${big ? 26 : mid ? 18 : 10}`;
    if (big && y) nums += `<text x="32" y="${y - 5}">${y / 40}</text>`;
  }
  const arc = (r) => `M${1600 - r} 1000a${r} ${r} 0 0 1 ${r} -${r}`;
  return `
  <svg class="wallsvg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <pattern id="${p}g1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 .5H.5V40" fill="none" stroke="#fff" stroke-opacity=".2"/></pattern>
      <pattern id="${p}g2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 .75H.75V200" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.5"/></pattern>
      <radialGradient id="${p}vg" cx=".5" cy=".42" r=".78"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
      <linearGradient id="${p}sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>
    <rect class="day" width="1600" height="1000" fill="#1c58a3"/>
    <rect class="night" width="1600" height="1000" fill="#0c2448"/>
    <g class="gr">
      <rect width="1600" height="1000" fill="url(#${p}g1)"/>
      <rect width="1600" height="1000" fill="url(#${p}g2)"/>
      <g fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.5">
        <path d="M0 1000L1000 0M400 1000L1400 0" stroke-dasharray="14 10"/>
        <path d="M0 600L1040 0" stroke-opacity=".18"/>
        <path d="${arc(260)}M${1600 - 400} 1000a400 400 0 0 1 400 -400"/>
      </g>
      <path d="${ticks}" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
      <g fill="#fff" fill-opacity=".6" font-family="Inter,sans-serif" font-size="15" font-weight="600">${nums}</g>
      <text x="1240" y="958" fill="#fff" fill-opacity=".5" font-family="Inter,sans-serif" font-size="22" font-weight="700">45°</text>
    </g>
    <rect width="1600" height="1000" fill="url(#${p}sh)"/>
    <rect width="1600" height="1000" fill="url(#${p}vg)"/>
  </svg>`;
}
