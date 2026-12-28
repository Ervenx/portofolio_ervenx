/* Bagian "tentang" (revisi 3): kartu profil. Kiri: bingkai biru dengan foto pemilik (latarnya sudah dibuang)
   yang kepalanya keluar dari tepi atas, dihiasi kotak piksel. Kanan: sapaan + nama, label bidang, dua paragraf yang terungkap per
   huruf saat digulir (kata {b:...} tebal dan distabilo). Bawah: pita blueprint "Temukan aku!" berisi tautan.
   Setelah terbaca, kartunya diselipkan ke folder Karya yang naik dari bawah. */
import { $, h, D, C, city, firstName, clamp, lerp, range, easeInOut, reduced, finePointer, cityTime, two, SOCIALS, mailLink } from "./core.js";
import { wxIcon, wxKind, ic } from "./icons.js";
import { scene } from "./scroll.js";
import { weather } from "./weather.js";

/* rentang progres (0..1) bagian ini */
/* r = isi kartu terungkap, v = kartu diselipkan ke folder, f = folder naik, ready = folder bisa diklik */
export const SP = { r0: .02, r1: .58, about: .6, v0: .62, v1: .88, f0: .65, f1: .79, ready: .9 };

/* kotak piksel di dua pojok bingkai: [kolom, baris, warna], satu sel = 8% sisi bingkai.
   Pojok kiri atas dihitung dari kiri/atas, pojok kanan bawah dari kanan/bawah (dicerminkan). */
const PX = [
  [-1, -2, "g"], [-2, -1, "b"], [-1, -1, "b"], [0, -1, "l"], [-1, 0, "l"], [0, 0, "w"], [1, 1, "l"]
];
/* kotak samar di latar kartu: [kiri %, atas %, sisi (% lebar kartu), keburaman] */
const SQ = [
  [60, 5, 7, .05], [67.5, 13, 3.6, .035], [83, 3, 9, .04], [92, 17, 4.4, .06], [76, 25, 2.8, .03],
  [52, 36, 3.2, .03], [95, 44, 6, .04], [44, 9, 2.6, .035], [2, 58, 5, .035], [10, 68, 2.8, .05], [27, 61, 3.4, .03]
];
const back = t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
const out3 = t => 1 - Math.pow(1 - t, 3);

let stage, about, card, wrap, btn, sc;
let units = [], marks = [], total = 0;
const R = {};             /* elemen yang digerakkan: pic, avatar, px[], l1, l2, ul, tags[], motto, now, links[], sq[] */
const geo = { fx: 0, fy: 0, frontTop: 0, pcx: 0, pcy: 0, sheetH: 0, sB: .2, pad: 26, W: 0, H: 0, fit: 1 };
let filing = false, ready = false, folderHidden = false;

export function initStory({ onOpen, blocked }) {
  stage = $("#stage"); about = $("#about"); card = $("#ab"); wrap = $("#folder-wrap"); btn = $("#folder");
  build();
  $(".folder-hint", wrap).textContent = finePointer ? "klik atau gulir untuk membuka" : "ketuk untuk membuka";
  wrap.inert = true;
  btn.addEventListener("click", () => onOpen("folder"));

  sc = scene($("#tentang"), p => render(p));
  remeasure();
  addEventListener("resize", () => requestAnimationFrame(remeasure));
  document.fonts?.ready.then(remeasure);

  /* terus menggulir di ujung bagian = buka folder */
  const atEnd = () => sc.p >= .995 && scrollY + innerHeight >= document.documentElement.scrollHeight - 6;
  let acc = 0, last = 0;
  addEventListener("wheel", e => {
    if (blocked() || e.deltaY <= 0 || !atEnd()) { acc = 0; return; }
    const now = performance.now();
    if (now - last > 420) acc = 0;
    last = now; acc += e.deltaY;
    if (acc > 150) { acc = 0; onOpen("wheel"); }
  }, { passive: true });
  let y0 = null;
  addEventListener("touchstart", e => { y0 = atEnd() && !blocked() ? e.touches[0].clientY : null; }, { passive: true });
  addEventListener("touchmove", e => { if (y0 != null && y0 - e.touches[0].clientY > 70) { y0 = null; onOpen("touch"); } }, { passive: true });
  return sc;
}

/* posisi gulir yang dipakai menubar */
export const storyTop = () => sc.top;
export const aboutY = () => sc.top + sc.len * SP.about;
export const endY = () => sc.top + sc.len;
export const storyP = () => Math.max(0, sc.p);
export const folderEl = () => btn;
/* saat desktop terbuka: folder asli disembunyikan dan bagian ini tidak bisa difokus */
export function deskMode(on) {
  folderHidden = on;
  wrap.style.visibility = on ? "hidden" : "";
  about.inert = on;
  wrap.inert = on || !ready;
  if (!on) render(storyP(), true);
}

