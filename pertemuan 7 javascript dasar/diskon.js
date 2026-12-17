function hitungPembayaran(totalBelanja, persenDiskon) {
  const potongan = totalBelanja * (persenDiskon / 100);
  return totalBelanja - potongan;
}

const namaPembeli = prompt("Masukkan nama pembeli:");
const totalBelanja = Number(prompt("Masukkan total belanja (Rp):"));

if (isNaN(totalBelanja) || totalBelanja <= 0) {
  console.log("Error: Masukkan nominal angka belanja yang valid!");
  alert("Nominal belanja tidak valid. Silakan refresh halaman.");
} else {
  let persenDiskon = 0;

  if (totalBelanja >= 500000) {
    persenDiskon = 20;
  } else if (totalBelanja >= 200000) {
    persenDiskon = 10;
  } else {
    persenDiskon = 0;
  }

  const totalBayar = hitungPembayaran(totalBelanja, persenDiskon);
  const hemat = totalBelanja - totalBayar;

  console.log("=== STRUK PEMBAYARAN TOKO ===");
  console.log(`Nama Pembeli  : ${namaPembeli}`);
  console.log(`Total Belanja : Rp ${totalBelanja}`);
  console.log(`Diskon        : ${persenDiskon}% (Hemat Rp ${hemat})`);
  console.log(`Total Bayar   : Rp ${totalBayar}`);
  console.log("=============================");

  alert(
    `Halo ${namaPembeli}!\n` +
    `Diskon Anda: ${persenDiskon}%\n` +
    `Total Bayar: Rp ${totalBayar}`
  );
}