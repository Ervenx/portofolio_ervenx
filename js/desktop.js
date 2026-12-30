/* Desktop: wallpaper, widget, dock, dan pengelola jendela
   (buka, fokus, geser, perbesar, kecilkan ala genie ke dock, tutup). */
import { $, $$, h, uz, clamp, lerp, wait, reduced, narrow, finePointer, enter, play, SOFT, SPRING, EASE_IO, emit, EXP, CREDS, TOOLS, PROJECTS, credIcon, cityTime, two, pic, logo } from "./core.js";
import { APP_ICON, wallpaper, wxIcon, wxKind, wxLabel } from "./icons.js";
import { lockScroll, unlockScroll } from "./scroll.js";
import { menubarDesk, markNav } from "./ui.js";
import { weather } from "./weather.js";
import { folderEl, deskMode } from "./story.js";

const DOCK = ["work", "chat", "experience", "credentials", "stack", "photos", "notes", "terminal", "|", "cv"];
const apps = new Map();
const wins = new Map();
let desk, wall, winsEl, dock, papers, dim;
/* layar lebar: dock berdiri di kiri (toolbar), selain itu di bawah. Sama dengan media query di CSS */
const vdock = () => matchMedia("(min-width: 961px)").matches;
let isOpen = false, busy = false, z = 10, cascade = 0;

export const registerApp = (id, def) => apps.set(id, { id, ...def });
export const deskOpen = () => isOpen;
export const deskBusy = () => busy;
export const getWin = id => wins.get(id);

export function initDesk() {
  desk = $("#desk"); wall = $("#wall"); winsEl = $("#wins"); dock = $("#dock"); papers = $("#papers");
  wall.innerHTML = wallpaper("dk");
  dim = h("div", { class: "dim", "aria-hidden": "true" });
  dim.addEventListener("click", () => { const m = maxWin(); if (m) closeWin(m); });
  buildDock();
  buildWidgets();

  /* gulir ke atas (atau tarik ke bawah) di wallpaper = kembali ke halaman */
  let acc = 0, last = 0, ty = null;
  desk.addEventListener("wheel", e => {
    if (!isOpen || busy || e.target.closest(".win, .dock") || e.deltaY >= 0) { acc = 0; return; }
    const now = performance.now();
    if (now - last > 420) acc = 0;
    last = now; acc -= e.deltaY;
    if (acc > 170) { acc = 0; closeDesk(); }
  }, { passive: true });
  desk.addEventListener("touchstart", e => { ty = e.target.closest(".win, .dock, .papers") ? null : e.touches[0].clientY; }, { passive: true });
  desk.addEventListener("touchmove", e => { if (ty != null && e.touches[0].clientY - ty > 90) { ty = null; closeDesk(); } }, { passive: true });

  addEventListener("keydown", onKey);
  addEventListener("resize", () => { if (isOpen) relayout(); });
}

function onKey(e) {
  if (!isOpen || busy || e.key !== "Escape") return;
  const t = topWin();
  if (t) {
    if (t.zoomClose) { t.zoomClose(); return; }
    if (t.hooks.onEsc?.(e)) return;
    e.preventDefault();
    closeWin(t);
  } else closeDesk();
}

