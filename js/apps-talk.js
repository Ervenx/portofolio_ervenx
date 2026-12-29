/* Aplikasi Terminal (perintah berbahasa Indonesia, alias Inggris) dan Chat (pesan disiapkan untuk email). */
import { h, D, C, EXP, CREDS, TOOLS, PROJECTS, city, firstName, norm, reduced, enter, wait, SPRING, mailLink, gmailLink, SOCIALS, cityTime, two } from "./core.js";
import { ic, APP_ICON } from "./icons.js";
import { registerApp, openApp } from "./desktop.js";
import { setTheme, theme } from "./ui.js";

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = (s, n) => esc(s) + " ".repeat(Math.max(1, n - String(s).length));

/* ---------- Terminal ---------- */
const CMD = [
  ["bantuan", ["help", "?"], "daftar perintah"],
  ["tentang", ["about", "whoami"], "siapa aku"],
  ["karya", ["work", "ls"], "daftar proyek (karya sosmed, karya uiux, karya kode)"],
  ["buka", ["open"], "buka proyek, misalnya: buka plta"],
  ["pengalaman", ["experience"], "riwayat pengalaman"],
  ["sertifikat", ["certs"], "daftar sertifikat"],
  ["alat", ["stack", "tools"], "alat yang kupakai"],
  ["kontak", ["contact"], "email dan sosial media"],
  ["cv", ["resume"], "buka CV"],
  ["tema", ["theme"], "ganti tema (tema gelap, tema terang)"],
  ["waktu", ["date", "time"], `jam di ${city}`],
  ["bersihkan", ["clear"], "bersihkan layar"],
  ["keluar", ["exit"], "tutup terminal"]
];
const resolve = c => (CMD.find(([n, a]) => n === c || a.includes(c)) || [])[0];
const PROMPT = "tamu@portofolio ~ %";

