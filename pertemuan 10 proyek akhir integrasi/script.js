// Key untuk penyimpanan di localStorage
const STORAGE_KEY = 'dompetku_data';

// State aplikasi
let transactions = [];
let currentFilter = 'all';

// Seleksi Elemen DOM
const balanceEl = document.getElementById('total-balance');
const incomeEl = document.getElementById('total-income');
const expenseEl = document.getElementById('total-expense');
const form = document.getElementById('transaction-form');
const descInput = document.getElementById('desc');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const listEl = document.getElementById('transaction-list');
const emptyStateEl = document.getElementById('empty-state');
const filterButtons = document.querySelectorAll('.filter-btn');

// 1. Format Angka ke Rupiah (Rp)
function formatRupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
}

// 2. Simpan Data ke localStorage
function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

// 3. Muat Data dari localStorage
function loadFromLocalStorage() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    transactions = JSON.parse(savedData);
  }
  updateUI();
}

// 4. Tambah Transaksi Baru
function addTransaction(e) {
  e.preventDefault(); // Mencegah reload halaman saat form disubmit

  const desc = descInput.value.trim();
  const amount = Number(amountInput.value); // Konversi string ke number
  const type = typeInput.value;

  if (!desc || isNaN(amount) || amount <= 0) {
    alert('Mohon masukkan keterangan dan nominal yang valid.');
    return;
  }

  const newTransaction = {
    id: Date.now(), // ID unik berbasis timestamp
    desc: desc,
    amount: amount,
    type: type,
    date: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  };

  // Tambahkan ke awal array agar transaksi terbaru muncul paling atas
  transactions.unshift(newTransaction);

  saveToLocalStorage();
  updateUI();
  form.reset();
  descInput.focus();
}

// 5. Hapus Transaksi berdasarkan ID
function deleteTransaction(id) {
  transactions = transactions.filter(item => item.id !== id);
  saveToLocalStorage();
  updateUI();
}

// 6. Hitung & Perbarui Ringkasan Saldo
function updateSummary() {
  const totalIncome = transactions
    .filter(item => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  balanceEl.textContent = formatRupiah(totalBalance);
  incomeEl.textContent = formatRupiah(totalIncome);
  expenseEl.textContent = formatRupiah(totalExpense);
}

// 7. Render Daftar Transaksi ke DOM sesuai Filter
function renderList() {
  listEl.innerHTML = '';

  const filteredData = transactions.filter(item => {
    if (currentFilter === 'all') return true;
    return item.type === currentFilter;
  });

  if (filteredData.length === 0) {
    emptyStateEl.style.display = 'block';
    return;
  }

  emptyStateEl.style.display = 'none';

  filteredData.forEach(item => {
    const li = document.createElement('li');
    li.className = `transaction-item ${item.type}`;

    const sign = item.type === 'income' ? '+' : '-';

    li.innerHTML = `
      <div class="item-info">
        <span class="item-desc">${item.desc}</span>
        <span class="item-date">${item.date || ''}</span>
      </div>
      <div class="item-right">
        <span class="item-amount">${sign} ${formatRupiah(item.amount)}</span>
        <button class="btn-delete" title="Hapus transaksi" aria-label="Hapus ${item.desc}">&times;</button>
      </div>
    `;

    // Pasang event listener untuk tombol hapus
    li.querySelector('.btn-delete').addEventListener('click', () => {
      deleteTransaction(item.id);
    });

    listEl.appendChild(li);
  });
}

// 8. Perbarui Seluruh Antarmuka
function updateUI() {
  updateSummary();
  renderList();
}

// 9. Event Listener untuk Form & Tombol Filter
form.addEventListener('submit', addTransaction);

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderList();
  });
});

// 10. Jalankan saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', loadFromLocalStorage);