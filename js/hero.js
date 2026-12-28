/* Hero: judul besar dengan ikon aplikasi, kata kerja yang berganti (kotak seleksi ala alat desain,
   lalu kode yang diketik), tombol berlingkar coretan, dan pil "sapa", di atas kanvas kertas berkotak:
   stiker doodle, polaroid proyek, dan sticky note yang bisa diseret. Polaroid yang diketuk membuka proyeknya. */
import { $, $$, h, C, D, city, firstName, clamp, wait, reduced, narrow, enter, play, brandMark, polaroid, projectById, SOFT, SPRING, EASE_IO } from "./core.js";
import { ic, sticker, textSticker } from "./icons.js";

const ST = C.hero.states;
let hero, title, verb, icA, icB, nB, nA, sel, say;
let at = 0, timer = 0, running = false, visible = true, hover = false;

/* isi kanvas. Jenis: art = stiker doodle, text = stiker tulisan, pol = polaroid proyek (urutan di C.hero.pols),
   note = sticky note, ann = catatan tangan berpanah (tidak bisa diseret).
   Layar lebar: l/t = kiri/atas dalam % hero, atau a = jangkar (lihat m). w = lebar px, d = jeda gerak melayang, r = putaran.
   Layar sempit: m = { at, x, y, dx, dy, ay }: titik tengah = kotak elemen "at" (title, cta, sub, say, face;
   row = tombol ditambah teks sub kalau masih sebaris) pada pecahan x/y-nya, digeser dx/dy px; ay = elemen lain
   untuk sumbu y. Jadi isi kanvas selalu menempel di dekat tulisan. Tanpa m = disembunyikan di layar sempit. */
const STK = [
  { art: "star", l: 5.2, t: 13, w: 80, d: 0, m: { at: "title", x: .9, y: 0, dy: -34 } },
  { art: "phone", l: 3.4, t: 37, w: 66, d: -3 },
  { art: "pen", l: 4.2, t: 62, w: 68, d: -2.2 },
  { art: "heart", l: 6.5, t: 83, w: 66, d: -4.1, m: { at: "row", x: 1, y: .5, dx: 58, dy: -6 } },
  { text: C.hero.tags[0], l: 50, t: 8.5, w: 146, d: -1.6, m: { at: "say", x: 1, y: .5, dx: 76, dy: -2 } },
  { ann: C.hero.me, a: { at: "face", x: 1.32, y: -.5 }, w: 118, r: -3 },
  { art: "bubble", l: 20, t: 8.5, w: 70, d: -2.6, m: { at: "title", x: .03, y: 0, dy: -36 } },
  { art: "layout", l: 76, t: 13, w: 104, d: -1.2, m: { at: "sub", x: .74, ay: "say", y: 1, dy: 118 } },
  { note: C.hero.note, l: 86.5, t: 34, w: 150, r: -5, d: -3.8, m: { at: "sub", x: .26, ay: "say", y: 1, dy: 138 } },
  { art: "cursor", l: 75, t: 56, w: 66, d: -2.4 },
  { art: "cup", l: 87, t: 69, w: 72, d: -4.4 },
  { text: C.hero.tags[1], l: 44, t: 87, w: 124, d: -2.8 },
  { art: "sparkle", l: 63, t: 81, w: 60, d: -4.6, m: { at: "title", x: .97, y: .62 } },
  { text: C.hero.tags[2], l: 68, t: 90, w: 146, d: -.6 },
  { art: "code", l: 27, t: 88, w: 70, d: -5.4 }
];
const POLS = C.hero.pols.map(projectById);
/* coretan lingkaran tangan di tombol "Lihat karya" (ujungnya bertumpuk seperti digambar sekali tarik) */
const OVAL = "M34 12C78 2 170 3 191 27c16 19-26 40-94 41C41 69 6 58 8 37 10 18 52 7 112 6c30 0 50 4 60 9";
const ARROW = '<svg viewBox="0 0 80 46" aria-hidden="true"><path d="M70 3C62 22 44 34 12 37"/><path d="M22 28l-10 9 12 6"/></svg>';