registerApp("terminal", {
  title: "Terminal", icon: "terminal", kind: "win", size: [760, 500], line: false,
  build(w) {
    w.setTitle("tamu — portofolio");
    /* prompt ikut di bawah keluaran terakhir, seperti terminal sungguhan */
    const log = h("div", { class: "term-log", role: "log", "aria-live": "polite" });
    const input = h("input", { id: "term-in", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Perintah terminal", enterkeyhint: "send" });
    const out = h("div", { class: "term-out" }, log, h("div", { class: "term-in" }, h("label", { for: "term-in" }, PROMPT), input));
    const chips = h("div", { class: "term-chips", role: "group", "aria-label": "Perintah cepat" });
    for (const c of ["bantuan", "tentang", "karya", "kontak", "cv", "tema"]) chips.append(h("button", { type: "button", onclick: () => { run(c); input.focus({ preventScroll: true }); } }, c));
    w.body.append(h("div", { class: "term" }, out, chips));
    w.body.addEventListener("click", e => { if (!e.target.closest("button, a, input") && !String(getSelection())) input.focus({ preventScroll: true }); });

    const line = (html, cls = "") => { log.append(h("div", { class: `tline ${cls}`, html })); out.scrollTop = out.scrollHeight; };
    const hist = [];
    let hi = 0;
    const ACT = {
      bantuan: () => CMD.forEach(([n, a, d]) => line(`<span class="t-cmd">${pad(n, 12)}</span><span class="t-dim">${esc(d)}${a.length ? ` · ${a.filter(x => x !== "?").join(", ")}` : ""}</span>`)),
      tentang: () => {
        line(`<span class="t-key">${esc(D.name)}</span>`);
        line(`${esc(C.hero.role)} dari ${esc(D.city)}.`);
        EXP.filter(e => e.now).forEach(e => line(`<span class="t-dim">sekarang</span>  ${esc(e.role)} <span class="t-dim">· ${esc(e.place)}</span>`));
      },
      karya: args => {
        const a = norm(args[0] || "");
        const cat = /^(ui|ux)/.test(a) ? "uiux" : /^(desain|design|sosmed|sosial|social)/.test(a) ? "sosmed" : /^(kode|code|programming|koding)/.test(a) ? "code" : "";
        const list = PROJECTS.filter(p => !cat || p.cats.includes(cat));
        list.forEach(p => line(`<span class="t-key">${pad(p.id, 13)}</span>${esc(p.title)} <span class="t-dim">· ${esc(p.year)}</span>`));
        line(`<span class="t-dim">${list.length} proyek. ketik</span> <span class="t-cmd">buka &lt;nama&gt;</span> <span class="t-dim">untuk membuka.</span>`);
      },
      buka: args => {
        const q = norm(args.join(" "));
        if (!q) return line(`<span class="t-dim">pakai: buka &lt;nama&gt;, misalnya</span> <span class="t-cmd">buka ${PROJECTS[0].id}</span>`);
        const p = PROJECTS.find(x => x.id === q) || PROJECTS.find(x => norm(x.title).includes(q) || x.id.includes(q));
        if (!p) return line(`<span class="t-err">proyek tidak ditemukan: ${esc(args.join(" "))}</span> <span class="t-dim">· lihat</span> <span class="t-cmd">karya</span>`);
        line(`<span class="t-ok">membuka ${esc(p.title)}…</span>`);
        openApp("project", { id: p.id }, { from: input });
      },
      pengalaman: () => EXP.forEach(e => line(`<span class="t-key">${esc(e.period)}</span>  ${esc(e.role)} <span class="t-dim">· ${esc(e.place)}</span>`)),
      sertifikat: () => CREDS.forEach(c => line(`${esc(c.name)} <span class="t-dim">· ${esc(c.issuer)}, ${esc(c.date)}</span>`)),
      alat: () => {
        line(`<span class="t-key">${pad("desain", 13)}</span>${esc(TOOLS.filter(t => t.field === "design").map(t => t.name).join(", "))}`);
        line(`<span class="t-key">${pad("programming", 13)}</span>${esc(TOOLS.filter(t => t.field === "code").map(t => t.name).join(", "))}`);
      },
      kontak: () => {
        line(`<span class="t-key">${pad("email", 11)}</span><a href="${esc(mailLink("Halo dari portofolio", ""))}">${esc(D.email)}</a>`);
        SOCIALS.forEach(([n, u, acc]) => line(`<span class="t-key">${pad(n.toLowerCase(), 11)}</span><a href="${esc(u)}" target="_blank" rel="noopener">${esc(acc || u)}</a>`));
      },
      cv: () => { line(`<span class="t-ok">membuka CV…</span>`); openApp("cv", {}, { from: input }); },
      tema: args => {
        const a = norm(args[0] || "");
        const t = /^(gelap|dark)/.test(a) ? "dark" : /^(terang|light)/.test(a) ? "light" : theme() === "dark" ? "light" : "dark";
        setTheme(t, input);
        line(`tema sekarang: <span class="t-key">${t === "dark" ? "gelap" : "terang"}</span>`);
      },
      waktu: () => { const t = cityTime(); line(`${esc(city)} <span class="t-key">${two(t.h)}:${two(t.m)}:${two(t.s)}</span> WIB`); },
      bersihkan: () => log.replaceChildren(),
      keluar: () => w.close()
    };
    function run(raw) {
      const text = raw.trim();
      line(`<span class="t-ok">${PROMPT}</span> ${esc(text)}`);
      if (!text) return;
      hist.push(text);
      hi = hist.length;
      const [c0, ...args] = text.split(/\s+/);
      const low = c0.toLowerCase();
      if (low === "sudo") return line(`<span class="t-err">sudo: izin ditolak. di sini kamu tamu.</span>`);
      const c = resolve(low);
      if (!c) return line(`<span class="t-err">perintah tidak dikenal: ${esc(c0)}</span> <span class="t-dim">· ketik</span> <span class="t-cmd">bantuan</span>`);
      ACT[c](args);
    }
    function complete() {
      const v = input.value.replace(/^\s+/, "");
      const parts = v.split(/\s+/);
      let opts = [], prefix = "";
      if (parts.length === 1) { opts = CMD.flatMap(([n, a]) => [n, ...a]).filter(n => n.length > 1 && n.startsWith(parts[0].toLowerCase())); }
      else if (resolve(parts[0].toLowerCase()) === "buka") { prefix = `${parts[0]} `; opts = PROJECTS.map(p => p.id).filter(id => id.startsWith((parts[1] || "").toLowerCase())); }
      if (opts.length === 1) input.value = `${prefix}${opts[0]} `;
      else if (opts.length > 1) line(`<span class="t-dim">${opts.map(esc).join("  ")}</span>`);
    }
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); run(input.value); input.value = ""; }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) input.value = hist[--hi]; }
      else if (e.key === "ArrowDown") { e.preventDefault(); if (hi < hist.length - 1) input.value = hist[++hi]; else { hi = hist.length; input.value = ""; } }
      else if (e.key === "Tab" && input.value.trim() && !e.shiftKey) { e.preventDefault(); complete(); }
      else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); log.replaceChildren(); }
    });
    line(`<span class="t-dim">Terminal portofolio ${esc(firstName)}. Ketik</span> <span class="t-cmd">bantuan</span> <span class="t-dim">untuk melihat perintah, atau pilih di bawah.</span>`);
    return { focusEl: () => input };
  }
});