/* ---------- buka dan tutup desktop ---------- */
export async function openDesk() {
  if (isOpen || busy) return;
  busy = true; isOpen = true;
  const fr = folderEl().getBoundingClientRect();
  lockScroll();
  deskMode(true);
  desk.classList.add("on");
  menubarDesk(true);
  markNav("work");
  emit("desk", true);

  if (reduced || fr.width < 2) {
    wall.style.opacity = 1;
    openApp("work", {}, { anim: "none" });
    busy = false;
    return;
  }
  showChrome(1180);

  /* salinan folder: belakang + kertas, gambar karya, lalu tutup depan (supaya gambar keluar dari dalam folder) */
  const fly = h("div", { class: "fly", "aria-hidden": "true" });
  const box = (...kids) => h("div", { class: "folder fx", style: { left: `${fr.left}px`, top: `${fr.top}px`, width: `${fr.width}px`, height: `${fr.height}px` } }, ...kids);
  const fBack = box(h("span", { class: "f-back" }), h("span", { class: "f-paper" }), h("span", { class: "f-paper p2" }));
  const flap = h("span", { class: "f-front" });
  const fFront = box(flap);
  const picks = PROJECTS.slice(0, 7);
  const imgs = picks.map(p => h("img", { src: pic(p.photos[0], true), alt: "", decoding: "async", dataset: { id: p.id } }));
  fly.append(fBack, ...imgs, fFront);
  desk.append(fly);

  flap.animate([{ transform: "none" }, { transform: "rotateX(-46deg)" }], { duration: 420, easing: SOFT, fill: "forwards" });
  const IW = 220, IH = IW * 9 / 16;
  const cx = fr.left + fr.width / 2, cy = fr.top + fr.height * .48;
  const R = Math.min(innerWidth, innerHeight) * (narrow() ? .34 : .37);
  const n = imgs.length;
  imgs.forEach((img, k) => {
    const a = (-174 + 168 * k / (n - 1)) * Math.PI / 180;
    const rr = R * (k % 2 ? 1.1 : .84);
    const s = narrow() ? .46 : .7 + (k % 3) * .07;
    const x = cx + Math.cos(a) * rr - IW * s / 2, y = cy + Math.sin(a) * rr * .8 - IH * s / 2 - fr.height * .12;
    const rot = (k - (n - 1) / 2) * 4.5 + (k % 2 ? 5 : -5);
    img.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${s.toFixed(3)})`;
    img.animate([
      { transform: `translate(${(cx - IW * .13).toFixed(1)}px,${(fr.top + fr.height * .32).toFixed(1)}px) rotate(0deg) scale(.26)`, opacity: 0 },
      { opacity: 1, offset: .2 },
      { transform: img.style.transform, opacity: 1 }
    ], { duration: 760, delay: 150 + k * 50, easing: "cubic-bezier(.25,1.18,.45,1)", fill: "backwards" });
  });
  play(wall, [{ opacity: 0, transform: "scale(1.08)" }, { opacity: 1, transform: "scale(1)" }], { duration: 1100, delay: 180, easing: SOFT });

  /* folder tumbuh menjadi jendela Karya */
  await wait(820);
  const w = openApp("work", { landing: true }, { anim: "none" });
  const r = w.el.getBoundingClientRect();
  const k = uz(w.el);
  const ins = [fr.top - r.top, r.right - fr.right, r.bottom - fr.bottom, fr.left - r.left].map(v => `${Math.max(0, v / k).toFixed(1)}px`).join(" ");
  const tint = h("div", { class: "win-tint", "aria-hidden": "true" });
  w.el.append(tint);
  enter(w.el, [{ clipPath: `inset(${ins} round 22px)` }, { clipPath: "inset(0px 0px 0px 0px round 16px)" }], { duration: 680, easing: SOFT });
  play(tint, [{ opacity: 1 }, { opacity: 0 }], { duration: 560, delay: 140, easing: "ease-out" }).then(() => tint.remove());
  const tf = `translate(${(r.left - fr.left).toFixed(1)}px,${(r.top - fr.top).toFixed(1)}px) scale(${(r.width / fr.width).toFixed(3)},${(r.height / fr.height).toFixed(3)})`;
  for (const el of [fBack, fFront]) play(el, [{ transform: "none", opacity: 1 }, { opacity: 1, offset: .25 }, { transform: tf, opacity: 0 }], { duration: 640, easing: SOFT });

  /* gambar terbang ke kartunya masing-masing */
  await wait(430);
  const sc = (w.hooks.scroller || w.body).getBoundingClientRect();
  await Promise.all(imgs.map((img, k) => {
    const th = w.hooks.thumb?.(img.dataset.id);
    const t = th && th.getBoundingClientRect();
    const from = img.style.transform;
    if (t && t.width && t.bottom > sc.top + 24 && t.top < sc.bottom - 24) {
      /* mendarat persis seperti thumbnail: sudut, bayangan, dan bagian yang terpotong area gulir */
      const s = t.width / IW;
      const cut = [Math.max(0, sc.top - t.top), Math.max(0, t.bottom - sc.bottom)].map(v => `${(v / s).toFixed(1)}px`);
      return play(img, [
        { transform: from, clipPath: "inset(-96px -96px -96px -96px)", borderRadius: "12px", boxShadow: "0 16px 40px 0 rgba(0,0,0,.25), 0 0 0 1px rgba(255,255,255,.5)" },
        { transform: `translate(${t.left.toFixed(1)}px,${t.top.toFixed(1)}px) rotate(0deg) scale(${s.toFixed(4)})`, clipPath: `inset(${cut[0]} 0px ${cut[1]} 0px)`, borderRadius: `${(14 * uz(th) / s).toFixed(2)}px`, boxShadow: "0 0 0 0 rgba(0,0,0,0), 0 0 0 1px rgba(255,255,255,0)" }
      ], { duration: 680, delay: k * 55, easing: SOFT })
        .then(() => { w.hooks.land?.(img.dataset.id); img.remove(); });
    }
    return play(img, [{ transform: from, opacity: 1 }, { transform: `${from} translateY(40px) scale(.7)`, opacity: 0 }], { duration: 420, delay: k * 40, easing: EASE_IO }).then(() => img.remove());
  }));
  w.hooks.land?.();
  fly.remove();
  busy = false;
}

export async function closeDesk() {
  if (!isOpen || busy) return;
  busy = true;
  const hadFocus = desk.contains(document.activeElement);
  const list = [...wins.values()];
  const chrome = $$(".wg", papers);
  if (!reduced) {
    const anims = list.filter(w => w.state === "open").map(w => play(w.el, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(14px) scale(.95)" }], { duration: 320, easing: EASE_IO }));
    chrome.forEach((el, i) => anims.push(play(el, { opacity: [1, 0], translate: ["0 0", "56px -10px"] }, { duration: 380, delay: i * 40, easing: EASE_IO })));
    anims.push(play(dock, { translate: ["0 0", vdock() ? "-170% 0" : "0 160%"] }, { duration: 440, easing: EASE_IO }));
    if (dim.isConnected) anims.push(play(dim, [{ opacity: 1 }, { opacity: 0 }], 300));
    await wait(200);
    anims.push(play(wall, [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.05)" }], { duration: 600, easing: EASE_IO }));
    await Promise.all(anims);
  }
  for (const w of list) w.el.remove();
  wins.clear();
  dim.remove(); dim.classList.remove("on"); dim.style.opacity = "";
  for (const el of [...chrome, dock, wall]) { el.style.opacity = ""; el.style.translate = ""; el.style.transform = ""; }
  desk.classList.remove("on");
  isOpen = false;
  refreshDock();
  menubarDesk(false);
  deskMode(false);
  if (!reduced) enter($("#folder-wrap"), { scale: [".55", "1"] }, { duration: 700, easing: SPRING });
  unlockScroll();
  emit("desk", false);
  busy = false;
  if (hadFocus) folderEl().focus({ preventScroll: true });
}

/* kertas dan dock masuk setelah jendela pertama terbentuk: kertas jatuh dan menempel satu per satu */
function showChrome(delay = 0) {
  $$(".wg", papers).forEach((el, i) => enter(el, [
    { opacity: 0, translate: "64px -34px", scale: "1.08" },
    { opacity: 1, offset: .35 },
    { opacity: 1, translate: "0 0", scale: "1" }
  ], { duration: 820, delay: delay + 40 + i * 110, easing: "cubic-bezier(.22,1.2,.4,1)" }));
  enter(dock, { translate: [vdock() ? "-170% 0" : "0 170%", "0 0"] }, { duration: 860, delay: delay + 160, easing: "cubic-bezier(.3,1.32,.5,1)" });
  $$(".dock-btn", dock).forEach((b, i) => enter(b, { scale: [".35", "1"], opacity: [0, 1] }, { duration: 640, delay: delay + 260 + i * 38, easing: SPRING }));
  setTimeout(measureDock, delay + 1300);
}

/* ---------- jendela ---------- */
const area = () => ({ w: winsEl.clientWidth, h: winsEl.clientHeight });
const full = () => { const A = area(); return { x: 0, y: 0, w: A.w, h: A.h }; };
function defaultRect(def, k = 0) {
  const A = area();
  if (narrow() || def.kind === "max") return full();
  if (def.kind === "work") {
    /* sisakan tempat untuk kertas di kanan (kalau tampil) */
    const R = papers.offsetWidth ? papers.offsetWidth + 20 : 0;
    return { x: 0, y: 0, w: A.w - R, h: A.h };
  }
  const [dw, dh] = def.size || [760, 540];
  const w = Math.min(dw, A.w), hh = Math.min(dh, A.h);
  const off = (k % 4) * 28;
  return { x: clamp(Math.round((A.w - w) / 2 - 42 + off), 0, Math.max(0, A.w - w)), y: clamp(Math.round((A.h - hh) / 2 - 28 + off), 0, Math.max(0, A.h - hh)), w, h: hh };
}
function clampRect(r) {
  const A = area();
  const w = Math.min(r.w, A.w), hh = Math.min(r.h, A.h);
  return { x: clamp(r.x, -w + 140, A.w - 140), y: clamp(r.y, 0, Math.max(0, A.h - 48)), w, h: hh };
}
function place(w) { const r = w.rect; Object.assign(w.el.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` }); }
function relayout() {
  for (const w of wins.values()) {
    if (narrow() || w.maxed || w.def.kind === "max") w.rect = full();
    else if (w.moved) w.rect = clampRect(w.rect);
    else w.rect = defaultRect(w.def, w.k);
    place(w);
  }
  measureDock();
}
const topWin = () => { let t = null; for (const w of wins.values()) if (w.state === "open" && !w.closing && (!t || w.z > t.z)) t = w; return t; };
const maxWin = () => [...wins.values()].find(w => w.def.kind === "max" && w.state === "open" && !w.closing);

