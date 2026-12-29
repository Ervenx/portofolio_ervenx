/* Semua isi website ada di file ini. Ganti teksnya, halaman web dan PDF ikut berubah.
   Teks dua bahasa ditulis { id: "...", en: "..." }. Teks yang sama di dua bahasa (nama, judul proyek) cukup ditulis biasa.
   Tanggal cukup ditulis dalam bahasa Indonesia ("Juli 2025 – sekarang"); versi Inggrisnya dibuat otomatis oleh lang.js. */
const DATA = {
  name: "Muhammad Bintang",
  city: "Jakarta, Indonesia",
  intro: "Pixel with Purpose, Design with Vision",
  email: "mhmmadbintang26@gmail.com",
  /* nomor WhatsApp sengaja tidak disimpan di sini: file ini terbuka untuk semua pengunjung (permintaan pemilik, 28 Des 2026) */
  /* CV yang diunduh dari aplikasi CV (file PDF dari pemilik, 28 Des 2026). Tampilan CV di web tetap dibuat dari data di file ini. */
  cvFile: "cv/CV_Muh_Bintang_Putra_Erfin.pdf",
  cvName: "CV_Muh Bintang Putra Erfin.pdf",
  /* portofolio versi PDF (semua karya), dibuat dari situs ini dengan npm run pdf (29 Des 2026). Tombolnya di jendela Karya dan aplikasi CV. */
  pdfFile: "cv/Portofolio_Muh_Bintang_Putra_Erfin.pdf",
  pdfName: "Portofolio_Muh Bintang Putra Erfin.pdf",

  /* peran yang berganti di Home. [peran, tanda: design | code | both] */
  roles: [["Graphic Designer", "design"], ["UI/UX Designer", "both"], ["Mobile & Web Developer", "code"]],

  /* [nama, link, nama akun yang ditampilkan] */
  socials: [
    ["Instagram", "https://www.instagram.com/bntngrv/", "@bntngrv"],
    ["LinkedIn", "https://www.linkedin.com/in/muhammad-bintang-/", "muhammad-bintang-"],
    ["GitHub", "https://github.com/Ervenx", "Ervenx"],
    ["Behance", "https://www.behance.net/muhammadbintang20", "muhammadbintang20"]
  ],

  /* photos: [foto utama, foto 2, foto 3 ...], nama file di folder proyek/ tanpa .webp. Foto 2 dan seterusnya boleh tidak ada.
     Proyek programming (v2): foto utama = sampul "nama-sampul", lalu foto lamanya.
     Tiap foto punya dua ukuran: nama.webp (1280px) dan nama-kecil.webp (640px).
     Foto utama "" berarti belum ada, jadi gambar grid dari "art" yang tampil. year dan url boleh "".
     url boleh berisi beberapa link: ["https://...", "https://..."].
     cats = kategori di Karya (29 Des 2026): "sosmed" (desain sosial media), "uiux", "code" (programming); boleh lebih dari satu.
     Tanpa cats: field design = sosmed, code = programming. Secant, InvenTrack, IR Lab juga masuk UI/UX karena desainnya dibuat sendiri. */
  projects: [
    { id: "gapaiskor", field: "design", art: "poster", title: "GapaiSkor", type: "Branding, poster, social media", year: "Desember 2024", tools: ["Canva"],
      role: { id: "Graphic designer freelance", en: "Freelance graphic designer" },
      desc: { id: "Konten visual untuk akun edukasi yang membahas beasiswa dan program belajar. Setiap bulan ada lebih dari 10 desain feed dan story yang dibuat dari brief klien.",
              en: "Visual content for an education account about scholarships and study programs. Every month I made more than 10 feed and story designs from the client's briefs." },
      did: { id: ["Desain feed dan story Instagram", "Poster acara", "Background Zoom untuk 5+ sesi dan workshop"],
             en: ["Instagram feed and story designs", "Event posters", "Zoom backgrounds for 5+ sessions and workshops"] },
      url: "https://www.instagram.com/gapaiskor/", photos: ["gapaiskor-1", "gapaiskor-2"] },
    { id: "gencar", field: "design", art: "moth", title: "Gencar Ksatria Petir ITPLN", type: "Branding, poster, social media", year: "Desember 2024", tools: ["Figma", "Canva"],
      role: { id: "Kepala departemen media dan desainer", en: "Head of the media department and designer" },
      desc: { id: "Identitas visual dan konten media sosial untuk organisasi Gencar Ksatria Petir di ITPLN. Sebagai kepala departemen media, aku memimpin tim sekaligus ikut mendesain.",
              en: "Visual identity and social media content for the Gencar Ksatria Petir organization at ITPLN. As head of the media department, I led the team and designed alongside it." },
      did: { id: ["Memimpin tim media", "Desain konten Instagram", "Poster dan materi branding"],
             en: ["Leading the media team", "Instagram content design", "Posters and branding materials"] },
      url: "https://www.instagram.com/gencar_ksatriapetir/", photos: ["gencar-1", "gencar-2"] },
    { id: "sandaran", field: "design", art: "cup", title: "Sandaran", type: "Social media", year: "Desember 2024", tools: ["Canva"],
      role: { id: "Graphic designer volunteer", en: "Volunteer graphic designer" },
      desc: { id: "Konten kampanye sosial untuk Sandaran, ruang kolaborasi yang didirikan Pertamina Foundation pada 2022. Fokusnya mendukung masa depan anak-anak Indonesia.",
              en: "Social campaign content for Sandaran, a collaboration space founded by Pertamina Foundation in 2022. Its focus is supporting the future of Indonesian children." },
      did: { id: ["Desain konten Instagram", "Visual kampanye sosial"], en: ["Instagram content design", "Social campaign visuals"] },
      url: "https://www.instagram.com/sandaran.official/", photos: ["sandaran-1", "sandaran-2"] },
    { id: "volunetic", field: "design", art: "tea", title: "Volunetic", type: "Branding, poster, social media", year: "Februari 2025", tools: ["Figma", "Canva"],
      role: { id: "Graphic designer dalam tim", en: "Graphic designer in a team" },
      desc: { id: "Proyek kuliah berupa aplikasi yang membantu relawan menemukan acara untuk diikuti. Aku merancang brand dan konten Instagram contoh untuk memperkenalkannya.",
              en: "A college project: an app that helps volunteers find events to join. I designed the brand and sample Instagram content to introduce it." },
      did: { id: ["Materi branding", "Poster", "Konten contoh untuk Instagram"], en: ["Branding materials", "Posters", "Sample Instagram content"] },
      url: "https://www.instagram.com/volunetic.id/", photos: ["volunetic-1", "volunetic-2"] },
    { id: "temudataku", field: "design", art: "poster", title: "TemuDataku", type: "Branding, poster, social media", year: "Maret 2025", tools: ["Figma", "Canva"],
      role: "Graphic designer intern",
      desc: { id: "Desain konten untuk startup edutech di bidang data science. Produknya membantu orang mengembangkan kemampuan untuk berkarier di industri teknologi.",
              en: "Content design for an edtech startup in data science. Its product helps people build the skills for a career in the tech industry." },
      did: { id: ["Desain konten Instagram", "Poster", "Materi branding"], en: ["Instagram content design", "Posters", "Branding materials"] },
      url: "https://www.instagram.com/temudataku/", photos: ["temudataku-1", "temudataku-2"] },
    { id: "hrdgenz", field: "design", art: "moth", title: "HRD Gen Z", type: "Branding, poster, social media", year: "Maret 2025", tools: ["Figma", "Canva"],
      role: "Graphic designer intern",
      desc: { id: "Konten Instagram seputar HR dan dunia kerja untuk Generasi Z. Tujuannya membantu mereka lebih siap membangun karier.",
              en: "Instagram content about HR and the world of work for Generation Z, to help them get ready to build their careers." },
      did: { id: ["Desain konten Instagram", "Poster", "Materi branding"], en: ["Instagram content design", "Posters", "Branding materials"] },
      url: "https://www.instagram.com/hrdgenz/", photos: ["hrdgenz-1", "hrdgenz-2"] },
    { id: "ldkm", field: "design", art: "poster", title: "LDKM HIMAKA VIRETA", type: "Branding, poster, social media", year: "Juli 2025", tools: ["Figma", "Canva"],
      role: { id: "Graphic designer dalam tim", en: "Graphic designer in a team" },
      desc: { id: "Desain publikasi untuk Latihan Dasar Kepemimpinan Mahasiswa HIMAKA, dari pengenalan logo sampai dokumentasi acara. Kampanye open recruitment-nya menarik lebih dari 100 pendaftar.",
              en: "Publication design for HIMAKA's student leadership training (LDKM), from the logo introduction to event documentation. Its open recruitment campaign drew more than 100 applicants." },
      did: { id: ["10+ desain feed dan story interaktif", "Konten filosofi logo dan struktur organisasi", "Kampanye open recruitment panitia dan peserta"],
             en: ["10+ interactive feed and story designs", "Logo philosophy and organization structure content", "Open recruitment campaign for committee and participants"] },
      url: "https://www.instagram.com/ldkmhimaka2026/", photos: ["ldkm-1", "ldkm-2"] },
    { id: "jenkevhye", field: "design", art: "tea", title: "Jenk Evhye", type: "Branding, poster, social media", year: "Oktober 2026", tools: ["Figma"],
      role: "Graphic designer",
      desc: { id: "Branding dan materi promosi untuk UMKM bakery milik keluarga, dikerjakan sendiri dari awal sampai akhir.",
              en: "Branding and promotional materials for a family-owned bakery business, handled on my own from start to finish." },
      did: { id: ["Materi branding", "Poster promosi", "Konten media sosial"], en: ["Branding materials", "Promotional posters", "Social media content"] },
      url: "", photos: ["jenkevhye-1", "jenkevhye-2"] },
    { id: "damelin", field: "design", art: "moth", title: "Damelin ID", type: "Social media", year: "November – Desember 2026", tools: ["Figma"],
      role: "Graphic designer intern",
      desc: { id: "Konten carousel Instagram tentang edukasi 3D printing dan promosi workshop public speaking. Dikerjakan dari brief tim konten dengan mengikuti panduan brand perusahaan.",
              en: "Instagram carousel content on 3D printing education and a public speaking workshop promotion, made from the content team's briefs while following the company's brand guidelines." },
      did: { id: ["Sekitar 10 slide carousel Instagram", "Penerapan panduan brand", "Revisi desain sampai siap terbit"],
             en: ["About 10 Instagram carousel slides", "Applying the brand guidelines", "Revising designs until ready to publish"] },
      url: ["https://www.instagram.com/growwithdamelin/", "https://www.instagram.com/damelin.id/"], photos: ["damelin-1", "damelin-2"] },
    /* UI/UX (29 Des 2026): teks dari pemilik. Foto: nama-1 sampul mockup laptop, nama-2 galeri layar */
    { id: "evoting", field: "design", cats: ["uiux"], art: "phone", title: "E-Voting Berbasis Blockchain", type: "UI design, landing page", year: "Agustus 2025", tools: ["Figma"],
      role: { id: "UI designer dalam tim", en: "UI designer in a team" },
      desc: { id: "Desain UI untuk Student Research Competition yang diadakan kampus. Sistemnya berupa e-voting berbasis blockchain yang dilengkapi Fraud Detection System, supaya setiap suara tercatat permanen dan kecurangan bisa dideteksi secara real-time.",
              en: "UI design for a Student Research Competition held by my campus. The system is a blockchain-based e-voting platform with a Fraud Detection System, so every vote is recorded permanently and fraud can be detected in real time." },
      did: { id: ["Landing page dan identitas visual kampanye", "Alur penggunaan dari login sampai memilih paslon", "Halaman profil tim dan FAQ"],
             en: ["Landing page and campaign visual identity", "User flow from login to choosing a candidate pair", "Team profile page and FAQ"] },
      url: "", photos: ["evoting-1", "evoting-2"] },
    { id: "autosign", field: "design", cats: ["uiux"], art: "dash", title: "AutoSign", type: "UI/UX design, dashboard", year: "Oktober 2025", tools: ["Figma"],
      role: "UI/UX designer",
      desc: { id: "Tugas akhir mata kuliah Proyek Teknologi Informasi. Desain dashboard untuk sistem tanda tangan dokumen otomatis, mulai dari unggah dokumen dan alur persetujuan sampai jadwal penandatanganan.",
              en: "The final project for the Information Technology Project course. A dashboard design for an automatic document signing system, from document upload and approval flows to signing schedules." },
      did: { id: ["Dashboard ringkasan status dokumen", "Monitor dan unggah dokumen", "Alur persetujuan dan jadwal tanda tangan", "Notifikasi tenggat dokumen"],
             en: ["Document status summary dashboard", "Document monitoring and upload", "Approval flows and signing schedules", "Document deadline notifications"] },
      url: "", photos: ["autosign-1", "autosign-2"] },
    { id: "bequest", field: "design", cats: ["uiux"], art: "dash", title: "Bequest", type: { id: "UI/UX design, studi kasus", en: "UI/UX design, case study" }, year: "Agustus 2026", tools: ["Figma"],
      role: "UI/UX designer",
      desc: { id: "Studi kasus UI/UX untuk platform warisan digital. Pengguna bisa mendata aset digitalnya, menunjuk wali yang dipercaya, dan mengatur apa yang terjadi pada tiap akun setelah mereka tiada. Ini proyek akhir UI/UX Design Bootcamp di Special Skill Indonesia, dirancang dengan metode Design Thinking.",
              en: "A UI/UX case study for a digital legacy platform. Users can list their digital assets, appoint trusted guardians, and decide what happens to each account after they pass away. It was the final project of the UI/UX Design Bootcamp at Special Skill Indonesia, designed with the Design Thinking method." },
      did: { id: ["Riset pengguna dengan Design Thinking, dari empathize sampai test", "Wireframe low-fidelity hingga desain high-fidelity", "Landing page dan alur pendaftaran aset digital", "Prototipe interaktif dan desain responsif"],
             en: ["User research with Design Thinking, from empathize to test", "Low-fidelity wireframes through high-fidelity design", "Landing page and digital asset registration flow", "Interactive prototype and responsive design"] },
      url: "", photos: ["bequest-1", "bequest-2"] },
    { id: "secant", field: "code", cats: ["code", "uiux"], art: "dash", title: "Secant App", type: "Web app", year: "Juni 2025", tools: ["HTML", "CSS", "JavaScript", "Python"],
      role: { id: "Full-stack developer dan UI designer", en: "Full-stack developer and UI designer" },
      desc: { id: "Tugas akhir mata kuliah Metode Numerik. Aplikasi web ini mencari akar persamaan dengan Metode Secant dari fungsi dan dua tebakan awal yang dimasukkan pengguna.",
              en: "The final project for the Numerical Methods course. This web app finds the root of an equation with the Secant Method, from a function and two initial guesses entered by the user." },
      did: { id: ["Input fungsi sendiri untuk dicari akarnya", "Input dua tebakan awal (x0 dan x1)", "Perhitungan dan visualisasi iterasi secara real-time"],
             en: ["Custom function input for root finding", "Two initial guesses (x0 and x1)", "Real-time calculation and visualization of the iterations"] },
      url: "", photos: ["secant-sampul", "secant-1", "secant-2"] },
    { id: "inventrack", field: "code", cats: ["code", "uiux"], art: "shop", title: "InvenTrack Pro", type: "Web app", year: "April 2026", tools: ["PHP", "MySQL", "Tailwind CSS", "Alpine.js"],
      role: "Full-stack developer",
      desc: { id: "Aplikasi web untuk mengelola inventaris organisasi. User mengajukan peminjaman atau pengambilan barang, admin menyetujui, dan statusnya terpantau secara real-time.",
              en: "A web app for managing an organization's inventory. Users request to borrow or take items, admins approve them, and the status is tracked in real time." },
      did: { id: ["Sistem peminjaman dan persetujuan admin", "Manajemen stok dan riwayat restock", "Dashboard statistik dan ekspor laporan"],
             en: ["Borrowing system with admin approval", "Stock management and restock history", "Statistics dashboard and report export"] },
      url: "https://inventrack-omega.vercel.app/", photos: ["inventrack-sampul", "inventrack-1", "inventrack-2"] },
    { id: "plta", field: "code", art: "dash", title: "PLTA Intelligence", type: "Web app", year: "Juni 2026", tools: ["React", "Three.js", "Tailwind CSS", "FastAPI"],
      role: "Full-stack developer",
      desc: { id: "Platform simulasi pembangkit listrik tenaga air berbasis digital twin. Operator bisa memprediksi daya listrik dan membaca risiko musim kering tanpa mengganggu bendungan aslinya.",
              en: "A digital twin simulation platform for a hydroelectric power plant. Operators can forecast power output and read dry-season risks without disturbing the real dam." },
      did: { id: ["Model 3D turbin yang interaktif", "Perhitungan dan proyeksi daya 6 bulan", "Simulasi risiko Monte Carlo", "Peringatan kondisi dan rekomendasi otomatis"],
             en: ["Interactive 3D turbine model", "Power calculation and 6-month projection", "Monte Carlo risk simulation", "Automatic condition alerts and recommendations"] },
      url: "https://plta-intelligence.vercel.app/", photos: ["plta-sampul", "plta-1", "plta-3"] },
    { id: "rectifier", field: "code", art: "dash", title: "Monitoring DC Rectifier", year: "Oktober 2026", tools: ["ESP32", "Arduino C++", "Cloudflare Workers", "JavaScript"],
      type: { id: "IoT dan web app", en: "IoT and web app" }, role: { id: "IoT dan full-stack developer", en: "IoT and full-stack developer" },
      desc: { id: "Sistem IoT untuk memantau tegangan, arus, daya, dan energi rectifier pada eksperimen elektrokoagulasi. Data terkirim ke dashboard tiap 10 detik dan tetap tersimpan di alat saat WiFi terputus.",
              en: "An IoT system that monitors a rectifier's voltage, current, power, and energy in electrocoagulation experiments. Data reaches the dashboard every 10 seconds and stays stored on the device when WiFi drops." },
      did: { id: ["Firmware ESP32 dan pembacaan sensor", "Dashboard pemantauan dan peringatan batas", "Kalibrasi sensor lewat web", "Riwayat sesi dan ekspor data"],
             en: ["ESP32 firmware and sensor readings", "Monitoring dashboard with limit alerts", "Sensor calibration from the web", "Session history and data export"] },
      url: "https://monitoring-rectifier.elektrokoagulasi.workers.dev/", photos: ["rectifier-sampul", "rectifier-1", "rectifier-2"] },
    { id: "temukembali", field: "code", art: "phone", title: "TemuKembali", type: "Web app", year: "Desember 2026", tools: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
      role: "Full-stack developer",
      desc: { id: "Sistem barang hilang dan temuan untuk Laboratorium Information Retrieval di Institut Teknologi PLN. Mahasiswa bisa mencari barang dan mengajukan klaim secara online, lalu asisten lab memverifikasinya sebelum barang diserahkan.",
              en: "A lost and found system for the Information Retrieval Laboratory at Institut Teknologi PLN. Students search for items and file claims online, then lab assistants verify them before the items are handed over." },
      did: { id: ["Katalog dan pencarian barang temuan", "Pencocokan otomatis dengan laporan kehilangan", "Verifikasi klaim kepemilikan", "Pencatatan serah terima dengan bukti foto"],
             en: ["Catalog and search of found items", "Automatic matching with lost item reports", "Ownership claim verification", "Handover records with photo proof"] },
      url: "https://temukembali-4hn1.vercel.app/", photos: ["temukembali-sampul", "temukembali-1", "temukembali-2"] },
    { id: "irlab", field: "code", cats: ["code", "uiux"], art: "game", title: "IR Lab Landing Page", type: "Landing page", year: "Desember 2026", tools: ["Laravel", "Tailwind CSS", "Alpine.js", "MySQL"],
      role: "Full-stack developer",
      desc: { id: "Website resmi Laboratorium Information Retrieval di Institut Teknologi PLN. Pengunjung bisa mengenal program lab, melihat karya anggotanya, dan belajar Python langsung di browser.",
              en: "The official website of the Information Retrieval Laboratory at Institut Teknologi PLN. Visitors can get to know the lab's programs, see its members' work, and learn Python right in the browser." },
      did: { id: ["Halaman profil, struktur, dan pencapaian lab", "Modul belajar dengan video, kuis, dan editor Python", "Dashboard admin untuk mengelola karya", "Deployment dengan Docker"],
             en: ["Lab profile, structure, and achievements pages", "Learning modules with videos, quizzes, and a Python editor", "Admin dashboard for managing works", "Deployment with Docker"] },
      url: "https://informationretrieval-itpln.site/", photos: ["irlab-sampul", "irlab-1", "irlab-2"] }
  ],

  /* nama harus sama persis dengan yang tertulis di "tools" tiap proyek, dan dengan kunci di logos.js.
     Di web hanya logonya yang tampil (Tech Stack); alat tanpa logo tampil sebagai tulisan namanya. Deskripsi dipakai PDF. */
  tools: [
    ["Figma", "design", { id: "Branding, poster, dan konten media sosial", en: "Branding, posters, and social media content" }],
    ["Canva", "design", { id: "Feed, story, dan poster", en: "Feeds, stories, and posters" }],
    ["PHP", "code", { id: "Logika server aplikasi web", en: "Server logic for web apps" }],
    ["Laravel", "code", { id: "Kerangka aplikasi web PHP", en: "PHP web app framework" }],
    ["MySQL", "code", { id: "Basis data relasional", en: "Relational database" }],
    ["Tailwind CSS", "code", { id: "Gaya antarmuka web", en: "Web interface styling" }],
    ["Alpine.js", "code", { id: "Interaksi ringan di halaman", en: "Light interactions on the page" }],
    ["HTML", "code", { id: "Struktur halaman web", en: "Web page structure" }],
    ["CSS", "code", { id: "Tampilan halaman web", en: "Web page styling" }],
    ["JavaScript", "code", { id: "Interaksi dan logika web", en: "Web interaction and logic" }],
    ["React", "code", { id: "Antarmuka aplikasi web", en: "Web app interfaces" }],
    ["Next.js", "code", { id: "Aplikasi web berbasis React", en: "React-based web apps" }],
    ["Three.js", "code", { id: "Adegan 3D di browser", en: "3D scenes in the browser" }],
    ["Python", "code", { id: "Logika server dan perhitungan", en: "Server logic and calculations" }],
    ["FastAPI", "code", { id: "API dengan Python", en: "APIs with Python" }],
    ["Supabase", "code", { id: "Backend di atas PostgreSQL", en: "Backend on top of PostgreSQL" }],
    ["PostgreSQL", "code", { id: "Basis data relasional", en: "Relational database" }],
    ["Cloudflare Workers", "code", { id: "Layanan server di jaringan Cloudflare", en: "Server functions on Cloudflare's network" }],
    ["ESP32", "code", { id: "Mikrokontroler dengan WiFi untuk IoT", en: "WiFi microcontroller for IoT" }],
    ["Arduino C++", "code", { id: "Firmware mikrokontroler", en: "Microcontroller firmware" }]
  ],

  /* TIDAK ditampilkan di web maupun PDF untuk sekarang (bagian Expertise dihapus), disimpan untuk nanti. Hanya bahasa Indonesia.
     kolom terakhir: id proyek untuk "Contoh karya", "" kalau belum ada */
  expertise: [
    ["Identitas visual", "design", "Logo, warna, huruf, dan aturan pakainya. Hasil akhirnya panduan yang bisa dipakai tim tanpa bertanya lagi.", "jenkevhye"],
    ["Ilustrasi dan motion", "design", "Gambar diam yang kemudian digerakkan: poster, animasi logo, dan video pendek untuk media sosial.", ""],
    ["Desain antarmuka", "both", "Dari alur pengguna sampai layar akhir di Figma. Karena saya juga menulis kodenya, desainnya realistis untuk dibangun.", ""],
    ["Pengembangan web", "code", "Website dan aplikasi web yang cepat, responsif, dan mudah dirawat.", "inventrack"],
    ["Interaksi dan 3D", "code", "Animasi, efek kursor, dan adegan 3D di browser, seperti bunga di halaman depan ini.", "plta"]
  ],

  /* dari terbaru. [nama, penerbit, waktu, bidang: design | code | both | "" (tanpa tanda), link ("" kalau tidak ada), foto]
     foto = nama file di sertifikat/ tanpa .webp (ada versi -kecil juga); aslinya di data-proyek/sertifikat/ */
  credentials: [
    ["UI/UX Design Intensive Bootcamp", "SpecialSkill", "Agustus 2026", "design", "https://sertifikat.specialskill.id/sertifikat/view/SSB64E027", "uiux-specialskill"],
    ["Build machine learning solutions using Azure Databricks", "Microsoft", "November 2025", "code", "https://learn.microsoft.com/en-us/users/MuhBintangPutraErfin-3846/achievements/NMZTLUUF", "azure-databricks"],
    ["Microsoft Office Specialist (Excel 2019)", "Microsoft", "Maret 2024", "code", "https://drive.google.com/file/d/1mWTgXSiyoF8p7sn9HSWOJR892FpdFweb/view", "mos-excel"],
    ["Basic English Education Standardization (BEES)", "Language Development Center Institut Teknologi PLN", "Februari 2024", "", "", "bees-ldc"]
  ],

  /* bagian Experience di web: sama dengan profil LinkedIn (urutan, jabatan, tempat, periode); deskripsi diringkas.
     [periode, jabatan, tempat, bidang: design | code | both, deskripsi, foto]
     foto (boleh tidak ada) = nama file di folder pengalaman/ tanpa .webp, dua ukuran seperti foto proyek (foto dari pemilik, 29 Des 2026) */
  experience: [
    ["September 2025 – sekarang", "Computer Lab Assistant", "Information Retrieval Laboratory", "code",
      { id: "Mengajar dan mendampingi praktikum, menyusun modul praktikum, serta merawat perangkat lunak dan perangkat keras lab tiap semester. Ikut menyelenggarakan workshop tahunan bersama asisten lain.",
        en: "Teaching and assisting practicum sessions, preparing practicum modules, and maintaining the lab's software and hardware every semester. Also helps run the annual workshop with the other assistants." }, "lab-ir"],
    ["Oktober – Desember 2026", "Graphic Design Intern", "Damelin.id", "design",
      { id: "Mendesain sekitar 10 slide carousel Instagram tentang edukasi 3D printing dan promosi workshop public speaking. Brief dari content writer dan social media specialist diolah sesuai panduan brand, lalu direvisi dari masukan mentor sampai siap terbit.",
        en: "Designed about 10 Instagram carousel slides on 3D printing education and a public speaking workshop promotion. Briefs from the content writer and social media specialist were turned into designs that follow the brand guidelines, then revised from mentor feedback until ready to publish." }],
    ["Februari 2026", "General Sub-Division Intern", "PLN Icon Plus", "both",
      { id: "Mendigitalkan dokumen perusahaan, mengelola inventaris kantor beserta permintaannya, dan ditunjuk sebagai batch leader yang menjadi penghubung antara mentor dan peserta magang.",
        en: "Digitized company documents, managed office inventory and its requests, and was appointed batch leader, the link between mentors and interns." }, "icon-plus"],
    ["November 2024 – Oktober 2025", "Human Resources Staff", "Himpunan Mahasiswa Teknik Informatika ITPLN", "both",
      { id: "Mengoordinasikan delegasi anggota ke acara internal kampus dan antarkampus, memimpin Pelita (program magang organisasi untuk angkatan baru), dan ikut menjalankan Diksar, LDKM, serta LKMM Pra-TD.",
        en: "Coordinated member delegations to internal and inter-campus events, led Pelita (the organization's internship program for new students), and helped run Diksar, LDKM, and LKMM Pra-TD." }, "psdm"],
    ["Maret – Juli 2025", "Graphic Design Intern", "TemuDataku", "design",
      { id: "Mendesain konten edukasi untuk Instagram, dan bersama tim kreatif mengembangkan ide serta menjaga desain tetap sesuai visi brand.",
        en: "Designed educational content for Instagram, and with the creative team developed ideas and kept the designs in line with the brand's vision." }],
    ["Maret – Juni 2025", "Graphic Design Intern", "HRD Gen Z", "design",
      { id: "Mendesain konten visual untuk Instagram, Facebook, dan Medium bersama praktisi HR, social media specialist, dan content writer, dengan mengikuti panduan brand.",
        en: "Designed visual content for Instagram, Facebook, and Medium with HR practitioners, a social media specialist, and content writers, following the brand guidelines." }],
    ["Desember 2024 – Januari 2025", "Graphic Designer", "gapaiskor", "design",
      { id: "Mendesain lebih dari 10 aset Instagram (feed dan story) per bulan dari brief kreatif, ditambah poster acara dan background Zoom untuk 5+ sesi dan workshop.",
        en: "Designed more than 10 Instagram assets (feed and story) per month from creative briefs, plus event posters and Zoom backgrounds for 5+ sessions and workshops." }],
    ["2023 – sekarang", { id: "S1 Informatika", en: "Bachelor of Computer Science" }, "Institut Teknologi PLN", "code",
      { id: "Mahasiswa Informatika semester 7, penerima beasiswa penuh Generasi Cahaya Pintar YBM PLN.",
        en: "Seventh-semester Informatics student and full scholarship recipient of Generasi Cahaya Pintar YBM PLN." }]
  ],

  /* PDF resume: dari CV pemilik (cvbintang.pdf), ditambah magang Damelin dan disesuaikan ke semester 7.
     Tulisan di antara ** ** dicetak tebal. Tiap entri: { when, title, place, city, points } */
  resume: {
    fullName: "Muh Bintang Putra Erfin",
    summary: {
      id: "Saya mahasiswa Informatika semester 7 di Institut Teknologi PLN yang makin tertarik pada **desain grafis**, **UI/UX**, serta **pengembangan aplikasi mobile dan web**. Sambil terus mendalami bidang-bidang ini, saya senang belajar dan mengasah kemampuan setiap hari. Saya menikmati pekerjaan saya, dan mengundang Anda melihat karya-karya saya.",
      en: "I am a seventh-semester Informatics student at Institut Teknologi PLN with a growing passion for **graphic design**, **UI/UX**, and **mobile and web development**. As I continue to explore these fields, I am eager to learn and develop my skills every day. I take great joy in my work and invite you to explore my creations."
    },
    work: [
      { when: "Oktober – Desember 2026", title: "Graphic Design Intern", place: "Damelin.id", city: "",
        points: { id: ["Mendesain sekitar **10 slide carousel Instagram** tentang edukasi 3D printing dan promosi workshop public speaking.", "Mengolah brief dari content writer dan social media specialist menjadi desain yang sesuai panduan brand.", "Merevisi desain dari masukan mentor sampai siap terbit."],
                  en: ["Designed about **10 Instagram carousel slides** on 3D printing education and a public speaking workshop promotion.", "Turned briefs from the content writer and social media specialist into designs that follow the brand guidelines.", "Revised designs based on mentor feedback until they were ready to publish."] } },
      { when: "September 2025 – sekarang", title: "Computer Lab Assistant", place: "Information Retrieval Laboratory", city: "Jakarta, Indonesia",
        points: { id: ["**Memandu sesi praktikum**, memberi arahan dan bantuan teknis kepada mahasiswa selama praktikum.", "**Menyusun modul pembelajaran** dan materi ajar untuk mata kuliah praktikum.", "**Mengelola dan mengatur infrastruktur lab**, termasuk memasang, memperbarui, dan memperbaiki perangkat keras serta perangkat lunak.", "**Melakukan dan membantu riset di lab**, berkontribusi pada studi teknis dan proyek akademik."],
                  en: ["**Facilitate practical laboratory sessions**, providing instructional guidance and technical support to students during practicums.", "**Develop and prepare comprehensive learning modules** and instructional materials for laboratory coursework.", "**Manage and configure laboratory infrastructure**, including the installation, updating, and troubleshooting of hardware systems and software applications.", "**Conduct and assist in laboratory-based research**, contributing to technical studies and academic projects."] } },
      { when: "Maret – Juli 2025", title: "Graphic Designer Intern", place: "TemuDataku", city: "Jakarta, Indonesia",
        points: { id: ["Berkolaborasi dengan tim untuk menciptakan ide baru bagi kampanye pemasaran.", "Memanfaatkan tipografi, warna, dan tata letak untuk memperjelas komunikasi visual dan pesan.", "Mendesain konten visual edukatif untuk Instagram untuk meningkatkan keterlibatan audiens dan berbagi pengetahuan.", "Berkomunikasi dengan tim kreatif untuk bertukar ide, menyempurnakan desain, dan menyelaraskannya dengan visi brand."],
                  en: ["Collaborated with team members to create innovative ideas for marketing campaigns.", "Utilized typography, color, and layout to enhance visual communication and message clarity.", "Designed educational visual content for Instagram to enhance audience engagement and knowledge sharing.", "Communicated effectively with the creative team to brainstorm ideas, refine designs, and align with the brand's vision."] } },
      { when: "Maret – Mei 2025", title: "Graphic Designer Intern", place: "HRD Gen Z", city: "Jakarta, Indonesia",
        points: { id: ["Berkolaborasi dengan tim desain untuk merancang dan mewujudkan desain visual berbagai proyek.", "Mendesain konten visual untuk beberapa platform, termasuk Instagram, Facebook, dan Medium, untuk memperkuat kehadiran dan keterlibatan brand.", "Bekerja sama dengan praktisi HR, social media specialist, dan content writer untuk membuat konten yang padu dan berdampak.", "Memastikan desain sesuai panduan brand dan menyampaikan pesan utama kepada target audiens."],
                  en: ["Collaborated with the design team to conceptualize and implement visual designs for various projects.", "Designed visual content for multiple platforms, including Instagram, Facebook, and Medium, to enhance brand presence and engagement.", "Collaborated with HR professionals, social media specialists, and content writers to create cohesive and impactful content.", "Ensured designs aligned with branding guidelines and effectively communicated key messages to the target audience."] } },
      { when: "Desember 2024 – Januari 2025", title: "Graphic Designer Freelance", place: "Gapaiskor", city: "Jakarta, Indonesia",
        points: { id: ["Mendesain **lebih dari 10 aset Instagram** (feed dan story) per bulan dari brief kreatif, ditambah poster acara dan background Zoom untuk 5+ sesi dan workshop.", "Berkolaborasi dengan tim desain untuk merancang dan mewujudkan desain visual berbagai proyek.", "Membantu mendesain dan memperbarui materi pemasaran, termasuk brosur, flyer, dan grafis media sosial.", "Memastikan desain sesuai panduan brand dan menyampaikan pesan utama kepada target audiens."],
                  en: ["Designed **more than 10 Instagram assets** (feed and story) per month from creative briefs, plus event posters and Zoom backgrounds for 5+ sessions and workshops.", "Collaborated with the design team to conceptualize and implement visual designs for various projects.", "Assisted in designing and updating marketing materials, including brochures, flyers, and social media graphics.", "Ensured designs aligned with branding guidelines and effectively communicated key messages to the target audience."] } },
      { when: "Agustus – Oktober 2024", title: "Graphic Designer Freelance", place: "YBMPLN UIT JBB", city: "Jakarta, Indonesia",
        points: { id: ["Membuat grafis digital, termasuk elemen website, template email, dan visual media sosial.", "Mengerjakan proyek untuk kebutuhan iklan dan informasi.", "Mendesain materi cetak seperti brosur, flyer, dan poster untuk kampanye pemasaran.", "Memanfaatkan tipografi, warna, dan tata letak untuk memperjelas komunikasi visual dan pesan."],
                  en: ["Produced digital graphics, including website elements, email templates, and social media visuals.", "Produced projects for advertising and informational purposes.", "Designed print materials such as brochures, flyers, and posters for marketing campaigns.", "Utilized typography, color, and layout to enhance visual communication and message clarity."] } },
      { when: "Agustus – Oktober 2022", title: "Web Development Intern", place: "Pusat Suaka Satwa Elang Jawa", city: "Bogor, Indonesia",
        points: { id: ["Menyiapkan hosting untuk tiap website dan menyelesaikan proses go-live dengan mengunggah situs ke akun hosting.", "Merawat website yang sudah ada dengan menelusuri error, memperbarui fitur, dan menyelesaikan masalah.", "Membangun tata letak sesuai kebutuhan klien dengan HTML5 dan CSS3.", "Memastikan kode sesuai standar HTML5, CSS3, JavaScript, dan PHP."],
                  en: ["Established hosting for each website and completed the go-live process by uploading sites to the host account.", "Maintained existing websites by troubleshooting errors, updating features, and resolving issues.", "Built layouts according to customer parameters using HTML5 and CSS3.", "Ensured compliance with coding standards such as HTML5, CSS3, JavaScript, and PHP."] } }
    ],
    org: [
      { when: "November 2025 – sekarang", title: { id: "Ketua Komisi 1", en: "Head of Commission 1" }, place: "DPH HIMAKA ITPLN", city: "Jakarta, Indonesia",
        points: { id: ["**Mengesahkan rencana anggaran biaya (RAB)** yang diajukan Badan Pengurus Harian (BPH) untuk periode berikutnya.", "**Mengawasi seluruh kegiatan organisasi** dan program yang dijalankan BPH HIMAKA ITPLN.", "**Mengawasi perilaku pengurus**, termasuk menegakkan tindakan disiplin dan sanksi, sekaligus **mengawasi inventaris dan aset organisasi**."],
                  en: ["**Ratify and approve the projected budget plan (RAB)** proposed by the Daily Management Board (BPH) for the upcoming tenure.", "**Oversee and monitor all organizational activities** and programs run by the HIMAKA ITPLN Daily Management Board.", "**Supervise board member conduct**, including enforcing disciplinary actions and sanctions, while exercising **oversight of organizational inventory and assets**."] } },
      { when: "November 2024 – Oktober 2025", title: { id: "Staf Departemen PSDM", en: "Staff of the PSDM Department" }, place: "BPH HIMAKA ITPLN", city: "Jakarta, Indonesia",
        points: { id: ["Membantu merancang program untuk mengasah kemampuan dan soft skill mahasiswa.", "Ikut menyelenggarakan open recruitment anggota baru.", "Membantu merencanakan dan menjalankan kegiatan seperti Leadership Camp, Pelatihan Organisasi, dan Coaching Clinic.", "Bertanggung jawab menyelenggarakan dan mengawasi **Pelita**, program magang untuk mahasiswa baru.", "Memfasilitasi mentoring dan pelatihan agar mahasiswa baru bisa beradaptasi dengan organisasi."],
                  en: ["Assist in designing programs to enhance students' skills and soft skills.", "Contribute to organizing the open recruitment of new members.", "Assist in planning and running activities such as Leadership Camp, Organizational Training, and Coaching Clinics.", "Responsible for organizing and overseeing **Pelita**, an internship program for new students.", "Facilitate mentorship and training sessions to help new students adapt to the organization."] } },
      { when: "Desember 2023 – sekarang", title: { id: "Koordinator Pilar Media", en: "Coordinator of Media Pilar" }, place: "BPH Gencar Ksatria Petir", city: "Jakarta, Indonesia",
        points: { id: ["Memimpin dan mengelola tim media agar pembuatan dan publikasi konten berjalan lancar.", "Menyusun dan menjalankan strategi konten yang sejalan dengan tujuan organisasi.", "Merencanakan dan menjadwalkan konten untuk media sosial dan platform digital lain.", "Mengawasi pembuatan materi promosi, infografis, dan konten multimedia.", "Bekerja sama dengan departemen lain untuk mendukung promosi dan kebutuhan media.", "Mengikuti tren terbaru media digital, desain, dan content marketing."],
                  en: ["Oversee and manage the media team to ensure smooth content creation and publication.", "Develop and implement a content strategy aligned with the organization's goals.", "Plan and schedule content for social media and other digital platforms.", "Supervise the creation of promotional materials, infographics, and multimedia content.", "Work closely with other departments to support promotional efforts and media needs.", "Stay updated with the latest trends in digital media, design, and content marketing."] } }
    ],
    education: [
      { when: "2023 – sekarang", title: { id: "S1 Informatika, semester 7", en: "Bachelor of Computer Science, 7th semester" }, place: "Institut Teknologi PLN", city: "",
        points: { id: ["IPK 3,7", "Penerima beasiswa penuh Generasi Cahaya Pintar YBM PLN"], en: ["GPA 3.7", "Full scholarship recipient, Generasi Cahaya Pintar YBM PLN"] } }
    ],
    skills: {
      id: ["Desain media sosial", "Desain UI/UX", "Pengembangan web", "Berpikir kreatif", "Perencanaan konten", "Kerja tim", "Pemecahan masalah"],
      en: ["Social media design", "UI/UX design", "Web development", "Creative thinking", "Content planning", "Teamwork", "Problem solving"]
    }
  }
};
