/* Aplikasi Pengalaman, Sertifikat, Tech stack, Catatan, dan CV. Semua isi dari data.js. */
import { $, $$, h, D, C, EXP, CREDS, TOOLS, PROJECTS, CATS, FIELD, pic, expPic, logo, credIcon, reduced, enter, SOFT, frag, mailLink, gmailLink, SOCIALS, city, firstName } from "./core.js";
import { ic } from "./icons.js";
import { registerApp, openApp } from "./desktop.js";
import { zoom } from "./zoom.js";

const iconBtn = (icon, label, onclick) => h("button", { class: "iconbtn", type: "button", "aria-label": label, html: ic(icon), onclick });
const fade = el => { if (!reduced) enter(el, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 440, easing: SOFT }); };

/* ---------- Pengalaman: garis waktu mendatar ---------- */
registerApp("experience", {
  title: "Pengalaman", icon: "experience", kind: "win", size: [1000, 620], barTitle: false,
  build(w, params) {
    let at = params.i ?? 0;
    const top = h("div", { class: "ex-top" }, h("h3", null, "Pengalaman"),
      h("div", { class: "ex-nav" }, iconBtn("left", "Pengalaman sebelumnya", () => select(at - 1, true)), iconBtn("right", "Pengalaman berikutnya", () => select(at + 1, true))));
    const ol = h("ol");
    const btns = EXP.map((e, i) => {
      const b = h("button", { class: "yr", type: "button", "aria-label": `${e.role}, ${e.place}, ${e.period}` }, h("b", null, e.label), h("small", null, e.role));
      b.addEventListener("click", () => select(i));
      ol.append(h("li", null, b));
      return b;
    });
    const marker = h("span", { class: "marker", "aria-hidden": "true" });
    const tlx = h("div", { class: "tlx" }, h("div", { class: "tlx-in" }, ol, h("span", { class: "ticks", "aria-hidden": "true" }), marker));
    const det = h("div", { class: "ex-det", "aria-live": "polite" });
    w.body.append(h("div", { class: "ex" }, top, tlx, det));

    function select(i, keepFocus) {
      at = (i + EXP.length) % EXP.length;
      const e = EXP[at], b = btns[at];
      btns.forEach((x, k) => x.toggleAttribute("aria-current", k === at));
      marker.style.transform = `translateX(${b.offsetLeft}px)`;
      tlx.scrollTo({ left: b.offsetLeft - tlx.clientWidth / 2 + b.offsetWidth / 2, behavior: reduced ? "auto" : "smooth" });
      const meta = h("div", { class: "ex-meta" }, h("span", { class: "chip", html: `${ic("clock")}${e.period}` }), h("span", { class: "chip" }, FIELD[e.field] || FIELD[""]), e.now ? h("span", { class: "badge" }, "Masih berjalan") : null);
      const left = h("div", null, h("h4", null, e.role), h("p", { class: "place" }, e.place), meta, h("p", null, e.desc));
      det.replaceChildren(left);
      det.classList.toggle("solo", !e.photo && !e.project);
      if (e.photo) {
        /* foto kegiatan (29 Des 2026): tampil utuh, portrait atau landscape, tingginya dibatasi supaya muat di jendela; ketuk = perbesar */
        const alt = `Foto ${e.role}, ${e.place}`;
        const ph = h("button", { class: "ex-ph", type: "button", "aria-label": `Perbesar foto ${e.role}, ${e.place}` }, h("img", { src: expPic(e.photo, true), alt, decoding: "async" }));
        ph.addEventListener("click", () => zoom(w, expPic(e.photo), alt, ph));
        const side = h("div", { class: "ex-side" }, ph);
        if (e.project) side.append(h("button", { class: "ex-to", type: "button", html: `${ic("folder")}Lihat proyek ${e.project.title}`, onclick: ev => openApp("project", { id: e.project.id }, { from: ev.currentTarget }) }));
        det.append(side);
      } else if (e.project) {
        const pb = h("button", { class: "ex-pic", type: "button" }, h("img", { src: pic(e.project.photos[0], true), alt: "", decoding: "async" }), h("small", { html: `${ic("folder")}Lihat proyek ${e.project.title}` }));
        pb.addEventListener("click", () => openApp("project", { id: e.project.id }, { from: pb }));
        det.append(pb);
      }
      fade(det);
      if (keepFocus === true) b.focus({ preventScroll: true });
    }
    w.el.addEventListener("keydown", e => {
      if (e.target.closest("input, textarea")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); select(at + 1, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); select(at - 1, true); }
    });
    requestAnimationFrame(() => select(at));
    return { onParams: prm => { if (prm.i != null) select(prm.i); } };
  }
});

