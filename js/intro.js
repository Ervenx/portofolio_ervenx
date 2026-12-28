/* Intro: pre-loader di atas cutting mat. Avatar doodle muncul, nama diketik dengan tulisan tangan, label distabilo,
   polaroid karya berdatangan sementara fotonya benar-benar dimuat (angka persen mengikuti), lalu layar menyusut
   jadi lingkaran yang masuk ke ikon wajah di judul hero, dan avatarnya ikut terbang ke sana.
   Sekali per sesi, bisa dilewati (tombol, Esc/Enter/spasi, atau klik). Tidak tampil untuk gerak dikurangi. */
import { $, h, C, firstName, reduced, wait, clamp, enter, play, polaroid, projectById, SOFT, SPRING, EASE_IO } from "./core.js";
import { wallpaper } from "./icons.js";
import { lockScroll, unlockScroll } from "./scroll.js";

/* polaroid: [kiri %, atas %, putar derajat, arah datang x, arah datang y] ; layar sempit punya posisi sendiri */
const SPOTS = [[11, 13, -8, -1, -1], [73, 11, 7, 1, -1], [8, 58, 6, -1, 1], [75, 56, -6, 1, 1]];
const SPOTS_S = [[-7, 8, -9, -1, -1], [63, 6, 8, 1, -1], [-5, 70, 7, -1, 1], [62, 72, -7, 1, 1]];

export function introWanted() {
  if (reduced || location.hash) return false;
  try { return !sessionStorage.getItem("intro"); } catch (e) { return true; }
}