function front(w) {
  if (!w || w.state !== "open") return;
  if (topWin() !== w || !w.el.classList.contains("front")) { w.z = ++z; w.el.style.zIndex = w.z; }
  for (const x of wins.values()) x.el.classList.toggle("front", x === w);
  syncDim();
  refreshDock();
  markNav(w.id === "chat" ? "chat" : "work");
  w.hooks.onFront?.();
}
function syncDim() {
  const m = maxWin();
  if (m) {
    if (!dim.isConnected) { winsEl.prepend(dim); requestAnimationFrame(() => dim.classList.add("on")); }
    dim.style.zIndex = m.z - 1;
  } else if (dim.isConnected && dim.classList.contains("on")) {
    dim.classList.remove("on");
    setTimeout(() => { if (!maxWin()) dim.remove(); }, 420);
  }
}

function makeWin(id, params) {
  const def = apps.get(id);
  const tid = `wt-${id}`;
  const el = h("section", { class: `win win-${id}`, role: "dialog", "aria-labelledby": tid, tabindex: "-1" });
  const bClose = h("button", { class: "lt lt-close", type: "button", "aria-label": "Tutup jendela" });
  const bMin = h("button", { class: "lt lt-min", type: "button", "aria-label": "Kecilkan ke dock" });
  const bMax = h("button", { class: "lt lt-max", type: "button", "aria-label": "Perbesar jendela", disabled: def.kind === "max" });
  const h2 = h("h2", { id: tid, class: def.barTitle === false ? "vh" : null }, def.title);
  const titleEl = h("div", { class: "win-title" }, h2);
  const tools = h("div", { class: "win-tools" });
  const bar = h("div", { class: `win-bar${def.line === false ? "" : " line"}` }, h("div", { class: "lights" }, bClose, bMin, bMax), titleEl, tools);
  const body = h("div", { class: "win-body" });
  el.append(bar, body);
  const w = {
    id, def, el, bar, body, titleEl, tools, h2, params, state: "open", maxed: false, moved: false, z: 0, k: def.kind === "win" ? cascade++ : 0, hooks: {},
    setTitle: t => { h2.textContent = t; },
    close: () => closeWin(w),
    front: () => front(w)
  };
  bClose.addEventListener("click", () => closeWin(w));
  bMin.addEventListener("click", () => minimize(w));
  bMax.addEventListener("click", () => toggleMax(w));
  el.addEventListener("pointerdown", () => { if (topWin() !== w) front(w); }, true);
  el.addEventListener("focusin", () => { if (topWin() !== w) front(w); });
  bar.addEventListener("dblclick", e => { if (!e.target.closest("button, input, a")) toggleMax(w); });
  drag(w);
  return w;
}

