function celciusKeFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

function celciusKeKelvin(c) {
  return c + 273.15;
}

const suhuCelcius = Number(prompt("Masukkan suhu dalam Celcius (°C):"));

if (isNaN(suhuCelcius)) {
  alert("Input tidak valid! Harap masukkan angka.");
} else {
  const pilihan = prompt(
    "Pilih target konversi:\n" +
    "Ketik 1 untuk Fahrenheit (°F)\n" +
    "Ketik 2 untuk Kelvin (K)"
  );

  if (pilihan === "1") {
    const hasil = celciusKeFahrenheit(suhuCelcius);
    console.log(`${suhuCelcius}°C = ${hasil}°F`);
    alert(`Hasil Konversi: ${suhuCelcius}°C = ${hasil}°F`);
  } else if (pilihan === "2") {
    const hasil = celciusKeKelvin(suhuCelcius);
    console.log(`${suhuCelcius}°C = ${hasil} K`);
    alert(`Hasil Konversi: ${suhuCelcius}°C = ${hasil} K`);
  } else {
    alert("Pilihan tidak valid! Silakan refresh dan pilih 1 atau 2.");
  }
}