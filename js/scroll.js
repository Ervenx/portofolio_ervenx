/* Smooth scroll (Lenis), satu loop requestAnimationFrame, dan "scene" yang digerakkan progres scroll. */
import { clamp, reduced } from "./core.js";

export let lenis = null;
const scenes = [];
const listeners = new Set();
let max = 1;

export const getY = () => (lenis ? lenis.scroll : scrollY);
export const onScroll = fn => listeners.add(fn);

export function initScroll() {
  if (window.Lenis && !reduced) {
    lenis = new window.Lenis({ autoRaf: false, lerp: .085, wheelMultiplier: .95, smoothWheel: true, syncTouch: false, anchors: false });
  }
  const bar = document.querySelector(".mb-progress");
  measure();
  addEventListener("resize", () => requestAnimationFrame(measure));
  new ResizeObserver(() => measure()).observe(document.body);
  document.fonts?.ready.then(measure);

  let lastY = -1;
  const loop = t => {
    lenis?.raf(t);
    const y = getY();
    if (y !== lastY) {
      lastY = y;
      bar.style.transform = `scaleX(${clamp(y / max)})`;
      for (const fn of listeners) fn(y);
    }
    for (const s of scenes) {
      const p = clamp((y - s.top) / s.len);
      if (p !== s.p) { s.p = p; s.fn(p); }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

export function measure() {
  const y = scrollY;
  max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  for (const s of scenes) {
    s.top = s.el.getBoundingClientRect().top + y;
    s.len = Math.max(1, s.el.offsetHeight - innerHeight);
    s.p = -1;
  }
}

/* fn(p) dipanggil tiap kali progres 0..1 elemen berubah; elemen harus lebih tinggi dari layar (isi sticky) */
export function scene(el, fn) {
  const s = { el, fn, p: -1, top: 0, len: 1 };
  scenes.push(s);
  measure();
  return { get top() { return s.top; }, get len() { return s.len; }, get p() { return s.p; } };
}

/* gulir ke angka atau elemen; selesai = Promise */
export function go(target, { duration, immediate = false, offset = 0 } = {}) {
  const to = typeof target === "number" ? target : target.getBoundingClientRect().top + scrollY + offset;
  const dist = Math.abs(to - getY());
  if (lenis) {
    return new Promise(res => lenis.scrollTo(to, {
      immediate, force: true, lock: false,
      duration: duration ?? Math.min(2.4, .7 + dist / 2600),
      easing: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      onComplete: () => res()
    }));
  }
  scrollTo({ top: to, behavior: immediate || reduced ? "auto" : "smooth" });
  return new Promise(res => {
    if (immediate || reduced || dist < 2) return res();
    let last = -1, still = 0;
    const check = () => {
      const y = scrollY;
      if (Math.abs(y - to) < 2 || (y === last && ++still > 6)) return res();
      if (y !== last) still = 0;
      last = y; requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
}

export function lockScroll() {
  if (lenis) lenis.stop();
  document.documentElement.classList.add("locked");
}
export function unlockScroll() {
  document.documentElement.classList.remove("locked");
  if (lenis) lenis.start();
}