function drag(w) {
  w.bar.addEventListener("pointerdown", e => {
    if (e.button !== 0 || e.target.closest("button, input, a, label, .search") || narrow() || w.maxed || w.def.kind === "max") return;
    const r0 = { ...w.rect }, x0 = e.clientX, y0 = e.clientY, k = uz(w.el);
    let moved = false;
    w.bar.setPointerCapture(e.pointerId);
    const move = ev => {
      const dx = (ev.clientX - x0) / k, dy = (ev.clientY - y0) / k;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      moved = true; w.moved = true;
      w.rect = clampRect({ ...r0, x: r0.x + dx, y: r0.y + dy });
      place(w);
    };
    const up = () => { w.bar.removeEventListener("pointermove", move); w.bar.removeEventListener("pointerup", up); w.bar.removeEventListener("pointercancel", up); };
    w.bar.addEventListener("pointermove", move);
    w.bar.addEventListener("pointerup", up);
    w.bar.addEventListener("pointercancel", up);
  });
}

/* buka aplikasi; kalau sudah terbuka: bawa ke depan (atau kembalikan dari dock) */
export function openApp(id, params = {}, opts = {}) {
  if (!apps.has(id)) return null;
  if (!isOpen) {
    if (!busy) openDesk().then(() => { if (id !== "work") openApp(id, params, opts); else wins.get("work")?.hooks.onParams?.(params); });
    return null;
  }
  let w = wins.get(id);
  if (w) {
    w.hooks.onParams?.(params, opts);
    if (w.state === "min") restore(w); else front(w);
    return w;
  }
  const def = apps.get(id);
  w = makeWin(id, params);
  w.opener = opts.from || (document.activeElement !== document.body ? document.activeElement : null);
  w.rect = defaultRect(def, w.k);
  place(w);
  winsEl.append(w.el);
  wins.set(id, w);
  w.hooks = def.build(w, params, opts) || {};
  front(w);
  refreshDock();
  const anim = opts.anim ?? (def.openAnim ? "custom" : "zoom");
  /* openAnim mengembalikan false bila tidak bisa (misalnya dibuka bukan dari kartu): pakai zoom biasa */
  if (anim === "custom" && def.openAnim(w, params, opts) !== false) { /* sudah dianimasikan aplikasi */ }
  else if (anim !== "none") zoomIn(w, opts.from || dockBtn(def.dockAs || id));
  if (opts.focus !== false) requestAnimationFrame(() => (w.hooks.focusEl?.() || w.el).focus({ preventScroll: true }));
  return w;
}