/* ---------- susun kartu ---------- */
function build() {
  const A = C.about;
  /* latar: kotak samar */
  const bg = h("div", { class: "ab-bg", "aria-hidden": "true" });
  R.sq = SQ.map(([l, t, s, o], k) => {
    const el = h("i", { style: { left: `${l}%`, top: `${t}%`, "--s": s, "--o": o } });
    bg.append(el);
    return { el, depth: .5 + (k % 3) * .4 };
  });

  /* bingkai + foto + kotak piksel. foto/profil.webp: foto LinkedIn pemilik tanpa bingkai #OPENTOWORK, latar dibuang, dipertajam */
  R.avatar = h("img", { class: "ab-av", src: "foto/profil.webp", alt: `Foto ${D.name}`, width: 560, height: 680, decoding: "async" });
  R.px = [];
  const pxEls = [];
  for (const corner of ["tl", "br"]) {
    PX.forEach(([x, y, c], k) => {
      const el = h("i", { class: `px ${corner} c-${c}`, style: { "--x": x, "--y": y } });
      pxEls.push(el);
      R.px.push({ el, k: corner === "tl" ? k : k + .5 });
    });
  }
  R.pic = h("figure", { class: "ab-pic" },
    h("span", { class: "ab-frame" }), h("span", { class: "ab-cut" }, R.avatar), ...pxEls);

  /* sapaan: nama lengkap dari data.js, nama depan diberi warna dan coretan */
  const rest = D.name.trim().slice(0, -firstName.length).trim();
  R.l1 = h("span", { class: "l1" }, A.hi);
  R.ul = h("span", { class: "ul", html: '<svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 8.2C22 3.6 40 10.4 62 6.4S100 3.4 117 6.8" pathLength="1"/></svg>' });
  R.l2 = h("span", { class: "l2" }, rest ? `${rest} ` : "", h("em", null, firstName, R.ul), "!");
  const hi = h("h2", { class: "ab-hi", id: "ab-hi" }, R.l1, " ", R.l2);

  R.tags = [];
  const tags = h("ul", { class: "ab-tags", "aria-label": "Bidang" }, ...A.tags.map(([t, f]) => {
    const el = h("li", { class: `t-${f}` }, t);
    R.tags.push(el);
    return el;
  }));

  const ps = h("div", { class: "ab-ps" }, ...A.p.map(para));
  const main = h("div", { class: "ab-main" }, R.pic, h("div", { class: "ab-text" }, hi, tags, ps));

  /* pita bawah */
  R.motto = h("p", { class: "ab-motto" }, D.intro);
  R.now = h("p", { class: "ab-now" });
  nowLine();
  R.links = [];
  const items = [
    { name: "Email", href: mailLink("Halo dari portofolio", ""), text: D.email, icon: "mail", cls: "wide", self: true },
    ...SOCIALS.map(([n, u, acc]) => ({ name: n, href: u, text: acc || u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), icon: { Instagram: "insta", LinkedIn: "linkedin", GitHub: "github", Behance: "behance" }[n] || "link" }))
  ];
  const list = h("ul", null, ...items.map(it => {
    const a = h("a", { class: "ab-l", href: it.href, title: `${it.name}: ${it.text}`, ...(it.self ? {} : { target: "_blank", rel: "noopener" }) },
      h("span", { class: "sq", html: ic(it.icon) }),
      h("span", { class: "tx" }, h("small", null, it.name), h("b", null, it.text)));
    const li = h("li", { class: it.cls || "" }, a);
    R.links.push(li);
    return li;
  }));
  const find = h("footer", { class: "ab-find" },
    h("div", { class: "ab-side" }, R.motto, R.now),
    h("div", { class: "ab-links" }, R.h3 = h("h3", null, A.find), list));

  card.append(bg, main, find);
}