/* ---------- Sertifikat ---------- */
registerApp("credentials", {
  title: "Sertifikat", icon: "credentials", kind: "win", size: [1000, 600], barTitle: false,
  build(w, params) {
    let at = params.i ?? 0;
    const list = h("div", { class: "cr-list" }, h("h3", null, "Sertifikat"));
    const items = CREDS.map((c, i) => {
      const b = h("button", { class: "cr-item", type: "button" },
        credIcon(c), h("b", null, c.name), h("small", null, `${c.issuer} · ${c.date}`));
      b.addEventListener("click", () => select(i));
      list.append(b);
      return b;
    });
    const view = h("div", { class: "cr-view", "aria-live": "polite" });
    w.body.append(h("div", { class: "cr" }, list, view));
    const row = (k, v) => h("div", null, h("dt", null, k), h("dd", null, v));
    function select(i) {
      at = (i + CREDS.length) % CREDS.length;
      const c = CREDS[at];
      items.forEach((b, k) => b.toggleAttribute("aria-current", k === at));
      const shot = h("button", { class: "cr-pic", type: "button", "aria-label": `Perbesar sertifikat ${c.name}` }, h("img", { src: `sertifikat/${c.photo}-kecil.webp`, alt: `Sertifikat ${c.name}`, decoding: "async" }));
      shot.addEventListener("click", () => zoom(w, `sertifikat/${c.photo}.webp`, `Sertifikat ${c.name}`, shot));
      const info = h("div", { class: "cr-info" }, h("h4", null, c.name),
        h("dl", { class: "kv" }, row("Penerbit", c.issuer), row("Tanggal", c.date), row("Bidang", FIELD[c.field] || FIELD[""])),
        c.link ? h("a", { class: "btn sm", href: c.link, target: "_blank", rel: "noopener" }, "Lihat kredensial", frag(ic("ext"))) : null);
      view.replaceChildren(shot, info);
      fade(view);
    }
    select(at);
    return { onParams: prm => { if (prm.i != null) select(prm.i); } };
  }
});

