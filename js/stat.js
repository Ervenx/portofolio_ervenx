/* Statistik pengunjung (GoatCounter, tanpa cookie). Kunjungan halaman dicatat count.js di index.html;
   di sini proyek yang dibuka dan file yang diunduh, masing-masing sekali per kunjungan.
   Kalau count.js diblokir atau gagal dimuat, situs tetap jalan dan tidak ada yang dicatat. */
const sent = new Set();
const loaded = new Promise(ok => { if (document.readyState === "complete") ok(); else addEventListener("load", ok, { once: true }); });

export async function track(path, title) {
  if (sent.has(path)) return;
  sent.add(path);
  await loaded;
  try { window.goatcounter?.count?.({ path, title, event: true }); } catch (e) { /* penyimpanan browser diblokir */ }
}

export function initStat() {
  document.addEventListener("click", e => {
    const a = e.target.closest?.("a[download]");
    if (a) { const f = a.getAttribute("href").split("/").pop(); track(`unduh-${f.startsWith("CV") ? "cv" : "portofolio"}`, `Unduh: ${f}`); }
  });
}