/* ---------- Chat: obrolan singkat yang berakhir di email (aplikasi email atau Gmail) ---------- */
registerApp("chat", {
  title: "Chat", icon: "chat", kind: "win", size: [560, 680], barTitle: false,
  build(w) {
    const log = h("div", { class: "ct-log", role: "log", "aria-live": "polite" });
    const input = h("input", { type: "text", placeholder: C.chat.placeholder, "aria-label": "Tulis pesan", maxlength: "600", autocomplete: "off", enterkeyhint: "send" });
    const send = h("button", { class: "send-btn", type: "submit", "aria-label": "Kirim", disabled: true, html: ic("up") });
    const form = h("form", { class: "ct-bar" }, input, send);
    w.body.append(h("div", { class: "ct" },
      h("div", { class: "ct-head" }, h("img", { src: "foto/avatar.svg", alt: "", width: 52, height: 52 }), h("b", null, D.name), h("small", null, C.chat.status)),
      log, form));

    const S = { step: "start", topic: "", brief: "", name: "", extra: [], used: new Set(), quick: null, busy: false, act: null };
    const scroll = () => log.scrollTo({ top: log.scrollHeight, behavior: reduced ? "auto" : "smooth" });
    const pop = el => {
      log.append(el);
      if (!reduced) enter(el, [{ opacity: 0, transform: "translateY(8px) scale(.82)" }, { opacity: 1, transform: "none" }], { duration: 460, easing: SPRING });
      scroll();
      return el;
    };
    const me = t => pop(h("p", { class: "bub me" }, t));
    async function him(t) {
      const ty = pop(h("div", { class: "typing", "aria-hidden": "true" }, h("i"), h("i"), h("i")));
      await wait(reduced ? 200 : 480 + Math.min(900, t.length * 13));
      ty.remove();
      return pop(h("p", { class: "bub him" }, t));
    }
    const QUICK = ["work", "ask", "cv", "see"];
    function quick() {
      S.quick?.remove();
      const keys = QUICK.filter(k => !S.used.has(k) && !(S.step !== "start" && (k === "work" || k === "ask")));
      if (!keys.length) { S.quick = null; return; }
      S.quick = pop(h("div", { class: "quick", role: "group", "aria-label": "Pilihan balasan" }, ...keys.map(k => h("button", { type: "button", onclick: () => choose(k) }, C.chat.quick[k]))));
    }
    const doc = kind => {
      const cv = kind === "cv";
      const b = h("button", { class: "att doc", type: "button" }, h("span", { class: "ico", html: APP_ICON[cv ? "cv" : "work"] }), h("b", null, cv ? `CV ${D.name}` : "Karya"), h("small", null, cv ? "Buka, cetak, atau simpan sebagai PDF" : `${PROJECTS.length} proyek`));
      b.addEventListener("click", () => openApp(cv ? "cv" : "work", {}, { from: b }));
      return b;
    };
    const message = () => [C.chat.greet.replace("{pemilik}", firstName).replace("{nama}", S.name || "pengunjung"), S.topic ? C.chat.topic[S.topic] : "", S.brief, ...S.extra].filter(Boolean).join("\n");
    function refresh() {
      if (!S.act) return;
      const m = message();
      const subj = `Pesan dari ${S.name || "pengunjung"} lewat portofolio`;
      S.act.mail.href = mailLink(subj, m);
      S.act.gm.href = gmailLink(subj, m);
    }
    function actions() {
      const mail = h("a", { class: "btn sm", html: `${ic("mail")}<span>Kirim lewat email</span>` });
      const gm = h("a", { class: "btn sm ghost", target: "_blank", rel: "noopener", html: `<span>Buka di Gmail</span>${ic("ext")}` });
      S.act = { mail, gm };
      refresh();
      pop(h("div", { class: "actions" }, mail, gm));
      pop(h("p", { class: "ct-note" }, C.chat.note));
    }
    async function choose(k) {
      if (S.busy) return;
      S.busy = true;
      S.used.add(k);
      S.quick?.remove(); S.quick = null;
      me(C.chat.quick[k]);
      if (k === "work" || k === "ask") {
        S.topic = k;
        await him(k === "work" ? C.chat.askBrief : C.chat.askProject);
        S.step = "brief";
        input.focus({ preventScroll: true });
      } else {
        await him(k === "cv" ? C.chat.cv : C.chat.see);
        pop(doc(k === "cv" ? "cv" : "work"));
        quick();
      }
      S.busy = false;
    }
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const t = input.value.trim();
      if (!t || S.busy) return;
      input.value = ""; send.disabled = true;
      S.busy = true;
      S.quick?.remove(); S.quick = null;
      me(t);
      if (S.step === "start" || S.step === "brief") { S.brief = t; await him(C.chat.askName); S.step = "name"; }
      else if (S.step === "name") { S.name = t.slice(0, 60); await him(C.chat.ready.replace("{nama}", S.name)); actions(); S.step = "ready"; quick(); }
      else { S.extra.push(t); await him(C.chat.more); refresh(); }
      S.busy = false;
      input.focus({ preventScroll: true });
    });
    input.addEventListener("input", () => { send.disabled = !input.value.trim(); });

    (async () => {
      S.busy = true;
      for (const t of C.chat.hello) await him(t);
      S.busy = false;
      quick();
    })();
    return { focusEl: () => input };
  }
});