export async function playIntro(onReveal) {
  try { sessionStorage.setItem("intro", "1"); } catch (e) { /* mode privat */ }
  lockScroll();
  const small = innerWidth < 760;

  const root = h("div", { class: "intro", "aria-hidden": "true", html: wallpaper("in") });
  const av = h("img", { class: "pl-av", src: "foto/avatar.svg", alt: "", width: 124, height: 124 });
  const typed = h("span"), caret = h("span", { class: "caret" });
  const bar = h("i"), label = h("span", null, C.intro.tag);
  const tag = h("div", { class: "pl-tag", style: { visibility: "hidden" } }, bar, label);
  const mid = h("div", { class: "pl-mid" }, av, h("div", { class: "pl-name" }, typed, caret), tag);
  const count = h("div", { class: "pl-count" }, `${C.intro.loading} 0%`);
  /* disembunyikan sampai giliran terbangnya (foto tetap dimuat dari awal) */
  const box = h("div", { class: "pl-pols", style: { visibility: "hidden" } });
  const w = small ? 132 : Math.round(clamp(innerWidth * .13, 140, 210));
  const pols = C.intro.pols.map(projectById).filter(Boolean).slice(0, 4).map((p, i) => {
    const [l, t, r, dx, dy] = (small ? SPOTS_S : SPOTS)[i];
    const el = polaroid(p, "80% 50%"); // sampul desain (HP) dan programming (laptop) sama-sama di kanan
    Object.assign(el.style, { rotate: `${r}deg`, fontSize: `${(w * .118).toFixed(1)}px` });
    el.style.setProperty("--l", `${l}%`);
    el.style.setProperty("--t", `${t}%`);
    el.style.setProperty("--w", `${w}px`);
    box.append(el);
    return { el, r, dx, dy };
  });
  root.append(box, mid, count);
  const skip = h("button", { class: "i-skip", type: "button" }, "Lewati intro");
  document.body.append(root, skip);
  skip.focus({ preventScroll: true });

  let skipped = false, release;
  const skipP = new Promise(r => { release = r; });
  const doSkip = () => { if (!skipped) { skipped = true; release(); } };
  const onKey = e => { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); doSkip(); } };
  skip.addEventListener("click", doSkip);
  root.addEventListener("click", doSkip);
  addEventListener("keydown", onKey);
  /* true = dilewati */
  const sleep = ms => Promise.race([wait(ms).then(() => skipped), skipP.then(() => true)]);

  /* angka persen: mengikuti foto yang sudah termuat, tapi tidak lebih cepat dari waktu minimal */
  const imgs = pols.map(x => $("img", x.el));
  let loaded = 0, pct = 0, raf = 0;
  const done = Promise.all(imgs.map(im => (im.complete ? Promise.resolve() : new Promise(r => { im.onload = im.onerror = r; })).then(() => { loaded++; })));
  const t0 = performance.now();
  const counter = () => {
    const byTime = clamp((performance.now() - t0) / 2100);
    const byLoad = imgs.length ? .3 + .7 * loaded / imgs.length : 1;
    const next = Math.round(Math.min(byTime, byLoad) * 100);
    if (next !== pct) { pct = next; count.textContent = `${C.intro.loading} ${pct}%`; }
    if (pct < 100) raf = requestAnimationFrame(counter);
  };
  raf = requestAnimationFrame(counter);

  const timeline = (async () => {
    /* 1. avatar melompat masuk */
    enter(av, [{ opacity: 0, transform: "translateY(26px) scale(.4) rotate(-14deg)" }, { opacity: 1, offset: .4 }, { opacity: 1, transform: "none" }], { duration: 820, easing: SPRING });
    if (await sleep(560)) return;
    /* 2. nama diketik */
    for (const ch of firstName) { typed.textContent += ch; if (await sleep(80 + Math.random() * 50)) return; }
    if (await sleep(260)) return;
    /* 3. label distabilo, polaroid berdatangan dari tepi */
    enter(bar, { scale: ["0 1", "1 1"] }, { duration: 520, easing: EASE_IO });
    enter(label, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 440, delay: 180, easing: SOFT });
    box.style.visibility = tag.style.visibility = "";
    pols.forEach(({ el, r, dx, dy }, i) => enter(el, [
      { opacity: 0, transform: `translate(${dx * 55}vw, ${dy * 60}vh) rotate(${-r * 4}deg) scale(.85)` },
      { opacity: 1, offset: .2 },
      { opacity: 1, transform: "none" }
    ], { duration: 980, delay: 160 + i * 120, easing: "cubic-bezier(.2,.9,.25,1.04)" }));
    if (await sleep(1250)) return;
    /* 4. tunggu foto termuat (paling lama 1,6 detik lagi) dan angka sampai 100% */
    if (await Promise.race([done.then(() => false), skipP.then(() => true), wait(1600).then(() => false)])) return;
    while (pct < 100 && !skipped) await wait(40);
    await sleep(320);
  })();

  await Promise.race([timeline, skipP]);
  removeEventListener("keydown", onKey);
  cancelAnimationFrame(raf);
  play(skip, [{ opacity: 1 }, { opacity: 0 }], 200).then(() => skip.remove());

  /* keluar: menyusut ke ikon wajah di judul hero */
  const face = document.querySelector("#hero-title .app-ic.face");
  const fr = face?.getBoundingClientRect();
  const cx = fr ? fr.left + fr.width / 2 : innerWidth / 2, cy = fr ? fr.top + fr.height / 2 : innerHeight * .4;
  onReveal?.();
  if (skipped || !fr) {
    await play(root, [{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(16px)" }], { duration: 420, easing: EASE_IO });
  } else {
    const R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
    const ar = av.getBoundingClientRect();
    av.animate([{ transform: "none" }, { transform: `translate(${(cx - ar.left - ar.width / 2).toFixed(1)}px, ${(cy - ar.top - ar.height / 2).toFixed(1)}px) scale(${(fr.width / ar.width).toFixed(3)})` }],
      { duration: 900, easing: EASE_IO, fill: "forwards" });
    for (const el of [mid.children[1], mid.children[2], count]) play(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: EASE_IO });
    pols.forEach(({ el }) => play(el, [{ transform: "none", opacity: 1 }, { transform: `translate(${((cx - innerWidth / 2) * .3).toFixed(0)}px, ${((cy - innerHeight / 2) * .3).toFixed(0)}px) scale(.6)`, opacity: 0 }], { duration: 640, easing: EASE_IO }));
    const at = `at ${cx.toFixed(0)}px ${cy.toFixed(0)}px`;
    await play(root, [
      { clipPath: `circle(${R.toFixed(0)}px ${at})`, opacity: 1 },
      { clipPath: `circle(${(fr.width * .62).toFixed(0)}px ${at})`, opacity: 1, offset: .86 },
      { clipPath: `circle(${(fr.width * .5).toFixed(0)}px ${at})`, opacity: 0 }
    ], { duration: 1000, easing: EASE_IO });
  }
  root.remove();
  unlockScroll();
}
