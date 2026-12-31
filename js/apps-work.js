/* Aplikasi Karya (daftar proyek), Proyek (studi kasus sebagai obrolan), dan Foto. */
import { $, $$, h, C, D, PROJECTS, CATS, pic, logo, norm, cap, uz, reduced, enter, play, SOFT, EASE_IO, frag } from "./core.js";
import { ic } from "./icons.js";
import { registerApp, openApp, getWin } from "./desktop.js";
import { zoom } from "./zoom.js";
import { track } from "./stat.js";

const sentences = s => (s.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || [s]).map(x => x.trim()).filter(Boolean);
const firstSentence = s => sentences(s)[0];
const ins = (inner, outer, k) => [inner.top - outer.top, outer.right - inner.right, outer.bottom - inner.bottom, inner.left - outer.left].map(v => `${Math.max(0, v / k).toFixed(1)}px`).join(" ");

/* jenis karya dan jumlahnya, terbanyak dulu */
const KINDS = (() => {
  const n = new Map();
  for (const p of PROJECTS) for (const k of p.kinds) n.set(k, (n.get(k) || 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
})();

/* ---------- Karya ---------- */
registerApp("work", {
  title: "Karya", icon: "work", kind: "work",
  build(w, params) {
    const filters = [
      { key: "all", label: "Semua", head: "Semua karya", icon: "grid", test: () => true },
      /* kategori (core.js CATS): satu proyek bisa muncul di lebih dari satu, misalnya Secant di UI/UX dan Programming */
      ...CATS.map(c => ({ key: c.key, label: c.label, head: c.label, icon: c.icon, test: p => p.cats.includes(c.key) })),
      ...KINDS.map(k => ({ key: `k:${norm(k)}`, label: k, head: k, icon: "tag", kind: true, test: p => p.kinds.includes(k) }))
    ];
    let cur = filters[0], q = "", landing = !!params.landing;
    const side = h("nav", { class: "wk-side", "aria-label": "Saring karya" }, h("h3", null, "Kategori"));
    const fbtn = new Map();
    for (const f of filters) {
      if (f.kind && !$(".kind-h", side)) side.append(h("h3", { class: "kind-h" }, "Jenis"));
      const b = h("button", { class: "wk-f", type: "button", "aria-pressed": String(f === cur), html: `${ic(f.icon)}<span>${f.label}</span><span class="n">${PROJECTS.filter(f.test).length}</span>` });
      b.addEventListener("click", () => setFilter(f));
      fbtn.set(f.key, b);
      side.append(b);
    }
    const input = h("input", { type: "search", placeholder: "Cari karya", "aria-label": "Cari karya", autocomplete: "off", spellcheck: "false" });
    const search = h("label", { class: "search", html: ic("search") });
    search.append(input);
    w.tools.append(search);
    const headT = h("h3"), headN = h("small", { "aria-live": "polite" });
    const grid = h("div", { class: "grid" });
    /* semua karya dalam satu PDF (data.js pdfFile) */
    const pdf = D.pdfFile ? h("a", { class: "btn ghost sm wk-pdf", href: D.pdfFile, download: D.pdfName, title: "Unduh portofolio (PDF)" }, frag(ic("download")), "Unduh PDF") : null;
    const main = h("div", { class: "wk-main" }, h("div", { class: "wk-head" }, headT, headN, pdf), grid);
    w.body.append(h("div", { class: "wk" }, side, main));

    const cards = new Map();
    const card = p => {
      if (cards.has(p.id)) return cards.get(p.id);
      const img = h("img", { src: pic(p.photos[0], true), alt: "", decoding: "async", class: landing ? "wait" : null });
      const el = h("button", { class: "card", type: "button", dataset: { id: p.id }, "aria-label": `${p.title}. ${p.type}, ${p.year}` },
        h("span", { class: "th" }, img), h("b", null, p.title), h("span", { class: "ds" }, firstSentence(p.desc)),
        h("span", { class: "chips" }, ...p.kinds.slice(0, 3).map(k => h("span", { class: "chip" }, k))));
      el.addEventListener("click", () => openApp("project", { id: p.id }, { from: el, card: el }));
      cards.set(p.id, el);
      return el;
    };
    const hit = p => !q || norm([p.title, p.type, p.role, p.year, p.tools.join(" "), p.kinds.join(" "), p.desc].join(" ")).includes(q);
    const match = p => cur.test(p) && hit(p);
    function render(anim) {
      const list = PROJECTS.filter(match);
      const before = new Map();
      if (anim && !reduced) for (const [id, el] of cards) if (el.isConnected) before.set(id, el.getBoundingClientRect());
      grid.replaceChildren(...list.map(card));
      headT.textContent = cur.head;
      headN.textContent = `${list.length} proyek`;
      if (!list.length) {
        const all = cur === filters[0] ? 0 : PROJECTS.filter(hit).length;
        const empty = h("div", { class: "empty" }, h("p", null, `Tidak ada karya yang cocok dengan "${input.value.trim()}"${all ? ` di ${cur.head}` : ""}.`));
        if (all) empty.append(h("button", { class: "btn ghost", type: "button", onclick: () => setFilter(filters[0]) }, `Lihat ${all} hasil di Semua karya`));
        grid.append(empty);
      }
      if (!anim || reduced) return;
      list.forEach((p, i) => {
        const el = cards.get(p.id), a = before.get(p.id), b = el.getBoundingClientRect();
        if (a) {
          const z = uz(el), dx = (a.left - b.left) / z, dy = (a.top - b.top) / z;
          if (Math.abs(dx) + Math.abs(dy) > 1) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 560, easing: SOFT });
        } else el.animate([{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "none" }], { duration: 460, delay: 40 + i * 25, easing: SOFT, fill: "backwards" });
      });
    }
    function setFilter(f) {
      if (!f) return;
      cur = f;
      for (const [k, b] of fbtn) b.setAttribute("aria-pressed", String(k === f.key));
      main.scrollTop = 0;
      render(true);
    }
    input.addEventListener("input", () => { q = norm(input.value); render(true); });
    render(false);

    return {
      scroller: main,
      focusEl: () => null,
      thumb: id => $(".th", cards.get(id) || h("i")),
      card: id => { const c = cards.get(id); return c && c.isConnected ? c : null; },
      land: id => {
        if (id) {
          /* gambar terbang sudah menutupi thumbnail: tampilkan aslinya seketika, tanpa pudar */
          const im = $("img.wait", cards.get(id) || h("i"));
          if (im) { im.style.transition = "none"; im.classList.remove("wait"); void im.offsetWidth; im.style.transition = ""; }
          return;
        }
        landing = false;
        for (const c of cards.values()) $("img.wait", c)?.classList.remove("wait");
      },
      onParams: prm => { if (prm.filter) setFilter(filters.find(f => f.key === prm.filter)); },
      onEsc: () => {
        if (document.activeElement === input && input.value) { input.value = ""; q = ""; render(true); return true; }
        return false;
      }
    };
  }
});