/* ---------- Tech stack ---------- */
registerApp("stack", {
  title: "Tech stack", icon: "stack", kind: "win", size: [900, 640], barTitle: false,
  build(w, params) {
    let filter = "all", sel = params.tool || TOOLS[0].name;
    const seg = h("div", { class: "seg", role: "group", "aria-label": "Saring alat" });
    for (const [k, label] of [["all", "Semua"], ["design", "Desain"], ["code", "Programming"]]) {
      const b = h("button", { type: "button", "aria-pressed": String(k === filter) }, label);
      b.addEventListener("click", () => { filter = k; $$("button", seg).forEach(x => x.setAttribute("aria-pressed", String(x === b))); render(); });
      seg.append(b);
    }
    const grid = h("div", { class: "st-grid" });
    const det = h("div", { class: "st-det", "aria-live": "polite" });
    w.body.append(h("div", { class: "st" }, h("div", { class: "st-top" }, h("h3", null, "Tech stack"), seg), grid, det));
    function render() {
      const list = TOOLS.filter(t => filter === "all" || t.field === filter);
      grid.replaceChildren(...list.map(t => {
        const b = h("button", { class: "tk", type: "button", "aria-pressed": String(t.name === sel), dataset: { n: t.name } }, logo(t.name), h("span", null, t.name), h("small", null, `${t.projects.length} proyek`));
        b.addEventListener("click", () => select(t.name));
        return b;
      }));
      if (!reduced) $$(".tk", grid).forEach((b, i) => b.animate([{ opacity: 0, transform: "translateY(8px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: i * 22, easing: SOFT, fill: "backwards" }));
    }
    function select(name) {
      const t = TOOLS.find(x => x.name === name) || TOOLS[0];
      sel = t.name;
      if (filter !== "all" && t.field !== filter) { filter = "all"; $$("button", seg).forEach((x, i) => x.setAttribute("aria-pressed", String(i === 0))); render(); }
      $$(".tk", grid).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.n === sel)));
      det.replaceChildren(
        h("h4", null, logo(t.name), t.name),
        h("p", null, t.desc),
        t.projects.length ? h("div", { class: "chips" }, ...t.projects.map(p => h("button", { class: "chip", type: "button", onclick: e => openApp("project", { id: p.id }, { from: e.currentTarget }) }, p.title))) : null);
      fade(det);
    }
    render();
    select(sel);
    return { onParams: prm => { if (prm.tool) select(prm.tool); } };
  }
});

/* ---------- Catatan: fakta kecil dari data, plus satu catatan yang bisa ditulis pengunjung ---------- */
registerApp("notes", {
  title: "Catatan", icon: "notes", kind: "win", size: [900, 620], barTitle: false,
  build(w) {
    const now = EXP.filter(e => e.now);
    const used = [...TOOLS].sort((a, b) => b.projects.length - a.projects.length).slice(0, 3);
    /* jumlah per kategori; proyek yang masuk dua kategori disebut terpisah supaya angkanya tidak terkesan dobel */
    const perCat = CATS.map(c => `${PROJECTS.filter(p => p.cats.includes(c.key)).length} ${c.key === "uiux" ? c.label : c.label.toLowerCase()}`).join(", ");
    const multi = PROJECTS.filter(p => p.cats.length > 1).length;
    const note = (title, color, rot, ...body) => h("article", { class: "note", style: { "--nc": color, "--rot": `${rot}deg` } }, h("b", null, title), ...body);
    const p = t => h("p", null, t);
    const notes = [
      note("Sekarang", "#fff3a8", -1.6, ...now.map(e => p(`${e.role}, ${e.place}.`))),
      note("Paling sering kupakai", "#cdf3c9", 1.2, p(used.map(t => `${t.name} (${t.projects.length} proyek)`).join(", ") + ".")),
      note("Pegangan", "#ffd7e1", -.8, p(`${D.intro}.`)),
      note("Dalam angka", "#d3e8ff", 1.6, p(`${PROJECTS.length} proyek: ${perCat}${multi ? ` (${multi} proyek masuk dua kategori)` : ""}. ${EXP.length} pengalaman dan ${CREDS.length} sertifikat.`)),
      note("Kontak", "#e6dcff", -1.2, h("p", null, h("a", { href: mailLink("Halo dari portofolio", "") }, D.email.split("@")[0], h("wbr"), `@${D.email.split("@")[1]}`)),
        SOCIALS.length ? h("p", { class: "soc" }, ...SOCIALS.flatMap(([n, u], i) => [i ? " · " : null, h("a", { href: u, target: "_blank", rel: "noopener" }, n)])) : null)
    ];
    const ta = h("textarea", { id: "note-in", maxlength: "500", placeholder: "Tulis sesuatu untukku…", "aria-label": "Catatan untuk " + firstName });
    const send = h("button", { class: "btn", type: "button", disabled: true }, "Kirim lewat email");
    const gm = h("button", { class: "btn ghost", type: "button", disabled: true }, "Gmail");
    ta.addEventListener("input", () => { send.disabled = gm.disabled = !ta.value.trim(); });
    const subj = "Catatan dari portofolio";
    send.addEventListener("click", () => { const t = ta.value.trim(); if (t) location.href = mailLink(subj, t); });
    gm.addEventListener("click", () => { const t = ta.value.trim(); if (t) window.open(gmailLink(subj, t), "_blank", "noopener"); });
    const mine = h("article", { class: "note write", style: { "--nc": "#fff8d6", "--rot": "1deg" } }, h("label", { for: "note-in" }, h("b", null, "Catatan dari kamu")), ta, h("div", { class: "nt-act" }, send, gm), h("small", null, C.chat.note));
    const grid = h("div", { class: "nt-grid" }, ...notes, mine);
    w.body.append(h("div", { class: "nt" }, h("div", { class: "nt-top" }, h("h3", null, "Catatan"), h("p", null, "Hal kecil tentang aku. Kamu juga bisa meninggalkan satu.")), grid));
    if (!reduced) $$(".note", grid).forEach((n, i) => {
      const r = n.style.getPropertyValue("--rot") || "0deg";
      n.animate([{ opacity: 0, transform: `translateY(18px) rotate(${r}) scale(.94)` }, { opacity: 1, transform: `rotate(${r})` }], { duration: 560, delay: 60 + i * 60, easing: SOFT, fill: "backwards" });
    });
    return {};
  }
});

/* ---------- CV ---------- */
function cvSheet() {
  const rows = (items, fn) => items.map(fn);
  const row = (when, title, sub, text) => h("div", { class: "cv-row" }, h("span", { class: "when" }, when), h("div", null, h("b", null, title), sub ? h("span", null, ` · ${sub}`) : null, text ? h("p", null, text) : null));
  return h("div", { class: "cv-sheet" },
    h("div", { class: "cv-top" },
      h("img", { src: "foto/avatar.svg", alt: "", width: 78, height: 78 }),
      h("div", null, h("h3", null, D.name), h("p", null, `${C.hero.role} · ${D.city}`)),
      h("div", { class: "cv-act" })),
    h("h4", null, "Pengalaman"), ...rows(EXP, e => row(e.period, e.role, e.place, e.desc)),
    h("h4", null, "Proyek"), ...rows(PROJECTS, p => row(p.year, p.title, p.type, p.role)),
    h("h4", null, "Sertifikat"), ...rows(CREDS, c => row(c.date, c.name, c.issuer)),
    h("h4", null, "Alat"), h("div", { class: "cv-tools" }, ...TOOLS.map(t => h("span", { class: "chip" }, t.name))),
    h("h4", null, "Kontak"), h("div", { class: "cv-contact" },
      h("a", { href: mailLink("Halo dari portofolio", "") }, D.email),
      /* di kertas tautan tidak bisa diklik, jadi tampilkan alamatnya (Instagram cukup @akun) */
      ...SOCIALS.map(([n, u, acc]) => h("a", { href: u, target: "_blank", rel: "noopener" }, acc?.startsWith("@") ? `${n} ${acc}` : u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))),
      h("span", null, city)));
}
registerApp("cv", {
  title: "CV", label: "CV", icon: "cv", kind: "win", size: [880, 700],
  build(w) {
    const sheet = cvSheet();
    $(".cv-act", sheet).append(
      /* unduhan = PDF dari pemilik (data.js cvFile), bukan cetakan lembar ini */
      h("a", { class: "btn sm", href: D.cvFile, download: D.cvName }, frag(ic("download")), "Unduh CV"),
      D.pdfFile ? h("a", { class: "btn sm ghost", href: D.pdfFile, download: D.pdfName, title: "Unduh portofolio (PDF)" }, frag(ic("download")), "Portofolio") : "",
      h("a", { class: "btn sm ghost", href: mailLink("Halo dari portofolio", "") }, frag(ic("mail")), "Email"));
    w.body.append(h("div", { class: "cv" }, sheet));
    return {};
  }
});