/* kebalikan zoomIn: mengecil ke ikon dock-nya */
function zoomOut(w, to) {
  const r = w.el.getBoundingClientRect(), f = to.getBoundingClientRect(), k = uz(w.el);
  w.el.style.transformOrigin = `${((f.left + f.width / 2 - r.left) / k).toFixed(1)}px ${((f.top + f.height / 2 - r.top) / k).toFixed(1)}px`;
  return play(w.el, [{ opacity: 1, transform: "none" }, { opacity: 1, offset: .55 }, { opacity: 0, transform: "scale(.14)" }], { duration: 420, easing: "cubic-bezier(.55,0,.75,.35)" });
}
function zoomIn(w, from) {
  if (reduced) return;
  const r = w.el.getBoundingClientRect();
  let ox = r.width / 2, oy = r.height;
  if (from && from.isConnected) {
    const f = from.getBoundingClientRect();
    if (f.width) { ox = f.left + f.width / 2 - r.left; oy = f.top + f.height / 2 - r.top; }
  }
  const k = uz(w.el);
  w.el.style.transformOrigin = `${(ox / k).toFixed(1)}px ${(oy / k).toFixed(1)}px`;
  enter(w.el, [{ opacity: 0, transform: "scale(.16)" }, { opacity: 1, offset: .3 }, { opacity: 1, transform: "none" }], { duration: 560, easing: SOFT })
    .then(() => { w.el.style.transformOrigin = ""; });
}

export async function closeWin(w, { anim = true, to = null } = {}) {
  if (!w || w.closing || !wins.has(w.id)) return;
  w.closing = true;
  w.hooks.onClose?.();
  const visible = w.state === "open";
  if (anim && visible && !reduced) {
    if (w.def.closeAnim) await w.def.closeAnim(w);
    else if (to) await zoomOut(w, to);
    else await play(w.el, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.95)" }], { duration: 210, easing: EASE_IO });
  }
  w.el.remove();
  wins.delete(w.id);
  refreshDock();
  syncDim();
  const t = topWin();
  if (t) front(t); else markNav("work");
  const o = w.opener;
  if (o && o.isConnected && o.getClientRects().length && !o.closest("[inert]")) o.focus({ preventScroll: true });
  else (t?.el || dockBtn(w.def.dockAs || w.id))?.focus({ preventScroll: true });
}

/* hijau: perbesar memenuhi area, klik lagi untuk kembali */
function toggleMax(w) {
  if (w.def.kind === "max" || narrow() || w.state !== "open") return;
  const a = w.el.getBoundingClientRect();
  if (!w.maxed) { w.normal = { ...w.rect }; w.rect = full(); } else w.rect = w.normal || defaultRect(w.def, w.k);
  w.maxed = !w.maxed;
  place(w);
  if (reduced) return;
  const b = w.el.getBoundingClientRect(), k = uz(w.el);
  w.el.animate([
    { transformOrigin: "0 0", transform: `translate(${(a.left - b.left) / k}px,${(a.top - b.top) / k}px) scale(${a.width / b.width},${a.height / b.height})` },
    { transformOrigin: "0 0", transform: "none" }
  ], { duration: 460, easing: SOFT });
}