/* ---------- Proyek: kartu membesar jadi jendela, isinya obrolan ---------- */
registerApp("project", {
  title: "Proyek", icon: "work", kind: "max", dockAs: "work", barTitle: false,
  build(w, params) {
    const crumb = h("button", { class: "crumb", type: "button", html: `${ic("back")}<span>Karya</span>` });
    crumb.addEventListener("click", () => w.close());
    const tabName = h("span");
    const tab = h("span", { class: "tab" }, tabName, h("button", { type: "button", "aria-label": "Tutup proyek", html: ic("x"), onclick: () => w.close() }));
    w.titleEl.append(crumb, tab);
    const prev = h("button", { class: "iconbtn", type: "button", "aria-label": "Proyek sebelumnya", html: ic("left") });
    const next = h("button", { class: "iconbtn", type: "button", "aria-label": "Proyek berikutnya", html: ic("right") });
    w.tools.append(prev, next);
    const step = d => PROJECTS[(PROJECTS.findIndex(p => p.id === w.pid) + d + PROJECTS.length) % PROJECTS.length].id;
    prev.addEventListener("click", () => show(step(-1)));
    next.addEventListener("click", () => show(step(1)));

    let io = null;
    function show(id, initial) {
      const p = PROJECTS.find(x => x.id === id) || PROJECTS[0];
      w.pid = p.id;
      track(`proyek-${p.id}`, `Proyek: ${p.title}`);
      w.setTitle(p.title);
      tabName.textContent = p.title;
      io?.disconnect();

      const big = pic(p.photos[0]);
      const altOf = k => `${p.title}, ${["gambar utama", "gambar kedua", "gambar ketiga"][k] || `gambar ke-${k + 1}`}`;
      let cur = 0;
      const img = h("img", { class: "pj-img", src: initial ? pic(p.photos[0], true) : big, alt: altOf(0), decoding: "async" });
      if (initial) { const im = new Image(); im.src = big; im.decode().then(() => { if (!cur) img.src = big; }, () => { if (!cur) img.src = big; }); }
      const shot = h("button", { class: "pj-shot", type: "button", "aria-label": `Perbesar gambar ${p.title}` }, img);
      shot.addEventListener("click", () => zoom(w, pic(p.photos[cur]), altOf(cur), shot));
      const hero = h("div", { class: "pj-hero" }, h("span", { class: "pj-wm", "aria-hidden": "true", style: { "--n": p.title.length } }, p.title), shot);
      /* foto produk di kiri (gambar utama + pilihan foto), penjelasan dan obrolan di kanan */
      const media = h("div", { class: "pj-media" }, hero);
      if (p.photos.length > 1) {
        const ths = p.photos.map((ph, k) => {
          const b = h("button", { class: "pj-th", type: "button", "aria-label": `Tampilkan ${altOf(k)}`, "aria-pressed": k ? "false" : "true" },
            h("img", { src: pic(ph, true), alt: "", decoding: "async" }));
          b.addEventListener("click", () => {
            if (k === cur) return;
            cur = k;
            ths.forEach((t, j) => t.setAttribute("aria-pressed", String(j === k)));
            img.src = pic(p.photos[k]); img.alt = altOf(k);
            if (!reduced) img.animate({ opacity: [.35, 1], scale: [".985", "1"] }, { duration: 380, easing: SOFT });
          });
          return b;
        });
        media.append(h("div", { class: "pj-thumbs" }, ...ths));
      }
      const head = h("header", { class: "pj-head" },
        h("h3", { class: "pj-title" }, p.title),
        h("p", { class: "pj-type" }, `${p.type} · ${p.year} · ${p.role}`),
        h("div", { class: "chips" }, ...p.tools.map(t => h("span", { class: "chip" }, logo(t, "chip-lg"), t))));

      /* studi kasus: pertanyaan pengunjung (biru), jawaban pemilik (abu) */
      const Q = t => h("p", { class: "bub me rv" }, t);
      const A = t => h("p", { class: "bub him rv" }, t);
      const gap = () => h("div", { class: "gap", "aria-hidden": "true" });
      const thread = h("section", { class: "thread", "aria-label": `Studi kasus ${p.title}` },
        Q(C.study.what), ...sentences(p.desc).map(A),
        gap(), Q(C.study.did), ...p.did.map(A));
      thread.append(gap(), Q(C.study.tools),
        h("div", { class: "toolrow rv" }, ...p.tools.map(t => h("button", { class: "tool", type: "button", onclick: e => openApp("stack", { tool: t }, { from: e.currentTarget }) }, logo(t), t))));
      if (p.urls.length) thread.append(gap(), Q(C.study.link), ...p.urls.map(linkCard));

      const nx = PROJECTS[(p.i + 1) % PROJECTS.length];
      const nextRow = h("nav", { class: "pj-next", "aria-label": "Proyek lain" },
        h("button", { class: "btn ghost sm", type: "button", onclick: () => w.close() }, frag(ic("grid")), "Semua karya"),
        h("button", { class: "btn sm", type: "button", onclick: () => show(nx.id) }, `${cap(C.study.next)} ${nx.title}`, frag(ic("arrow"))));

      const pj = h("article", { class: "pj" }, h("div", { class: "pj-grid" }, media, h("div", { class: "pj-text" }, head, thread, nextRow)));
      w.body.replaceChildren(pj);
      w.body.scrollTop = 0;
      if (!initial && !reduced) enter(pj, [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 480, easing: SOFT });

      /* gelembung muncul satu per satu saat terlihat */
      const rv = $$(".rv", pj);
      if (reduced || !("IntersectionObserver" in window)) { rv.forEach(el => el.classList.add("in")); return; }
      let batch = 0, t = 0;
      io = new IntersectionObserver(entries => {
        const now = performance.now();
        if (now - t > 120) batch = 0;
        t = now;
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          en.target.style.transitionDelay = `${Math.min(batch++, 6) * 90}ms`;
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }, { root: w.body, rootMargin: "0px 0px -6% 0px", threshold: .2 });
      rv.forEach(el => io.observe(el));
    }
    show(params.id, true);

    return {
      onParams: prm => { if (prm.id && prm.id !== w.pid) show(prm.id); },
      onClose: () => io?.disconnect()
    };
  },
  openAnim: cardToWindow,
  closeAnim: windowToCard
});