/* ikon aplikasi di judul memakai logo merek aslinya */
function setIcon(el, name) {
  const m = brandMark(name);
  el.innerHTML = m?.svg || "";
  el.style.setProperty("--ic", m?.bg || "");
  if (m?.s) el.style.setProperty("--s", m.s); else el.style.removeProperty("--s");
}
const appIcon = name => { const el = h("span", { class: "app-ic" }); setIcon(el, name); return el; };
const words = (t, cls) => t.split(/\s+/).filter(Boolean).flatMap((w, i, a) => [h("span", { class: cls ? `wd ${cls}` : "wd" }, w), i < a.length - 1 ? " " : null]);

export function initHero() {
  hero = $("#home");
  title = $("#hero-title");
  say = $("#say");
  const s0 = ST[0];
  verb = h("span", { class: "verb" }, h("span", { class: "vt" }, s0.verb));
  icA = appIcon(s0.a[0]);
  icB = appIcon(s0.b[0]);
  nA = h("span", { class: "noun" }, h("span", { class: "vt" }, s0.a[1]));
  nB = h("span", { class: "noun" }, h("span", { class: "vt" }, s0.b[1]));
  sel = h("span", { class: "sel", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("i"), h("b"));
  const face = h("span", { class: "app-ic face" }, h("img", { src: "foto/avatar.svg", alt: "", width: 120, height: 120 }));
  /* br.nb = titik pecah baris yang dipakai fitLines kalau barisnya tidak muat */
  const vis = h("span", { "aria-hidden": "true" },
    h("span", { class: "hl" }, ...words(C.hero.hello), " ", face, " ", h("span", { class: "wd" }, `${firstName}.`)),
    h("span", { class: "hl" }, ...words(C.hero.i, "mute"), " ", verb, " ", h("br", { class: "nb nb-a" }), icA, " ", nA),
    h("span", { class: "hl" }, ...words(C.hero.and, "mute"), " ", h("br", { class: "nb nb-b" }), icB, " ", nB));
  const sr = ST.map(s => `${s.verb} ${s.a[1]} ${C.hero.and} ${s.b[1].replace(/\.$/, "")}`).join(", juga ");
  title.replaceChildren(h("span", { class: "vh" }, `${C.hero.hello} ${D.name}. ${C.hero.i} ${sr}.`), vis);

  const cta = $("#cta");
  cta.innerHTML = `<span>${C.hero.cta}</span>${ic("arrow")}`;
  const wrap = h("span", { class: "cta-wrap" });
  cta.replaceWith(wrap);
  wrap.append(cta, h("span", { html: `<svg class="oval" viewBox="0 0 200 72" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="${OVAL}"/></svg>` }).firstChild);
  cta.addEventListener("pointerenter", () => { if (!reduced) drawOval(420); });
  const sub = $("#hero-sub");
  sub.replaceChildren(`${C.hero.role} dari ${city}.`, h("br"), `${D.intro}.`);
  $("span", say).textContent = C.hero.say;

  buildStickers();

  /* jeda saat hero tidak terlihat, tab disembunyikan, atau judul sedang ditunjuk */
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .15 }).observe(hero);
  title.addEventListener("pointerenter", () => { hover = true; });
  title.addEventListener("pointerleave", () => { hover = false; });
  fitLines();
  addEventListener("resize", () => requestAnimationFrame(() => { fitLines(); placeSay(); placeStickers(); }));
  document.fonts?.ready.then(() => { fitLines(); placeSay(); placeStickers(); });
}

