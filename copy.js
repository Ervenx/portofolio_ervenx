/* Teks khusus v2. Fakta (nama, kota, proyek, pengalaman, kontak) tetap diambil dari data.js.
   Di "about.p": %kota% = kota dari data.js, {b:kata} = kata tebal yang distabilo saat terbaca. */
const COPY = {
  /* pre-loader: nama depan dari data.js diketik, lalu label ini distabilo. pols = id proyek untuk polaroid */
  intro: {
    tag: "sosmed · UI/UX · web app",
    loading: "memuat",
    pols: ["hrdgenz", "temukembali", "jenkevhye", "plta"]
  },

  hero: {
    hello: "Hai, aku",
    /* kata abu-abu di awal baris 2 dan 3 */
    i: "Aku",
    and: "dan",
    /* kata kerja berganti. ikon = nama merek (logo aslinya, lihat MARK di icons.js dan logos.js) */
    states: [
      { mode: "design", verb: "desain", a: ["Instagram", "sosial media"], b: ["Figma", "UI/UX."] },
      { mode: "code", verb: "koding", a: ["React", "web app"], b: ["Tailwind CSS", "website."] }
    ],
    role: "Desain sosial media, UI/UX, dan web app",
    cta: "Lihat karya",
    say: "Sapa kapan aja",
    tags: ["#sosmed", "#uiux", "#webapp"],
    /* kanvas hero: polaroid proyek (id dari data.js; dikosongkan di revisi 3), sticky note, catatan tangan */
    pols: [],
    note: "semua di sini bisa digeser. coba deh!",
    me: "ini aku!"
  },

  /* kartu profil di bagian "tentang" (revisi 3). Nama lengkap dari data.js, nama panggilan distabilo.
     tags: [teks, bidang] ; bidang design = biru, both = abu, code = putih. Paragraf 2 dari "Desain antarmuka" di data.js */
  about: {
    hi: "Halo! Namaku",
    tags: [["Desain sosial media", "design"], ["UI/UX", "both"], ["Web app", "code"]],
    p: [
      "Aku tinggal di %kota%, kuliah Informatika di ITPLN. Aku ubah brief yang berantakan jadi {b:konten sosmed} dan {b:UI} yang rapi, dan ide jadi {b:web app} yang beneran jalan.",
      "Desainnya aku pegang {b:dari alur pengguna sampai layar akhir} di Figma. Karena aku juga nulis kodenya, desainnya {b:realistis untuk dibangun}. Ada proyek? {b:Ajak aku kerja sama!}"
    ],
    find: "Temukan aku!"
  },

  /* studi kasus di jendela proyek, ditulis sebagai obrolan */
  study: {
    what: "ini proyek apa?",
    did: "kamu ngerjain apa aja?",
    tools: "pakai alat apa?",
    link: "bisa dilihat di mana?",
    next: "lanjut ke"
  },

  chat: {
    hello: ["sekian dulu dari aku", "ada yang mau diobrolin?"],
    quick: {
      work: "Ajak kerja sama",
      ask: "Tanya soal proyek",
      cv: "Minta CV",
      see: "Lihat karya"
    },
    status: "balasan lewat email",
    askBrief: "boleh banget. ceritain singkat ya, proyeknya apa dan kapan dibutuhkan?",
    askProject: "boleh. tulis aja pertanyaanmu, sebut juga nama proyeknya ya.",
    askName: "oke, sudah kucatat. boleh tahu namamu?",
    ready: "makasih, {nama}! pesannya sudah kusiapkan. mau lanjut lewat mana?",
    more: "oke, kutambahkan ke pesannya.",
    cv: "ini CV-ku",
    see: "silakan, semuanya ada di folder ini",
    note: "Pesan baru terkirim setelah kamu menekan kirim di aplikasi email atau Gmail.",
    /* isi pesan yang disiapkan untuk email */
    greet: "Halo {pemilik}, aku {nama}.",
    topic: { work: "Aku mau ajak kerja sama.", ask: "Aku mau tanya soal proyek." },
    placeholder: "Tulis pesan…"
  }
};