function linkCard(url) {
  let u;
  try { u = new URL(url); } catch (e) { return h("span"); }
  const host = u.hostname.replace(/^www\./, "");
  const insta = host === "instagram.com";
  const name = insta ? `@${u.pathname.split("/").filter(Boolean)[0] || ""}` : host;
  return h("a", { class: "att link rv", href: url, target: "_blank", rel: "noopener" },
    h("span", { class: "ico", html: ic(insta ? "insta" : "link") }), h("b", null, name), h("small", null, insta ? "Instagram" : "Buka situsnya"), frag(ic("ext")));
}

/* gambar kartu terbang ke posisi gambar utama, jendela terbuka dari bentuk kartu */
function cardToWindow(w, params, opts) {
  const card = opts.card, src = card && $(".th img", card), target = $(".pj-img", w.body);
  if (!src || !target || reduced) return false;
  const a = src.getBoundingClientRect(), cr = card.getBoundingClientRect(), r = w.el.getBoundingClientRect(), b = target.getBoundingClientRect();
  if (!a.width || !b.width) return false;
  const s = a.width / b.width, z = uz(w.el);
  const ghost = h("img", { class: "fx-ghost", src: src.currentSrc || src.src, alt: "", style: { width: `${b.width}px`, height: `${b.height}px` } });
  document.body.append(ghost);
  target.style.visibility = "hidden";
  src.style.visibility = "hidden";
  enter(w.el, [{ clipPath: `inset(${ins(cr, r, z)} round 16px)` }, { clipPath: "inset(0px 0px 0px 0px round 16px)" }], { duration: 660, easing: SOFT });
  const wm = $(".pj-wm", w.body);
  if (wm) enter(wm, { scale: [".8", "1"], opacity: [0, .05] }, { duration: 900, delay: 120, easing: SOFT });
  [$(".pj-head", w.body), $(".thread", w.body)].forEach((el, i) => el && enter(el, [{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: 230 + i * 70, easing: SOFT }));
  ghost.animate([
    { transform: `translate(${a.left}px,${a.top}px) scale(${s})`, borderRadius: `${(14 * z / s).toFixed(1)}px` },
    { transform: `translate(${b.left}px,${b.top}px) scale(1)`, borderRadius: `${18 * z}px` }
  ], { duration: 660, easing: SOFT, fill: "forwards" }).finished.then(() => {
    target.style.visibility = ""; src.style.visibility = ""; ghost.remove();
  }, () => { target.style.visibility = ""; src.style.visibility = ""; ghost.remove(); });
  return true;
}

/* tutup: kembali mengecil ke kartunya (kalau kartunya terlihat), selain itu memudar */
async function windowToCard(w) {
  const work = getWin("work");
  const card = work && work.state === "open" ? work.hooks.card?.(w.pid) : null;
  const img = $(".pj-img", w.body);
  if (!card || !img) return play(w.el, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: 240, easing: EASE_IO });
  const sc = work.hooks.scroller;
  if (sc) {
    const cR = card.getBoundingClientRect(), sR = sc.getBoundingClientRect();
    if (cR.top < sR.top || cR.bottom > sR.bottom) sc.scrollTop += (cR.top - sR.top - Math.max(0, (sR.height - cR.height) / 2)) / uz(sc);
  }
  const th = $(".th img", card);
  const r = w.el.getBoundingClientRect(), cr = card.getBoundingClientRect(), t = th.getBoundingClientRect(), a = img.getBoundingClientRect(), body = w.body.getBoundingClientRect(), z = uz(w.el);
  const anims = [play(w.el, [
    { clipPath: "inset(0px 0px 0px 0px round 16px)", opacity: 1 },
    { clipPath: `inset(${ins(cr, r, z)} round 16px)`, opacity: 1, offset: .72 },
    { clipPath: `inset(${ins(cr, r, z)} round 16px)`, opacity: 0 }
  ], { duration: 580, easing: SOFT })];
  if (a.bottom > body.top + 30 && a.top < body.bottom - 30 && t.width) {
    const s = t.width / a.width;
    const ghost = h("img", { class: "fx-ghost", src: img.currentSrc || img.src, alt: "", style: { width: `${a.width}px`, height: `${a.height}px` } });
    document.body.append(ghost);
    img.style.visibility = "hidden";
    th.style.visibility = "hidden";
    anims.push(ghost.animate([
      { transform: `translate(${a.left}px,${a.top}px) scale(1)`, borderRadius: `${18 * z}px` },
      { transform: `translate(${t.left}px,${t.top}px) scale(${s})`, borderRadius: `${(14 * z / s).toFixed(1)}px` }
    ], { duration: 580, easing: SOFT, fill: "forwards" }).finished.catch(() => {}).then(() => { th.style.visibility = ""; ghost.remove(); }));
  }
  await Promise.all(anims);
}