/* ---------- masuk pertama kali ---------- */
export function heroIn() {
  document.documentElement.classList.remove("pre");
  fitLines();
  placeSay();
  placeStickers();
  if (reduced) { showSel(); return; }
  $$(".hl", title).forEach((l, i) => enter(l, [{ opacity: 0, filter: "blur(18px)", transform: "translateY(.22em)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], { duration: 1000, delay: 60 + i * 150, easing: SOFT }));
  $$(".app-ic", title).forEach((el, i) => enter(el, [{ opacity: 0, transform: "translateY(-.9em) scale(.35) rotate(-16deg)" }, { opacity: 1, offset: .35 }, { opacity: 1, transform: "none" }], { duration: 1000, delay: 380 + i * 170, easing: "cubic-bezier(.3,1.55,.5,1)" }));
  enter($(".hero-foot", hero), [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 820, delay: 760, easing: SOFT });
  enter(say, { opacity: [0, 1], scale: [".6", "1"] }, { duration: 720, delay: 1050, easing: SPRING });
  $$(".stk", hero).forEach((el, i) => enter(el, { opacity: [0, 1], scale: [".2", "1"], rotate: ["-24deg", "0deg"] }, { duration: 860, delay: 950 + i * 80, easing: "cubic-bezier(.3,1.5,.5,1)" }));
  enter($("#mb"), [{ opacity: 0, transform: "translateY(-14px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 220, easing: SOFT });
  drawOval(820, 1250);
  setTimeout(showSel, 1500);
  setTimeout(start, 2700);
}

function drawOval(duration, delay = 0) {
  const p = $(".oval path", hero);
  p.getAnimations().forEach(a => a.cancel());
  p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration, delay, easing: "cubic-bezier(.45,.05,.3,1)", fill: "backwards" });
}

/* ---------- pergantian kata kerja ---------- */
function start() {
  if (running || reduced || ST.length < 2) return;
  running = true;
  schedule(2600);
}
function schedule(ms) { clearTimeout(timer); timer = setTimeout(tick, ms); }
async function tick() {
  if (!visible || hover || document.hidden) return schedule(700);
  at = (at + 1) % ST.length;
  const s = ST[at];
  if (s.mode === "code") await codeVerb(s.verb); else await designVerb(s.verb);
  flip(icA, s.a[0]);
  blur(nA, s.a[1]);
  await wait(150);
  flip(icB, s.b[0]);
  const wB = blur(nB, s.b[1]);
  placeSay(wB);
  schedule(s.mode === "code" ? 3400 : 3800);
}

/* ganti isi kotak dengan efek kabur, lebar kotak ikut beranimasi */
function blurEl(box, nu) {
  const old = $(".vt:not(.out)", box);
  const w0 = box.getBoundingClientRect().width;
  if (old) { old.classList.add("out"); Object.assign(old.style, { position: "absolute", left: "0", top: "0" }); }
  box.insertBefore(nu, sel.parentNode === box ? sel : null);
  const w1 = box.getBoundingClientRect().width;
  if (reduced) { old?.remove(); return w1; }
  /* berurutan supaya bersih: lama kabur dulu, lalu lebar menyesuaikan, lalu yang baru muncul */
  if (Math.abs(w1 - w0) > .5) box.animate([{ width: `${w0}px` }, { width: `${w1}px` }], { duration: 560, delay: old ? 150 : 0, easing: SOFT, fill: "backwards" });
  if (old) old.animate([{ opacity: 1, filter: "blur(0px)", transform: "none" }, { opacity: 0, filter: "blur(10px)", transform: "translateY(-.12em) scale(.97)" }], { duration: 300, easing: EASE_IO, fill: "forwards" })
    .finished.then(() => old.remove(), () => old.remove());
  nu.animate([{ opacity: 0, filter: "blur(12px)", transform: "translateY(.18em) scale(.97)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], { duration: 620, delay: old ? 230 : 0, easing: SOFT, fill: "backwards" });
  return w1;
}
const blur = (box, text) => blurEl(box, h("span", { class: "vt" }, text));

function showSel() {
  if (ST[at].mode !== "design") return;
  if (!sel.isConnected) verb.append(sel);
  const r = verb.getBoundingClientRect();
  $("b", sel).textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
  if (reduced) return;
  enter(sel, [{ opacity: 0, transform: "scale(1.08)" }, { opacity: 1, transform: "none" }], { duration: 440, easing: SOFT });
  $$("i", sel).forEach((el, k) => enter(el, [{ transform: "scale(0)" }, { transform: "none" }], { duration: 380, delay: 110 + k * 50, easing: SPRING }));
  enter($("b", sel), [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: 320, delay: 280, easing: SOFT });
}
async function hideSel() {
  if (!sel.isConnected) return;
  await play(sel, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: 220, easing: EASE_IO });
  sel.remove();
  sel.style.opacity = ""; sel.style.transform = "";
}
async function designVerb(word) {
  blur(verb, word);
  await wait(560);
  showSel();
  await wait(260);
}
/* <kod|/> diketik huruf per huruf, lalu "dikompilasi" jadi kata biasa */
async function codeVerb(word) {
  await hideSel();
  const tx = h("span", { class: "tx" });
  blurEl(verb, codeMark(tx));
  await wait(600);
  for (const ch of word) { tx.textContent += ch; await wait(72 + Math.random() * 56); }
  await wait(650);
  blur(verb, word);
  await wait(420);
}
const codeMark = tx => h("span", { class: "vt code-w" }, h("span", { class: "br" }, "<"), tx, h("span", { class: "caret" }), h("span", { class: "br" }, "/>"));

/* Baris 2 ("Aku desain [ikon] sosial media") dan baris 3 ("dan [ikon] UI/UX.") dipecah di br.nb kalau
   salah satu susunan yang benar-benar tampil tidak muat, sejak awal, jadi judul dan semua yang di bawahnya
   tidak loncat saat kata berganti. Susunan baris 2: kata kerja baru (juga versi <kode/> yang sedang diketik)
   masih bersama kata benda lama, lalu kata kerja baru bersama kata bendanya sendiri. */
function widest(line, combos) {
  const probe = line.cloneNode(true);
  probe.classList.add("probe");
  $$(".nb", probe).forEach(b => b.remove());
  title.append(probe);
  let max = 0;
  for (const set of combos) { set(probe); max = Math.max(max, probe.getBoundingClientRect().width); }
  probe.remove();
  return max;
}
function fitLines() {
  const room = title.clientWidth - 2;
  const vt = t => h("span", { class: "vt" }, t);
  const lineA = ST.flatMap((s, i) => {
    const prev = ST[(i + ST.length - 1) % ST.length];
    const typed = s.mode === "code" ? [[() => codeMark(h("span", { class: "tx" }, s.verb)), prev]] : [];
    return [...typed, [() => vt(s.verb), prev], [() => vt(s.verb), s]];
  }).map(([v, s]) => p => { $(".verb", p).replaceChildren(v()); $(".noun", p).replaceChildren(vt(s.a[1])); });
  const lineB = ST.map(s => p => { $(".noun", p).replaceChildren(vt(s.b[1])); });
  title.classList.toggle("stack-a", widest(nA.parentNode, lineA) > room);
  title.classList.toggle("stack-b", widest(nB.parentNode, lineB) > room);
}

function flip(el, name) {
  const swap = () => setIcon(el, name);
  if (reduced) return swap();
  const a = el.animate([{ transform: "perspective(500px) rotateY(0deg)" }, { transform: "perspective(500px) rotateY(90deg) scale(.92)" }], { duration: 200, easing: "cubic-bezier(.55,0,.8,.4)", fill: "forwards" });
  a.finished.then(() => {
    swap();
    el.animate([{ transform: "perspective(500px) rotateY(-90deg) scale(.92)" }, { transform: "perspective(500px) rotateY(0deg)" }], { duration: 640, easing: "cubic-bezier(.3,1.5,.5,1)" });
    a.cancel();
  }, () => {});
}

/* pil "sapa" mengikuti ujung baris terakhir; turun ke bawah kalau tidak muat */
function placeSay(wB) {
  if (!say || narrow()) { say?.style.removeProperty("--sx"); say?.style.removeProperty("--sy"); return; }
  const hr = hero.getBoundingClientRect(), r = nB.getBoundingClientRect();
  let x = r.left + (wB ?? r.width) - hr.left + 26, y = r.top + r.height * .56 - hr.top;
  if (x + say.offsetWidth > hr.width - 18) { x = r.left - hr.left; y = r.bottom - hr.top + 28; }
  say.style.setProperty("--sx", `${Math.round(x)}px`);
  say.style.setProperty("--sy", `${Math.round(y)}px`);
}

/* ---------- stiker ---------- */
let zTop = 2;
function buildStickers() {
  const box = $("#stickers");
  STK.forEach((s, i) => {
    const p = s.pol != null ? POLS[s.pol] : null;
    if (s.pol != null && !p) return;
    const kind = p ? "pol" : s.note ? "memo" : s.ann ? "ann" : "art";
    const inner = p ? polaroid(p, p.field === "design" ? "80% 50%" : "50% 0%")
      : s.note ? h("div", { class: "memo" }, s.note)
      : s.ann ? h("div", { class: "ann", html: `${s.ann}${ARROW}` })
      : h("span", { html: s.text ? textSticker(s.text) : sticker(s.art) });
    const fl = h("span", { class: "fl", style: { "--d": `${s.d || 0}s`, rotate: `${s.r ?? ((i * 37) % 17) - 8}deg` } }, inner);
    if (s.ann) fl.classList.add("still");
    const el = h("div", { class: `stk stk-${kind}${s.m ? "" : " hide-s"}`, style: { "--w": `${s.w}px` } }, fl);
    el._s = s;
    box.append(el);
    if (s.ann) return;
    draggable(el);
    /* ketuk polaroid (tanpa diseret) = buka proyeknya */
    if (p) el.dataset.go = `project:${p.id}`;
  });
  placeStickers();
}
function placeStickers() {
  const n = narrow();
  const hr = hero.getBoundingClientRect();
  const cta = $("#cta").getBoundingClientRect(), sub = $("#hero-sub").getBoundingClientRect();
  const row = sub.top < cta.bottom ? { left: cta.left, top: cta.top, width: sub.right - cta.left, height: cta.height } : cta;
  const box = { title: title.getBoundingClientRect(), cta, sub, say: say.getBoundingClientRect(), row, face: $(".app-ic.face", title).getBoundingClientRect() };
  for (const el of $$(".stk", hero)) {
    const s = el._s;
    el.style.setProperty("--w", `${n ? Math.round(s.w * .74) : s.w}px`);
    const m = n ? s.m : s.a;
    if (!m) {
      el.style.setProperty("--l", `${s.l}%`);
      el.style.setProperty("--t", `${s.t}%`);
      continue;
    }
    const r = box[m.at], ry = box[m.ay || m.at];
    const cx = r.left - hr.left + r.width * m.x + (m.dx || 0), cy = ry.top - hr.top + ry.height * m.y + (m.dy || 0);
    el.style.setProperty("--l", `${Math.round(clamp(cx - el.offsetWidth / 2, 2, hr.width - el.offsetWidth - 2))}px`);
    el.style.setProperty("--t", `${Math.round(cy - el.offsetHeight / 2)}px`);
  }
}
/* seret dengan sedikit inersia dan miring mengikuti arah gerak */
function draggable(el) {
  let x = 0, y = 0, vx = 0, vy = 0, rot = 0, px = 0, py = 0, lt = 0, raf = 0, down = false, moved = 0;
  el.addEventListener("click", e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  const apply = () => { el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`; };
  const bounds = () => {
    const W = hero.clientWidth, H = hero.clientHeight;
    const L = el.offsetLeft, T = el.offsetTop, w = el.offsetWidth, hh = el.offsetHeight;
    return { minX: -L + 4, maxX: W - L - w - 4, minY: -T + 64, maxY: H - T - hh - 4 };
  };
  el.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    cancelAnimationFrame(raf);
    down = true;
    el.setPointerCapture(e.pointerId);
    el.classList.add("drag");
    el.style.zIndex = ++zTop;
    px = e.clientX; py = e.clientY; lt = performance.now(); vx = vy = 0; moved = 0;
  });
  el.addEventListener("pointermove", e => {
    if (!down) return;
    const now = performance.now(), dt = Math.max(8, now - lt);
    const dx = e.clientX - px, dy = e.clientY - py;
    moved += Math.abs(dx) + Math.abs(dy);
    const b = bounds();
    x = clamp(x + dx, b.minX, b.maxX); y = clamp(y + dy, b.minY, b.maxY);
    vx = vx * .5 + (dx / dt) * 8; vy = vy * .5 + (dy / dt) * 8;
    rot = clamp(rot * .7 + vx * .9, -16, 16);
    px = e.clientX; py = e.clientY; lt = now;
    apply();
  });
  const up = () => {
    if (!down) return;
    down = false;
    el.classList.remove("drag");
    if (reduced) { rot = 0; apply(); return; }
    const step = () => {
      const b = bounds();
      vx *= .9; vy *= .9; rot *= .86;
      x += vx; y += vy;
      if (x < b.minX || x > b.maxX) { x = clamp(x, b.minX, b.maxX); vx *= -.45; }
      if (y < b.minY || y > b.maxY) { y = clamp(y, b.minY, b.maxY); vy *= -.45; }
      apply();
      if (Math.abs(vx) + Math.abs(vy) > .15 || Math.abs(rot) > .1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
}