/* kuning: efek genie, jendela tersedot ke ikonnya di dock */
function geniePoly(W, H, ix, iw, q, t) {
  const N = 12, m = 36, pts = [];
  const pinch = f => q * (t + (1 - t) * Math.pow(f, 1.8));
  for (let k = 0; k <= N; k++) { const f = k / N; pts.push(`${lerp(-m, ix - iw / 2, pinch(f)).toFixed(1)}px ${lerp(-m, H + m, f).toFixed(1)}px`); }
  for (let k = N; k >= 0; k--) { const f = k / N; pts.push(`${lerp(W + m, ix + iw / 2, pinch(f)).toFixed(1)}px ${lerp(-m, H + m, f).toFixed(1)}px`); }
  return `polygon(${pts.join(",")})`;
}
/* versi menyamping: tersedot ke kiri, ke ikon di toolbar */
function geniePolyX(W, H, iy, ih, q, t) {
  const N = 12, m = 36, pts = [];
  const pinch = f => q * (t + (1 - t) * Math.pow(f, 1.8));
  for (let k = 0; k <= N; k++) { const f = k / N; pts.push(`${lerp(W + m, -m, f).toFixed(1)}px ${lerp(-m, iy - ih / 2, pinch(f)).toFixed(1)}px`); }
  for (let k = N; k >= 0; k--) { const f = k / N; pts.push(`${lerp(W + m, -m, f).toFixed(1)}px ${lerp(H + m, iy + ih / 2, pinch(f)).toFixed(1)}px`); }
  return `polygon(${pts.join(",")})`;
}
function genieFrames(w) {
  const btn = dockBtn(w.def.dockAs || w.id);
  const r = w.el.getBoundingClientRect(), d = btn.getBoundingClientRect(), k = uz(w.el);
  const W = r.width / k, H = r.height / k;
  const ix = (d.left + d.width / 2 - r.left) / k, iy = (d.top + d.height / 2 - r.top) / k, iw = d.width / k * .8;
  w.el.style.transformOrigin = `${ix.toFixed(1)}px ${iy.toFixed(1)}px`;
  const end = clamp(d.width / r.width, .03, .3);
  if (vdock()) {
    const ih = d.height / k * .8;
    return [
      { clipPath: geniePolyX(W, H, iy, ih, 0, 0), transform: "scale(1)", opacity: 1, offset: 0, easing: "cubic-bezier(.45,0,.6,1)" },
      { clipPath: geniePolyX(W, H, iy, ih, 1, 0), transform: "scale(.94)", opacity: 1, offset: .38, easing: "cubic-bezier(.4,0,.7,.6)" },
      { clipPath: geniePolyX(W, H, iy, ih, 1, .5), transform: "scale(.42)", opacity: 1, offset: .74, easing: "cubic-bezier(.3,.4,.6,1)" },
      { clipPath: geniePolyX(W, H, iy, ih, 1, .92), transform: `scale(${end.toFixed(3)})`, opacity: 0, offset: 1 }
    ];
  }
  return [
    { clipPath: geniePoly(W, H, ix, iw, 0, 0), transform: "scale(1)", opacity: 1, offset: 0, easing: "cubic-bezier(.45,0,.6,1)" },
    { clipPath: geniePoly(W, H, ix, iw, 1, 0), transform: "scale(.94)", opacity: 1, offset: .38, easing: "cubic-bezier(.4,0,.7,.6)" },
    { clipPath: geniePoly(W, H, ix, iw, 1, .5), transform: "scale(.42)", opacity: 1, offset: .74, easing: "cubic-bezier(.3,.4,.6,1)" },
    { clipPath: geniePoly(W, H, ix, iw, 1, .92), transform: `scale(${end.toFixed(3)})`, opacity: 0, offset: 1 }
  ];
}
async function minimize(w) {
  if (w.state !== "open" || w.closing) return;
  w.state = "min";
  w.hooks.onMin?.();
  if (!reduced) {
    const a = w.el.animate(genieFrames(w), { duration: 640, fill: "forwards" });
    await a.finished.catch(() => {});
    w.el.hidden = true;
    a.cancel();
  } else w.el.hidden = true;
  w.el.style.transformOrigin = "";
  w.el.classList.remove("front");
  syncDim();
  const t = topWin();
  if (t) front(t); else { markNav("work"); dockBtn(w.def.dockAs || w.id)?.focus({ preventScroll: true }); }
  refreshDock();
}
async function restore(w) {
  if (w.state !== "min") return;
  w.el.hidden = false;
  w.state = "open";
  front(w);
  if (!reduced) {
    const a = w.el.animate(genieFrames(w).reverse().map((k, i, arr) => ({ ...k, offset: 1 - k.offset })), { duration: 600, fill: "backwards" });
    await a.finished.catch(() => {});
    w.el.style.transformOrigin = "";
  }
  w.el.focus({ preventScroll: true });
}

