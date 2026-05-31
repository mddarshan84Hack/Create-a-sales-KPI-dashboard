// Sample sales data. The dashboard calculates every KPI and chart from this array.
const salesRecords = [
  { id: "SO-1001", date: "2026-01-04", region: "North", category: "Technology", customer: "Apex Retail", sales: 4280, profit: 910 },
  { id: "SO-1002", date: "2026-01-11", region: "South", category: "Furniture", customer: "Brightline Co.", sales: 3120, profit: 520 },
  { id: "SO-1003", date: "2026-01-22", region: "West", category: "Office Supplies", customer: "Northstar LLC", sales: 1840, profit: 360 },
  { id: "SO-1004", date: "2026-02-02", region: "East", category: "Technology", customer: "Orbit Systems", sales: 5260, profit: 1180 },
  { id: "SO-1005", date: "2026-02-09", region: "Central", category: "Furniture", customer: "Summit Works", sales: 2470, profit: 430 },
  { id: "SO-1006", date: "2026-02-18", region: "North", category: "Office Supplies", customer: "MetroMart", sales: 1690, profit: 340 },
  { id: "SO-1007", date: "2026-03-03", region: "South", category: "Technology", customer: "Harbor Group", sales: 6110, profit: 1290 },
  { id: "SO-1008", date: "2026-03-12", region: "West", category: "Furniture", customer: "Fieldstone Inc.", sales: 3840, profit: 690 },
  { id: "SO-1009", date: "2026-03-19", region: "East", category: "Office Supplies", customer: "Urban Edge", sales: 2210, profit: 480 },
  { id: "SO-1010", date: "2026-03-27", region: "Central", category: "Technology", customer: "Cobalt Partners", sales: 4740, profit: 990 },
  { id: "SO-1011", date: "2026-04-05", region: "North", category: "Furniture", customer: "Prairie Supply", sales: 2980, profit: 510 },
  { id: "SO-1012", date: "2026-04-14", region: "South", category: "Office Supplies", customer: "Vista Traders", sales: 1420, profit: 310 },
  { id: "SO-1013", date: "2026-04-21", region: "West", category: "Technology", customer: "Zenith Labs", sales: 6830, profit: 1470 },
  { id: "SO-1014", date: "2026-05-01", region: "East", category: "Furniture", customer: "Elm Street Co.", sales: 3350, profit: 620 },
  { id: "SO-1015", date: "2026-05-08", region: "Central", category: "Office Supplies", customer: "Vertex Office", sales: 1970, profit: 390 },
  { id: "SO-1016", date: "2026-05-16", region: "North", category: "Technology", customer: "BluePeak", sales: 7420, profit: 1640 },
  { id: "SO-1017", date: "2026-05-24", region: "South", category: "Furniture", customer: "Meridian Homes", sales: 4090, profit: 760 },
  { id: "SO-1018", date: "2026-06-02", region: "West", category: "Office Supplies", customer: "Acorn Stores", sales: 2560, profit: 530 },
  { id: "SO-1019", date: "2026-06-11", region: "East", category: "Technology", customer: "Pioneer Tech", sales: 5940, profit: 1230 },
  { id: "SO-1020", date: "2026-06-20", region: "Central", category: "Furniture", customer: "Foundry Goods", sales: 3710, profit: 670 },
  { id: "SO-1021", date: "2026-07-03", region: "North", category: "Office Supplies", customer: "Silverline", sales: 2180, profit: 450 },
  { id: "SO-1022", date: "2026-07-10", region: "South", category: "Technology", customer: "CloudNine", sales: 8110, profit: 1720 },
  { id: "SO-1023", date: "2026-07-17", region: "West", category: "Furniture", customer: "Oak & Pine", sales: 4520, profit: 840 },
  { id: "SO-1024", date: "2026-07-28", region: "East", category: "Office Supplies", customer: "Keystone Office", sales: 2390, profit: 490 },
  { id: "SO-1025", date: "2026-08-04", region: "Central", category: "Technology", customer: "Nexus Global", sales: 7060, profit: 1510 },
  { id: "SO-1026", date: "2026-08-13", region: "North", category: "Furniture", customer: "Cedar House", sales: 3880, profit: 710 },
  { id: "SO-1027", date: "2026-08-19", region: "South", category: "Office Supplies", customer: "PaperTrail", sales: 2040, profit: 420 },
  { id: "SO-1028", date: "2026-08-29", region: "West", category: "Technology", customer: "Astra Digital", sales: 8350, profit: 1810 },
  { id: "SO-1029", date: "2026-09-06", region: "East", category: "Furniture", customer: "Lumen Living", sales: 4670, profit: 880 },
  { id: "SO-1030", date: "2026-09-14", region: "Central", category: "Office Supplies", customer: "Daily Desk", sales: 2760, profit: 560 },
  { id: "SO-1031", date: "2026-09-23", region: "North", category: "Technology", customer: "SignalWorks", sales: 9020, profit: 1960 },
  { id: "SO-1032", date: "2026-10-02", region: "South", category: "Furniture", customer: "Grandview Co.", sales: 5170, profit: 940 },
  { id: "SO-1033", date: "2026-10-09", region: "West", category: "Office Supplies", customer: "StaplePoint", sales: 2930, profit: 610 },
  { id: "SO-1034", date: "2026-10-16", region: "East", category: "Technology", customer: "Vector Cloud", sales: 7890, profit: 1690 },
  { id: "SO-1035", date: "2026-10-25", region: "Central", category: "Furniture", customer: "Anchor Furnish", sales: 4360, profit: 790 },
  { id: "SO-1036", date: "2026-11-03", region: "North", category: "Office Supplies", customer: "Horizon Office", sales: 3180, profit: 650 },
  { id: "SO-1037", date: "2026-11-08", region: "South", category: "Technology", customer: "IronGate IT", sales: 9650, profit: 2110 },
  { id: "SO-1038", date: "2026-11-15", region: "West", category: "Furniture", customer: "Canyon Home", sales: 5490, profit: 1010 },
  { id: "SO-1039", date: "2026-11-22", region: "East", category: "Office Supplies", customer: "Clip & File", sales: 3350, profit: 690 },
  { id: "SO-1040", date: "2026-11-30", region: "Central", category: "Technology", customer: "Quantum Retail", sales: 8740, profit: 1880 },
  { id: "SO-1041", date: "2026-12-04", region: "North", category: "Furniture", customer: "Evergreen Spaces", sales: 6280, profit: 1150 },
  { id: "SO-1042", date: "2026-12-07", region: "South", category: "Office Supplies", customer: "InkHouse", sales: 3860, profit: 780 },
  { id: "SO-1043", date: "2026-12-10", region: "West", category: "Technology", customer: "Nova Circuit", sales: 10420, profit: 2290 },
  { id: "SO-1044", date: "2026-12-13", region: "East", category: "Furniture", customer: "Parkside Interiors", sales: 6740, profit: 1240 },
  { id: "SO-1045", date: "2026-12-16", region: "Central", category: "Office Supplies", customer: "SupplySphere", sales: 4320, profit: 870 },
  { id: "SO-1046", date: "2026-12-19", region: "North", category: "Technology", customer: "Helio Systems", sales: 11280, profit: 2480 },
  { id: "SO-1047", date: "2026-12-21", region: "South", category: "Furniture", customer: "Riverbend Home", sales: 7190, profit: 1320 },
  { id: "SO-1048", date: "2026-12-24", region: "West", category: "Office Supplies", customer: "Prime Desk", sales: 4690, profit: 930 },
  { id: "SO-1049", date: "2026-12-27", region: "East", category: "Technology", customer: "BrightGrid", sales: 12140, profit: 2690 },
  { id: "SO-1050", date: "2026-12-30", region: "Central", category: "Furniture", customer: "Stonebridge Co.", sales: 7610, profit: 1390 }
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const chartColors = ["#2563eb", "#059669", "#d97706", "#e11d48", "#7c3aed"];

// Keep generated table content safe if sample values are edited later.
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Sum a numeric field for the provided records.
function sumByField(records, field) {
  return records.reduce((total, record) => total + record[field], 0);
}

// Group records by a derived key and return the summed sales values.
function groupSalesBy(records, getKey) {
  return records.reduce((groups, record) => {
    const key = getKey(record);
    groups[key] = (groups[key] || 0) + record.sales;
    return groups;
  }, {});
}

// Update the top KPI cards from the same source data used by the charts and table.
function updateKpis() {
  const totalSales = sumByField(salesRecords, "sales");
  const totalProfit = sumByField(salesRecords, "profit");
  const totalOrders = salesRecords.length;
  const averageOrderValue = totalSales / totalOrders;

  document.getElementById("totalSales").textContent = currencyFormatter.format(totalSales);
  document.getElementById("totalOrders").textContent = totalOrders.toLocaleString("en-US");
  document.getElementById("totalProfit").textContent = currencyFormatter.format(totalProfit);
  document.getElementById("averageOrderValue").textContent = currencyFormatter.format(averageOrderValue);
}

// Render all 50 sample records in the sales data table.
function renderSalesTable() {
  const tableBody = document.getElementById("salesTableBody");

  tableBody.innerHTML = salesRecords
    .map((record) => `
      <tr>
        <td>${escapeHtml(record.id)}</td>
        <td>${escapeHtml(record.date)}</td>
        <td>${escapeHtml(record.region)}</td>
        <td>${escapeHtml(record.category)}</td>
        <td>${escapeHtml(record.customer)}</td>
        <td>${currencyFormatter.format(record.sales)}</td>
        <td>${currencyFormatter.format(record.profit)}</td>
      </tr>
    `)
    .join("");
}

// Build the monthly revenue trend line chart.
function renderMonthlySalesChart() {
  const monthlySales = Array(12).fill(0);

  salesRecords.forEach((record) => {
    const monthIndex = new Date(record.date).getMonth();
    monthlySales[monthIndex] += record.sales;
  });

  new Chart(document.getElementById("monthlySalesChart"), {
    type: "line",
    data: {
      labels: monthLabels,
      datasets: [{
        label: "Sales",
        data: monthlySales,
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.14)",
        borderWidth: 3,
        fill: true,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#2563eb",
        pointBorderWidth: 3,
        pointRadius: 4,
        tension: 0.35
      }]
    },
    options: getChartOptions("Monthly Sales")
  });
}

