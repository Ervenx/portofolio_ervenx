/* Gambar diperbesar di dalam jendela. Klik, tombol, atau Esc untuk menutup. */
import { h, enter, play, SOFT } from "./core.js";
import { ic } from "./icons.js";

export function zoom(w, src, alt, back) {
  const img = h("img", { src, alt });
  const x = h("button", { class: "iconbtn", type: "button", "aria-label": "Tutup gambar", html: ic("x") });
  const el = h("div", { class: "zoom", role: "dialog", "aria-label": "Gambar diperbesar" }, img, x);
  const close = () => {
    if (!el.isConnected || el.dataset.closing) return;
    el.dataset.closing = "1";
    w.zoomClose = null;
    play(el, [{ opacity: 1 }, { opacity: 0 }], 180).then(() => el.remove());
    back?.focus({ preventScroll: true });
  };
  el.addEventListener("click", close);
  w.el.append(el);
  w.zoomClose = close;
  enter(el, [{ opacity: 0 }, { opacity: 1 }], 220);
  enter(img, [{ transform: "scale(.94)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 460, easing: SOFT });
  x.focus({ preventScroll: true });
}
