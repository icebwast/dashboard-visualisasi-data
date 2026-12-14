# Dashboard Visualisasi Data – Penjualan Kedai Kopi 2025

Dashboard Tugas Visualisasi Data Pertemuan 14. Dashboard ini menampilkan data penjualan sebuah kedai kopi selama Januari–Desember 2025 dalam bentuk kartu ringkasan, grafik interaktif, dan tabel.

** Demo online:** https://dashboard-visualisasi-data-zeta.vercel.app/  
** Repository:** https://github.com/icebwast/dashboard-visualisasi-data

## Identitas

| | |
|---|---|
| Nama | Willyan Hyuga Pratama |
| NIM | 2211102129 |
| Kelas | S1IF-11-GAB-02 [AFF] |
| Mata Kuliah | Visualisasi Data |

## Teknologi

- **HTML5** – struktur halaman
- **CSS3** – tampilan dan layout responsif (CSS Grid + media query)
- **JavaScript (vanilla)** – olah data dan interaksi
- **Chart.js 4** – pembuatan grafik (dimuat lewat CDN)
- **GitHub** – penyimpanan source code
- **Vercel** – deployment

## Dataset

Dataset berupa data simulasi penjualan kedai kopi tahun 2025 (file `js/data.js`) yang berisi:

- Pendapatan bulanan (juta rupiah) untuk 4 kategori produk: Kopi, Non-Kopi, Makanan, Snack
- Jumlah transaksi per bulan
- Jumlah transaksi per metode pembayaran: QRIS, Tunai, Kartu Debit, E-Wallet

## Fitur

1. **Kartu ringkasan (KPI)** – total pendapatan, total transaksi, rata-rata nilai transaksi, dan kategori terlaris.
2. **Line Chart** – tren total pendapatan per bulan.
3. **Bar Chart** – perbandingan pendapatan antar kategori produk.
4. **Pie Chart** – proporsi transaksi berdasarkan metode pembayaran.
5. **Filter periode** – seluruh grafik, KPI, dan tabel berubah sesuai periode (setahun atau per kuartal).
6. **Tabel data** – rincian angka per bulan beserta totalnya.
7. **Responsif** – tampil baik di desktop, tablet, dan smartphone.

## Struktur Folder

```
dashboard-visualisasi-data/
├── index.html      # halaman utama
├── css/
│   └── style.css   # styling & responsif
├── js/
│   ├── data.js     # dataset
│   └── script.js   # logika grafik, KPI, tabel, filter
├── screenshot/     # screenshot tampilan dashboard
└── README.md
```

## Deployment

Proyek di-deploy ke **Vercel** dengan cara meng-import repository GitHub ini ke Vercel (Framework Preset: *Other*, tanpa build command).

## Screenshot

### Tampilan Desktop
![Desktop 1](screenshot/desktop-1.jpeg)

![Desktop 2](screenshot/desktop-2.jpeg)

### Tampilan Mobile
<p>
  <img src="screenshot/mobile-1.jpeg" width="250">
  <img src="screenshot/mobile-2.jpeg" width="250">
  <img src="screenshot/mobile-3.jpeg" width="250">
</p>