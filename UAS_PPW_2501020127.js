// Isi nomor WhatsApp toko, format 628xxxxxxxxxx (tanpa + atau spasi)
const NOMOR_WA = "";

// ===== Pencarian & filter produk =====
const cari = document.getElementById("cari");
const tombol = document.querySelectorAll(".filter button");
const produk = document.querySelectorAll("article");
let kategori = "semua";

function tampilkan() {
  const kata = cari.value.trim().toLowerCase();
  let jumlah = 0;
  produk.forEach(p => {
    const nama = p.querySelector("h3").textContent.toLowerCase();
    const cocok = nama.includes(kata) &&
      (kategori === "semua" || p.dataset.kategori === kategori);
    p.hidden = !cocok;
    if (cocok) jumlah++;
  });
  document.getElementById("kosong").hidden = jumlah > 0;
}

cari.addEventListener("input", tampilkan);
tombol.forEach(b => b.addEventListener("click", () => {
  kategori = b.dataset.filter;
  tombol.forEach(t => {
    t.classList.toggle("aktif", t === b);
    t.setAttribute("aria-pressed", t === b);
  });
  tampilkan();
}));

// ===== Formulir kontak =====
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const status = document.getElementById("status");
  if (!NOMOR_WA) {
    status.textContent = "Pesan belum terkirim: nomor WhatsApp toko belum diisi.";
    return;
  }
  const teks = `Halo Pesisir!\nNama: ${d.get("nama")}\nEmail: ${d.get("email")}\nTopik: ${d.get("topik")}\nPesan: ${d.get("pesan")}`;
  window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`, "_blank");
  status.textContent = "WhatsApp dibuka. Tekan kirim di sana untuk mengirim pesan.";
});
