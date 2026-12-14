// Dataset: Penjualan Kedai Kopi 2025 (data simulasi untuk keperluan tugas)
// Pendapatan dalam juta rupiah, transaksi dalam jumlah struk.

const DATASET = {
  bulan: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],

  kategori: ["Kopi", "Non-Kopi", "Makanan", "Snack"],

  // pendapatan[kategori][indeks bulan]
  pendapatan: {
    "Kopi":     [42.5, 40.1, 45.8, 47.2, 50.3, 52.9, 55.4, 54.1, 51.7, 56.8, 58.2, 63.5],
    "Non-Kopi": [18.2, 17.5, 19.9, 21.4, 24.6, 26.1, 27.3, 26.8, 23.9, 22.7, 23.5, 27.9],
    "Makanan":  [25.4, 23.8, 26.1, 27.0, 28.5, 29.2, 30.8, 31.4, 29.6, 30.2, 31.9, 35.7],
    "Snack":    [ 9.8,  9.1, 10.4, 10.9, 11.6, 12.3, 12.8, 12.5, 11.9, 12.4, 13.1, 15.2]
  },

  // jumlah transaksi per bulan
  transaksi: [2150, 2010, 2290, 2380, 2560, 2690, 2810, 2770, 2600, 2720, 2830, 3120],

  // jumlah transaksi per metode pembayaran per bulan
  pembayaran: {
    "QRIS":         [ 980,  930, 1080, 1150, 1260, 1340, 1420, 1410, 1330, 1400, 1470, 1650],
    "Tunai":        [ 620,  560,  610,  600,  610,  620,  630,  610,  560,  560,  550,  580],
    "Kartu Debit":  [ 350,  330,  370,  380,  400,  410,  420,  410,  390,  410,  420,  460],
    "E-Wallet":     [ 200,  190,  230,  250,  290,  320,  340,  340,  320,  350,  390,  430]
  }
};