// Build the category comparison bar chart.
function renderCategorySalesChart() {
  const salesByCategory = groupSalesBy(salesRecords, (record) => record.category);

  new Chart(document.getElementById("categorySalesChart"), {
    type: "bar",
    data: {
      labels: Object.keys(salesByCategory),
      datasets: [{
        label: "Sales",
        data: Object.values(salesByCategory),
        backgroundColor: chartColors.slice(0, 3),
        borderRadius: 6,
        maxBarThickness: 54
      }]
    },
    options: getChartOptions("Sales by Category")
  });
}

// Build the regional revenue distribution pie chart.
function renderRegionalSalesChart() {
  const salesByRegion = groupSalesBy(salesRecords, (record) => record.region);

  new Chart(document.getElementById("regionalSalesChart"), {
    type: "pie",
    data: {
      labels: Object.keys(salesByRegion),
      datasets: [{
        data: Object.values(salesByRegion),
        backgroundColor: chartColors,
        borderColor: "#ffffff",
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            boxWidth: 14,
            color: "#344054",
            font: { family: "Inter", weight: "600" }
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.label}: ${currencyFormatter.format(context.parsed)}`
          }
        }
      }
    }
  });
}

// Shared options keep the line and bar charts visually consistent.
function getChartOptions(title) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => `${title}: ${currencyFormatter.format(context.parsed.y)}`
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: "#667085",
          font: { family: "Inter", weight: "600" }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#e8eef7"
        },
        ticks: {
          color: "#667085",
          callback: (value) => currencyFormatter.format(value),
          font: { family: "Inter" }
        }
      }
    }
  };
}

function initializeDashboard() {
  updateKpis();
  renderSalesTable();

  if (typeof Chart === "undefined") {
    console.error("Chart.js did not load. Check the CDN script in index.html.");
    return;
  }

  renderMonthlySalesChart();
  renderCategorySalesChart();
  renderRegionalSalesChart();
}

document.addEventListener("DOMContentLoaded", initializeDashboard);