/* satu paragraf: salinan polos untuk pembaca layar + huruf-huruf yang terungkap */
function para(src) {
  const text = src.replace(/%kota%/g, city);
  const plain = text.replace(/\{b:([^}]*)\}/g, "$1");
  const vis = h("span", { "aria-hidden": "true" });
  let pos = total;
  /* kata = span.w berisi span.ch per huruf; frasa {b:...} dibungkus satu span.mk supaya stabilonya menyambung */
  const addWord = (box, word) => {
    const w = h("span", { class: "w" });
    for (const c of word) {
      const el = h("span", { class: "ch" }, c);
      w.append(el);
      units.push({ el, pos: pos++, r: -1 });
    }
    box.append(w);
  };
  for (const part of text.split(/(\{b:[^}]*\})/).filter(Boolean)) {
    const m = part.match(/^\{b:([^}]*)\}$/);
    const box = m ? h("span", { class: "mk" }) : vis, p0 = pos;
    for (const tok of (m ? m[1] : part).split(/(\s+)/)) {
      if (!tok) continue;
      if (/^\s+$/.test(tok)) box.append(" "); else addWord(box, tok);
    }
    if (m) { vis.append(box); marks.push({ el: box, pos: p0, len: pos - p0, m: -1 }); }
  }
  total = pos + 6;  /* jeda kecil sebelum paragraf berikutnya */
  return h("p", { class: "ab-p" }, h("span", { class: "vh" }, plain), vis);
}

/* "Jakarta · 14:05 WIB", lalu cuaca sekarang kalau datanya datang */
let wx = null;
function nowLine() {
  const draw = () => {
    const t = cityTime();
    R.now.innerHTML = `${ic("pin")}<span>${city} · ${two(t.h)}:${two(t.m)} WIB</span>`
      + (wx ? `<span class="wx-n">${wxIcon(wxKind(wx.code, wx.day))}${wx.t}°</span>` : "");
  };
  draw();
  setInterval(draw, 20000);
  weather.then(data => { if (data) { wx = data.now; draw(); } });
}

/* ---------- ukur posisi diam (transform tidak memengaruhi offsetLeft/Top) ---------- */
function remeasure() {
  if (!sc) return;
  const W = stage.clientWidth, H = stage.clientHeight;
  geo.W = W; geo.H = H;
  /* kartu yang lebih tinggi dari ruang yang ada diperkecil supaya tetap utuh */
  const cs = getComputedStyle(about);
  const avail = about.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  geo.fit = Math.min(1, avail / Math.max(1, card.offsetHeight));
  geo.pcx = card.offsetLeft + card.offsetWidth / 2;
  geo.pcy = card.offsetTop + card.offsetHeight / 2;
  geo.sheetH = card.offsetHeight;
  /* folder dalam posisi diam (folder-wrap memakai translate(-50%, -46%)) */
  const fw = btn.offsetWidth, fh = btn.offsetHeight;
  const wl = wrap.offsetLeft - wrap.offsetWidth * .5, wt = wrap.offsetTop - wrap.offsetHeight * .46;
  geo.fx = wl + btn.offsetLeft + fw / 2;
  geo.fy = wt + btn.offsetTop + fh / 2;
  geo.frontTop = wt + btn.offsetTop + fh * .24;
  geo.sB = fw * .74 / card.offsetWidth;
  render(storyP(), true);
}

/* tulis gaya hanya kalau berubah */
function put(el, op, tf) {
  const o = op.toFixed(3);
  if (el._o !== o) { el._o = o; el.style.opacity = o; }
  if (tf !== undefined && el._t !== tf) { el._t = tf; el.style.transform = tf; }
}
/* muncul dari bawah (t = 0..1); versi diam: hanya memudar */
const rise = (el, t, dy, s0 = 1) => {
  if (reduced) return put(el, t);
  const e = out3(t);
  put(el, range(t, 0, .6), `translateY(${((1 - e) * dy).toFixed(1)}px)${s0 !== 1 ? ` scale(${lerp(s0, 1, e).toFixed(3)})` : ""}`);
};
const popIn = (el, t, r0 = 0) => {
  if (reduced) return put(el, t);
  const e = back(t);
  put(el, range(t, 0, .3), `scale(${Math.max(0, e).toFixed(3)})${r0 ? ` rotate(${((1 - t) * r0).toFixed(1)}deg)` : ""}`);
};

