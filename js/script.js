// ===== Konfigurasi =====
const PERIODE = {
  all: [0, 12],
  Q1: [0, 3],
  Q2: [3, 6],
  Q3: [6, 9],
  Q4: [9, 12]
};

const WARNA = ["#6f4e37", "#c8915f", "#8a9a5b", "#d4a5a5"];

Chart.defaults.font.family = "'Plus Jakarta Sans', system-ui, sans-serif";
Chart.defaults.color = "#7a6b60";

let lineChart, barChart, pieChart;

// ===== Helper =====
const jumlah = (arr) => arr.reduce((a, b) => a + b, 0);
const rupiahJuta = (n) => "Rp " + n.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
const angka = (n) => n.toLocaleString("id-ID");

function potong(periode) {
  const [awal, akhir] = PERIODE[periode];
  const bulan = DATASET.bulan.slice(awal, akhir);

  const pendapatan = {};
  DATASET.kategori.forEach((k) => (pendapatan[k] = DATASET.pendapatan[k].slice(awal, akhir)));

  const pembayaran = {};
  Object.keys(DATASET.pembayaran).forEach((m) => (pembayaran[m] = DATASET.pembayaran[m].slice(awal, akhir)));

  const totalBulanan = bulan.map((_, i) =>
    DATASET.kategori.reduce((s, k) => s + pendapatan[k][i], 0)
  );

  return {
    bulan,
    pendapatan,
    pembayaran,
    totalBulanan,
    transaksi: DATASET.transaksi.slice(awal, akhir)
  };
}

// ===== KPI =====
function renderKPI(d) {
  const totalPendapatan = jumlah(d.totalBulanan);
  const totalTransaksi = jumlah(d.transaksi);
  const rataRata = (totalPendapatan * 1_000_000) / totalTransaksi;

  const perKategori = DATASET.kategori.map((k) => ({ k, v: jumlah(d.pendapatan[k]) }));
  const terlaris = perKategori.sort((a, b) => b.v - a.v)[0].k;

  document.getElementById("kpi-pendapatan").textContent = rupiahJuta(totalPendapatan);
  document.getElementById("kpi-transaksi").textContent = angka(totalTransaksi);
  document.getElementById("kpi-rata").textContent = "Rp " + angka(Math.round(rataRata));
  document.getElementById("kpi-terlaris").textContent = terlaris;
}

// ===== Line Chart =====
function renderLine(d) {
  const data = {
    labels: d.bulan,
    datasets: [
      {
        label: "Total Pendapatan (juta Rp)",
        data: d.totalBulanan.map((v) => +v.toFixed(1)),
        borderColor: WARNA[0],
        backgroundColor: "rgba(111, 78, 55, 0.12)",
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  if (lineChart) {
    lineChart.data = data;
    lineChart.update();
    return;
  }

  lineChart = new Chart(document.getElementById("lineChart"), {
    type: "line",
    data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => rupiahJuta(c.parsed.y) } }
      },
      scales: {
        y: { beginAtZero: false, grid: { color: "#efe8e1" } },
        x: { grid: { display: false } }
      }
    }
  });
}

// ===== Bar Chart =====
function renderBar(d) {
  const data = {
    labels: DATASET.kategori,
    datasets: [
      {
        label: "Pendapatan (juta Rp)",
        data: DATASET.kategori.map((k) => +jumlah(d.pendapatan[k]).toFixed(1)),
        backgroundColor: WARNA,
        borderRadius: 8,
        maxBarThickness: 60
      }
    ]
  };

  if (barChart) {
    barChart.data = data;
    barChart.update();
    return;
  }

  barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => rupiahJuta(c.parsed.y) } }
      },
      scales: {
        y: { beginAtZero: true, grid: { color: "#efe8e1" } },
        x: { grid: { display: false } }
      }
    }
  });
}

// ===== Pie Chart =====
function renderPie(d) {
  const metode = Object.keys(d.pembayaran);
  const data = {
    labels: metode,
    datasets: [
      {
        data: metode.map((m) => jumlah(d.pembayaran[m])),
        backgroundColor: WARNA,
        borderColor: "#fff",
        borderWidth: 2
      }
    ]
  };

  if (pieChart) {
    pieChart.data = data;
    pieChart.update();
    return;
  }

  pieChart = new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 14, padding: 14 } },
        tooltip: {
          callbacks: {
            label: (c) => {
              const total = jumlah(c.dataset.data);
              const persen = ((c.parsed / total) * 100).toFixed(1);
              return `${c.label}: ${angka(c.parsed)} transaksi (${persen}%)`;
            }
          }
        }
      }
    }
  });
}

// ===== Tabel =====
function renderTabel(d) {
  const thead = document.querySelector("#dataTable thead");
  const tbody = document.querySelector("#dataTable tbody");
  let tfoot = document.querySelector("#dataTable tfoot");
  if (!tfoot) {
    tfoot = document.createElement("tfoot");
    document.getElementById("dataTable").appendChild(tfoot);
  }

  thead.innerHTML =
    "<tr><th>Bulan</th>" +
    DATASET.kategori.map((k) => `<th>${k}</th>`).join("") +
    "<th>Total</th><th>Transaksi</th></tr>";

  tbody.innerHTML = d.bulan
    .map(
      (b, i) =>
        `<tr><td>${b}</td>` +
        DATASET.kategori.map((k) => `<td>${d.pendapatan[k][i].toFixed(1)}</td>`).join("") +
        `<td>${d.totalBulanan[i].toFixed(1)}</td><td>${angka(d.transaksi[i])}</td></tr>`
    )
    .join("");

  tfoot.innerHTML =
    "<tr><td>Total</td>" +
    DATASET.kategori.map((k) => `<td>${jumlah(d.pendapatan[k]).toFixed(1)}</td>`).join("") +
    `<td>${jumlah(d.totalBulanan).toFixed(1)}</td><td>${angka(jumlah(d.transaksi))}</td></tr>`;
}

// ===== Render semua =====
function render(periode) {
  const d = potong(periode);
  renderKPI(d);
  renderLine(d);
  renderBar(d);
  renderPie(d);
  renderTabel(d);
}

document.getElementById("periode").addEventListener("change", (e) => render(e.target.value));
render("all");
