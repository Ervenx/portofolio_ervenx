/* Kursor berlabel, tema terang/gelap (dengan cincin cahaya), dan menubar. */
import { $, h, D, firstName, finePointer, reduced, clamp, hhmm, dateShort, emit, on } from "./core.js";
import { ic } from "./icons.js";
import { onScroll } from "./scroll.js";

/* ---------- kursor: panah biru asli (tanpa lag) + label "kamu" yang mengikuti ---------- */
export function initCursor() {
  if (!finePointer) return;
  const arrow = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26"><path d="M5 3.6l15.6 7.2c.9.4.8 1.7-.1 2l-6.2 2-2.8 6c-.4.9-1.7.8-2-.1L3.6 5c-.3-.9.5-1.7 1.4-1.4z" fill="#0A84FF" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></svg>`;
  document.documentElement.style.setProperty("--cur", `url("data:image/svg+xml,${encodeURIComponent(arrow)}") 4 3`);
  document.documentElement.classList.add("cur");
  const tag = h("div", { class: "cur-tag", "aria-hidden": "true" }, "kamu");
  document.body.append(tag);
  let x = -99, y = -99, tx = -99, ty = -99, on = false, running = false;
  const loop = () => {
    x += (tx - x) * .3; y += (ty - y) * .3;
    tag.style.transform = `translate3d(${(x + 15).toFixed(1)}px,${(y + 19).toFixed(1)}px,0)`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > .2) requestAnimationFrame(loop); else running = false;
  };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX; ty = e.clientY;
    if (!on) { on = true; x = tx; y = ty; tag.classList.add("on"); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { on = false; tag.classList.remove("on"); });
}

/* ---------- tema ---------- */
const root = document.documentElement;
export const theme = () => (root.dataset.theme === "dark" ? "dark" : "light");
function apply(t) {
  root.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) { /* mode privat */ }
  $('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#08080a" : "#f5f5f7");
  emit("theme", t);
}
export async function setTheme(t, fromEl) {
  if (t === theme()) return;
  if (!document.startViewTransition || reduced || !fromEl) return apply(t);
  const r = fromEl.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  let ring;
  const vt = document.startViewTransition(() => {
    apply(t);
    ring = h("div", { class: "vt-ring", style: { left: `${x - R}px`, top: `${y - R}px`, width: `${R * 2}px`, height: `${R * 2}px` } });
    document.body.append(ring);
  });
  try {
    await vt.ready;
    const o = { duration: 1100, easing: "cubic-bezier(.6,.05,.3,1)" };
    root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { ...o, pseudoElement: "::view-transition-new(root)" });
    root.animate({ transform: ["scale(0)", "scale(1)"], opacity: [1, 1, 0] }, { ...o, pseudoElement: "::view-transition-new(theme-ring)" });
    await vt.finished;
  } catch (e) { /* transisi dibatalkan */ }
  ring?.remove();
}
export const toggleTheme = el => setTheme(theme() === "dark" ? "light" : "dark", el);

/* ---------- menubar ---------- */
let mb, pill, navBtns = {}, current = "";
export function initMenubar(go) {
  mb = $("#mb");
  const me = h("button", { class: "mb-me", type: "button", "aria-label": `${D.name}, kembali ke atas`, onclick: () => go("home") },
    h("img", { src: "foto/avatar.svg", alt: "", width: 30, height: 30 }), h("span", null, firstName));
  const nav = h("nav", { class: "mb-nav glass", "aria-label": "Navigasi" });
  pill = h("span", { class: "mb-pill", "aria-hidden": "true" });
  nav.append(pill);
  for (const [id, label, icon] of [["about", "Tentang", "person"], ["work", "Karya", "folder"], ["chat", "Chat", "chat"]]) {
    const b = h("button", { type: "button", "aria-label": label, onclick: () => go(id) });
    b.innerHTML = ic(icon) + `<span class="lbl">${label}</span>`;
    navBtns[id] = b; nav.append(b);
  }
  const time = h("span", { class: "mb-time" });
  const tbtn = h("button", { class: "mb-theme", type: "button" });
  const paintTheme = () => { const dark = theme() === "dark"; tbtn.innerHTML = ic(dark ? "moon" : "sun"); tbtn.setAttribute("aria-label", dark ? "Ganti ke mode terang" : "Ganti ke mode gelap"); };
  tbtn.onclick = () => toggleTheme(tbtn);
  paintTheme(); on("theme", paintTheme);
  const right = h("div", { class: "mb-right" }, time, tbtn);
  mb.append(me, nav, right);

  const tick = () => {
    const d = new Date();
    time.innerHTML = `<span class="d">${dateShort(d)}&nbsp;&nbsp;</span>${hhmm(d)}`;
    time.setAttribute("aria-label", `Sekarang ${dateShort(d)}, pukul ${hhmm(d)}`);
    setTimeout(tick, (60 - d.getSeconds()) * 1000 + 50);
  };
  tick();

  onScroll(y => mb.classList.toggle("compact", y > innerHeight * .45));
  addEventListener("resize", () => markNav(current, true));
}
export function markNav(id, force) {
  if (id === current && !force) return;
  current = id;
  for (const [k, b] of Object.entries(navBtns)) b.toggleAttribute("aria-current", k === id);
  const b = navBtns[id];
  if (!b) { pill.style.opacity = 0; return; }
  /* tunggu label/ikon selesai berubah ukuran */
  requestAnimationFrame(() => {
    pill.style.opacity = 1;
    pill.style.width = `${b.offsetWidth}px`;
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
  });
  setTimeout(() => { if (current === id && navBtns[id]) { pill.style.width = `${b.offsetWidth}px`; pill.style.transform = `translateX(${b.offsetLeft}px)`; } }, 560);
}
export const menubarDesk = onDesk => mb.classList.toggle("on-desk", onDesk);
export const menubarEl = () => mb;
export const menuClamp = clamp;