/* ---------- Foto ---------- */
registerApp("photos", {
  title: "Foto", icon: "photos", kind: "win", size: [1000, 660], barTitle: false,
  build(w) {
    const all = PROJECTS.flatMap(p => p.photos.map((ph, k) => ({ p, ph, k })));
    let filter = "all", list = all, view = null, at = 0;
    const seg = h("div", { class: "seg", role: "group", "aria-label": "Saring foto" });
    for (const [key, label] of [["all", "Semua"], ...CATS.map(c => [c.key, c.short])]) {
      const b = h("button", { type: "button", "aria-pressed": String(key === filter), dataset: { k: key } }, label);
      b.addEventListener("click", () => { filter = key; $$("button", seg).forEach(x => x.setAttribute("aria-pressed", String(x === b))); render(); });
      seg.append(b);
    }
    const count = h("small");
    const grid = h("div", { class: "ph-grid" });
    w.body.append(h("div", { class: "ph" }, h("div", { class: "ph-top" }, h("h3", null, "Foto", count), seg), grid));

    function render() {
      list = filter === "all" ? all : all.filter(x => x.p.cats.includes(filter));
      count.textContent = `${list.length} foto`;
      grid.replaceChildren(...list.map((x, i) => {
        const b = h("button", { type: "button", "aria-label": `${x.p.title}, gambar ${x.k + 1}` }, h("img", { src: pic(x.ph, true), alt: "", loading: "lazy", decoding: "async" }));
        b.addEventListener("click", () => openView(i, b));
        return b;
      }));
      if (!reduced) $$("button", grid).forEach((b, i) => b.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: Math.min(i, 16) * 18, easing: SOFT, fill: "backwards" }));
    }
    render();

    let parts, from = null;
    function openView(i, btn) {
      at = (i + list.length) % list.length;
      if (btn) from = btn;
      if (!view) {
        const img = h("img", { alt: "" });
        const prev = h("button", { class: "ph-arrow l iconbtn", type: "button", "aria-label": "Foto sebelumnya", html: ic("left"), onclick: () => openView(at - 1) });
        const next = h("button", { class: "ph-arrow r iconbtn", type: "button", "aria-label": "Foto berikutnya", html: ic("right"), onclick: () => openView(at + 1) });
        const title = h("b"), meta = h("small");
        const go = h("button", { class: "btn sm ghost", type: "button" }, "Buka proyek");
        go.addEventListener("click", () => openApp("project", { id: list[at].p.id }, { from: go }));
        const close = h("button", { class: "iconbtn", type: "button", "aria-label": "Tutup penampil", html: ic("x"), onclick: closeView });
        view = h("div", { class: "ph-view", role: "dialog", "aria-label": "Penampil foto" }, h("div", { class: "ph-stage" }, img, prev, next), h("div", { class: "ph-cap" }, title, meta, go, close));
        view.addEventListener("keydown", e => {
          if (e.key === "ArrowLeft") { e.preventDefault(); openView(at - 1); }
          if (e.key === "ArrowRight") { e.preventDefault(); openView(at + 1); }
        });
        parts = { img, title, meta };
        w.el.append(view);
        enter(view, [{ opacity: 0 }, { opacity: 1 }], 240);
        close.focus({ preventScroll: true });
      }
      const x = list[at];
      parts.img.src = pic(x.ph);
      parts.img.alt = `${x.p.title}, gambar ${x.k + 1}`;
      parts.title.textContent = x.p.title;
      parts.meta.textContent = `${at + 1} dari ${list.length} · ${x.p.year}`;
      if (!reduced) enter(parts.img, [{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: SOFT });
    }
    function closeView() {
      const v = view;
      view = null;
      if (!v) return;
      play(v, [{ opacity: 1 }, { opacity: 0 }], 180).then(() => v.remove());
      from?.focus({ preventScroll: true });
    }
    return { onEsc: () => { if (view) { closeView(); return true; } return false; } };
  }
});