/* ---------- dock ---------- */
const dockBtn = id => $(`.dock-btn[data-app="${id}"]`, dock);
function buildDock() {
  for (const id of DOCK) {
    if (id === "|") { dock.append(h("span", { class: "dock-sep", "aria-hidden": "true" })); continue; }
    const def = apps.get(id);
    if (!def) continue;
    const label = def.label || def.title;
    const b = h("button", { class: "dock-btn", type: "button", "aria-label": label, dataset: { app: id } },
      h("span", { class: "di", html: APP_ICON[def.icon || id] || "" }), h("span", { class: "tip", "aria-hidden": "true" }, label), h("span", { class: "run" }));
    b.addEventListener("click", () => dockClick(id, b));
    dock.append(b);
  }
  /* pembesaran ikon mengikuti kursor */
  if (!finePointer) return;
  let mx = null, raf = 0;
  const btns = () => $$(".dock-btn", dock);
  const step = () => {
    raf = 0;
    let moving = false;
    const reach = 74 * uz(dock);
    for (const b of btns()) {
      const target = mx == null || narrow() ? 1 : 1 + .58 * Math.exp(-Math.pow((mx - (b._c || 0)) / reach, 2));
      const m = (b._m ?? 1) + (target - (b._m ?? 1)) * .3;
      b._m = Math.abs(m - target) < .002 ? target : m;
      if (b._m !== target) moving = true;
      b.style.setProperty("--m", b._m.toFixed(3));
    }
    if (moving) raf = requestAnimationFrame(step);
  };
  dock.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && btns().every(b => (b._m ?? 1) === 1)) measureDock(); });
  dock.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mx = vdock() ? e.clientY : e.clientX; if (!raf) raf = requestAnimationFrame(step); });
  dock.addEventListener("pointerleave", () => { mx = null; if (!raf) raf = requestAnimationFrame(step); });
}
function measureDock() {
  for (const b of $$(".dock-btn", dock)) {
    if ((b._m ?? 1) !== 1) continue;
    const r = b.getBoundingClientRect();
    b._c = vdock() ? r.top + r.height / 2 : r.left + r.width / 2;
  }
}
/* ikon dock: jendelanya paling depan = tutup ; terbuka tapi di belakang = bawa ke depan ;
   diperkecil ke dock = kembalikan ; belum terbuka = buka */
const dockOf = w => w.def.dockAs || w.id;
function dockClick(id, b) {
  if (busy) return;
  const mine = [...wins.values()].filter(w => dockOf(w) === id && !w.closing);
  const top = topWin();
  if (top && dockOf(top) === id) return closeWin(top, { to: b });
  const open = mine.filter(w => w.state === "open").sort((x, y) => y.z - x.z);
  if (open.length) return front(open[0]);
  const minned = mine.filter(w => w.state === "min");
  if (minned.length) return restore(minned[minned.length - 1]);
  if (!mine.length && !reduced) { b.classList.remove("bounce"); void b.offsetWidth; b.classList.add("bounce"); b.addEventListener("animationend", () => b.classList.remove("bounce"), { once: true }); }
  openApp(id, {}, { from: b });
}
/* titik "berjalan" di bawah ikon, dan label ikon milik jendela paling depan berubah jadi "Tutup ..." */
function refreshDock() {
  const top = topWin(), tid = top && dockOf(top);
  for (const b of $$(".dock-btn", dock)) {
    const id = b.dataset.app, def = apps.get(id);
    b.classList.toggle("running", [...wins.values()].some(w => dockOf(w) === id));
    const label = id === tid ? `Tutup ${top.def.label || top.def.title}` : def.label || def.title;
    if (b.getAttribute("aria-label") !== label) { b.setAttribute("aria-label", label); $(".tip", b).textContent = label; }
    b.classList.toggle("shut", id === tid);
  }
}