/* ---------- gambar satu frame dari progres p ---------- */
function render(p, force) {
  if (p < 0 || !units.length) return;
  const pr = range(p, SP.r0, SP.r1);
  const pv = range(p, SP.v0, SP.v1);

  /* foto naik dari dalam bingkai, kotak piksel bermunculan */
  const ta = range(pr, 0, .14);
  if (reduced) put(R.avatar, ta);
  else { const e = out3(ta); put(R.avatar, range(ta, 0, .25), `translateY(${((1 - e) * 40).toFixed(1)}%)`); }
  for (const { el, k } of R.px) popIn(el, range(pr, .06 + k * .016, .16 + k * .016));

  /* sapaan, coretan di bawah nama depan, label */
  rise(R.l1, range(pr, .03, .13), 22);
  rise(R.l2, range(pr, .07, .19), 30);
  R.ul.style.setProperty("--u", range(pr, .16, .26).toFixed(3));
  R.tags.forEach((el, k) => popIn(el, range(pr, .17 + k * .035, .27 + k * .035), k % 2 ? 6 : -6));

  /* paragraf per huruf */
  const Wd = 10, head = range(pr, .22, .78) * (total + Wd);
  for (const u of units) {
    const q = Math.round(clamp((head - u.pos) / Wd) * 40) / 40;
    if (q !== u.r || force) { u.r = q; u.el.style.setProperty("--r", q); }
  }
  for (const k of marks) {
    const m = Math.round(clamp((head - k.pos - 2) / (k.len + 4)) * 40) / 40;
    if (m !== k.m || force) { k.m = m; k.el.style.setProperty("--m", m); }
  }

  /* pita bawah */
  rise(R.h3, range(pr, .66, .78), 14);
  rise(R.motto, range(pr, .7, .82), 16);
  rise(R.now, range(pr, .74, .86), 12);
  R.links.forEach((el, k) => rise(el, range(pr, .76 + k * .035, .86 + k * .035), 18, .9));

  /* kotak latar bergeser pelan (parallax) */
  if (!reduced) for (const s of R.sq) put(s.el, 1, `translateY(${((.5 - pr) * s.depth * 46).toFixed(1)}px)`);

  if (reduced) {
    /* versi diam: kartu memudar, folder muncul, tanpa gerak */
    card.style.opacity = (1 - range(pv, 0, .45)).toFixed(3);
    const tf = geo.fit < 1 ? `scale(${geo.fit.toFixed(4)})` : "";
    if (card._t !== tf) { card._t = tf; card.style.transform = tf; }
  } else fileAway(pv, force);
  folderFrame(p);
}

/* kartu jadi selembar kertas (mengecil, miring), terbang ke atas folder, lalu turun masuk ke dalamnya.
   Kartu digambar di atas folder, jadi bagian yang sudah masuk dipotong di tepi atas sisi depan folder. */
function fileAway(pv, force) {
  const g = geo;
  if (pv <= 0) {
    if (filing || force) {
      filing = false;
      card.classList.remove("filing");
      card._t = g.fit < 1 ? `scale(${g.fit.toFixed(4)})` : "";
      Object.assign(card.style, { transform: card._t, clipPath: "" });
      card.style.setProperty("--sh", 0);
    }
    return;
  }
  filing = true;
  card.classList.add("filing");
  const a = easeInOut(range(pv, 0, .34)), b = easeInOut(range(pv, .3, .74)), c = easeInOut(range(pv, .72, 1));
  const sc1 = lerp(g.fit, g.fit * .5, a), s = lerp(sc1, g.sB, b);
  const hS = g.sheetH * s;
  const yAbove = g.frontTop - hS * .28 - g.pcy;
  const x = (g.fx - g.pcx) * b;
  /* naik dulu supaya folder yang datang dari bawah terlihat, lalu turun ke atas folder dan masuk */
  const y = lerp(-g.H * .17 * a, yAbove, b) + c * hS * 1.08;
  const rot = -4 * a * (1 - b) + 5 * b * (1 - b);
  card.style.setProperty("--sh", a.toFixed(3));
  card._t = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${s.toFixed(4)})`;
  card.style.transform = card._t;
  if (b > .85) {
    /* garis potong dalam koordinat kartu (titik asal transform di tengah) */
    const h0 = card.offsetHeight, top = g.pcy + y - h0 * s / 2;
    const cut = h0 - (g.frontTop - top) / s;
    card.style.clipPath = `inset(-${g.pad * 2}px -${g.pad * 2}px ${Math.max(-g.pad * 2, cut).toFixed(1)}px -${g.pad * 2}px)`;
  } else card.style.clipPath = "";
}

function folderFrame(p) {
  const f = range(p, SP.f0, SP.f1);
  if (!folderHidden) {
    const e = reduced ? 1 : back(f);
    /* versi diam: folder baru muncul setelah kartunya hilang, jadi tidak bertumpuk */
    wrap.style.opacity = (reduced ? range(range(p, SP.v0, SP.v1), .5, .9) : range(f, 0, .35)).toFixed(3);
    wrap.style.transform = `translate(-50%, calc(-46% + ${((1 - e) * geo.H * .42).toFixed(1)}px)) rotate(${((1 - f) * -7).toFixed(2)}deg) scale(${(.82 + .18 * e).toFixed(3)})`;
  }
  const r = p >= SP.ready;
  if (r !== ready) {
    ready = r;
    wrap.classList.toggle("ready", r);
    if (!folderHidden) wrap.inert = !r;
  }
}
