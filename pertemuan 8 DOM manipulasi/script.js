// 1. MEMILIH ELEMEN DOM (document.querySelector)
const body = document.querySelector("body");
const btnTema = document.querySelector("#btn-tema");

const tampilanAngka = document.querySelector("#tampilan-angka");
const btnKurang = document.querySelector("#btn-kurang");
const btnReset = document.querySelector("#btn-reset");
const btnTambah = document.querySelector("#btn-tambah");

// 2. MENYIAPKAN DATA AWAL (STATE)
let angka = 0;

// 3. FUNGSI UNTUK MEMPERBARUI ANGKA & WARNA (innerText & classList)
function perbaruiTampilan() {
  // Mengubah teks angka di dalam HTML
  tampilanAngka.innerText = angka;

  // Reset class warna sebelumnya
  tampilanAngka.classList.remove("positif", "negatif");

  // Tambahkan class warna sesuai kondisi angka
  if (angka > 0) {
    tampilanAngka.classList.add("positif");
  } else if (angka < 0) {
    tampilanAngka.classList.add("negatif");
  }
}

// 4. EVENT UNTUK TOMBOL COUNTER
btnTambah.addEventListener("click", function () {
  angka = angka + 1;
  perbaruiTampilan();
});

btnKurang.addEventListener("click", function () {
  angka = angka - 1;
  perbaruiTampilan();
});

btnReset.addEventListener("click", function () {
  angka = 0;
  perbaruiTampilan();
});

// 5. EVENT UNTUK TOMBOL DARK MODE / LIGHT MODE (classList.toggle)
btnTema.addEventListener("click", function () {
  // Menambah class "dark-mode" jika belum ada, atau menghapusnya jika sudah ada
  body.classList.toggle("dark-mode");

  // Mengubah teks tombol menyesuaikan tema yang sedang aktif
  if (body.classList.contains("dark-mode")) {
    btnTema.innerText = "☀️ Light Mode";
  } else {
    btnTema.innerText = "🌙 Dark Mode";
  }
});