/* ---------- kertas (widget) yang ditempel di blueprint: selotip, paku payung, kertas bergaris dan milimeter ---------- */
function buildWidgets() {
  /* pengalaman: kertas bergaris */
  const n = innerHeight / uz(papers) >= 860 ? 3 : 2;
  const ex = h("section", { class: "wg paper lined tape", style: { "--r": "-1.4deg", "--tr": "-4deg" }, "aria-label": "Pengalaman" });
  ex.append(h("button", { class: "wg-h", type: "button", onclick: e => openApp("experience", {}, { from: e.currentTarget }) }, "Pengalaman", h("small", null, `${EXP.length}`)));
  const tl = h("div", { class: "tl" });
  for (const e of EXP.slice(0, n)) {
    tl.append(h("button", { type: "button", class: e.now ? "now" : null, onclick: ev => openApp("experience", { i: e.i }, { from: ev.currentTarget }) },
      h("b", null, e.role), h("span", null, e.place), e.now ? h("span", { class: "badge" }, "Masih berjalan") : null));
  }
  ex.append(tl);

  /* sertifikat: ditancap paku payung */
  const cr = h("section", { class: "wg paper pin", style: { "--r": "1.1deg" }, "aria-label": "Sertifikat" });
  cr.append(h("button", { class: "wg-h", type: "button", onclick: e => openApp("credentials", {}, { from: e.currentTarget }) }, "Sertifikat", h("small", null, `${CREDS.length}`)));
  const cl = h("div", { class: "cl" });
  for (const c of CREDS.slice(0, n)) {
    cl.append(h("button", { type: "button", onclick: ev => openApp("credentials", { i: c.i }, { from: ev.currentTarget }) },
      credIcon(c), h("b", null, c.name), h("small", null, `${c.issuer} · ${c.date}`)));
  }
  cr.append(cl);

  /* tech stack: kertas milimeter */
  const st = h("button", { class: "wg paper graph tape wg-stack", type: "button", style: { "--r": "-.9deg", "--tx": "24%", "--tr": "-9deg" }, "aria-label": `Tech stack, ${TOOLS.length} alat`, onclick: e => openApp("stack", {}, { from: e.currentTarget }) });
  const sk = h("span", { class: "sk" });
  TOOLS.slice(0, 7).forEach(t => sk.append(logo(t.name)));
  sk.append(h("span", { class: "more" }, `+${TOOLS.length - 7}`));
  st.append(h("span", { class: "wg-h" }, "Tech stack", h("small", null, `${TOOLS.length} alat`)), sk);

  /* jam kota (analog) + cuaca bila tersedia */
  const ck = h("section", { class: "wg paper wg-clock tape", style: { "--r": "1.8deg", "--tx": "80%", "--tr": "7deg" }, "aria-label": "Jam di Jakarta" });
  let ticks = "";
  for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180, r1 = i % 3 ? 41 : 37; ticks += `<line class="tick" x1="${(50 + Math.sin(a) * r1).toFixed(1)}" y1="${(50 - Math.cos(a) * r1).toFixed(1)}" x2="${(50 + Math.sin(a) * 44).toFixed(1)}" y2="${(50 - Math.cos(a) * 44).toFixed(1)}"/>`; }
  ck.innerHTML = `<svg class="clock" viewBox="0 0 100 100" aria-hidden="true"><circle class="face" cx="50" cy="50" r="48"/>${ticks}<line class="hh" x1="50" y1="54" x2="50" y2="28"/><line class="mm" x1="50" y1="56" x2="50" y2="15"/><line class="ss" x1="50" y1="60" x2="50" y2="12"/><circle class="hub" cx="50" cy="50" r="2.6"/></svg><div><b></b><small>Jakarta · WIB</small><span class="wxl" hidden></span></div>`;
  const [hh, mm, ss] = ["hh", "mm", "ss"].map(c => $(`.${c}`, ck));
  const txt = $("b", ck);
  const tick = () => {
    const t = cityTime();
    hh.setAttribute("transform", `rotate(${((t.h % 12) * 30 + t.m * .5).toFixed(1)} 50 50)`);
    mm.setAttribute("transform", `rotate(${(t.m * 6 + t.s * .1).toFixed(1)} 50 50)`);
    ss.setAttribute("transform", `rotate(${t.s * 6} 50 50)`);
    txt.textContent = `${two(t.h)}:${two(t.m)}`;
  };
  tick();
  setInterval(() => { if (isOpen) tick(); }, 1000);
  weather.then(d => {
    if (!d) return;
    const k = wxKind(d.now.code, d.now.day);
    const el = $(".wxl", ck);
    el.innerHTML = `${wxIcon(k)}<span>${d.now.t}° · ${wxLabel(k)}</span>`;
    el.hidden = false;
  });
  papers.append(ex, cr, st, ck);
}
