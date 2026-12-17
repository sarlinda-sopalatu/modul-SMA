// 1. MEMILIH ELEMEN DOM
const formTugas = document.querySelector("#form-tugas");
const inputTugas = document.querySelector("#input-tugas");
const daftarTugasEl = document.querySelector("#daftar-tugas");
const jumlahTugasEl = document.querySelector("#jumlah-tugas");

// 2. MENYIAPKAN ARRAY PENYIMPAN DATA TUGAS
let daftarTugas = [
  "Review materi HTML & CSS",
  "Latihan JavaScript Array"
];

// 3. FUNGSI RENDER: MENAMPILKAN ISI ARRAY KE HALAMAN HTML
function renderTugas() {
  // Kosongkan isi <ul> sebelum menggambar ulang agar tidak dobel
  daftarTugasEl.innerHTML = "";

  // Perbarui teks total jumlah tugas
  jumlahTugasEl.innerText = `Total: ${daftarTugas.length} tugas`;

  // Tampilkan pesan jika array kosong
  if (daftarTugas.length === 0) {
    daftarTugasEl.innerHTML = `<li class="empty-state">Belum ada tugas. Yuk tambah tugas baru!</li>`;
    return;
  }

  // Perulangan forEach untuk membuat elemen <li> setiap item array
  daftarTugas.forEach(function (tugas, index) {
    const li = document.createElement("li");
    li.classList.add("todo-item");

    const span = document.createElement("span");
    span.classList.add("todo-text");
    span.innerText = tugas;

    const btnHapus = document.createElement("button");
    btnHapus.classList.add("btn-hapus");
    btnHapus.innerText = "Hapus";

    // Event Listener saat tombol Hapus diklik
    btnHapus.addEventListener("click", function () {
      hapusTugas(index);
    });

    li.appendChild(span);
    li.appendChild(btnHapus);
    daftarTugasEl.appendChild(li);
  });
}

// 4. FUNGSI MENGHAPUS TUGAS DARI ARRAY
function hapusTugas(index) {
  daftarTugas.splice(index, 1); // Hapus 1 data pada posisi index tersebut
  renderTugas(); // Gambar ulang tampilan terbaru
}

// 5. EVENT LISTENER SAAT FORM DISUBMIT (KLIK TAMBAH / TEKAN ENTER)
formTugas.addEventListener("submit", function (event) {
  event.preventDefault(); // Cegah halaman refresh otomatis

  const teksBaru = inputTugas.value.trim(); // Hapus spasi berlebih di awal/akhir

  // Validasi agar tidak menambahkan tugas kosong
  if (teksBaru === "") {
    alert("Tuliskan nama tugas terlebih dahulu!");
    return;
  }

  // Masukkan tugas baru ke dalam Array
  daftarTugas.push(teksBaru);

  // Kosongkan kotak input & arahkan kursor kembali ke input
  inputTugas.value = "";
  inputTugas.focus();

  // Gambar ulang tampilan
  renderTugas();
});

// 6. JALANKAN RENDER PERTAMA KALI SAAT HALAMAN DIBUKA
renderTugas();