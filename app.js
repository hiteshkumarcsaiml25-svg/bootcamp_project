/**
 * VOYX Pro Sales & Revenue Dashboard - Creative Logic & Multi-Theme System
 */

// Global State
const state = {
  apiKey: "sb_publishable_c-9Dar23VeTsLXo9_rrUkg_lJwJW3Ax",
  url: localStorage.getItem("voyx_supabase_url") || "",
  supabaseClient: null,
  currentTheme: localStorage.getItem("voyx_theme") || "light",
  activeTab: "dashboard",
  chartPeriod: "all",
  
  // Rep Initials Map
  avatarMap: {
    "Faizan": "FZ",
    "Talha": "TL",
    "Nidhi": "ND",
    "Bhageshri": "BG",
    "Sanika": "SN",
    "Prabhat": "PB",
    "Farooq": "FR"
  },
  
  // Data State
  leaderboard: [
    { rank: 1, rep: "Faizan", dayVal: 7, dayRev: "₹4.7", mtd: 240, mtdRev: "₹223.8K", arpu: "₹932", target: 120, goal: 200, pvMonth: 3 },
    { rank: 2, rep: "Talha", dayVal: 0, dayRev: null, mtd: 188, mtdRev: "₹162.0K", arpu: "₹862", target: 94, goal: 200, pvMonth: 1 },
    { rank: 3, rep: "Nidhi", dayVal: 6, dayRev: "₹4.6", mtd: 162, mtdRev: "₹135.5K", arpu: "₹837", target: 81, goal: 200, pvMonth: 4 },
    { rank: 4, rep: "Bhageshri", dayVal: 0, dayRev: null, mtd: 136, mtdRev: "₹108.1K", arpu: "₹795", target: 68, goal: 200, pvMonth: 1 },
    { rank: 5, rep: "Sanika", dayVal: 7, dayRev: "₹0.7", mtd: 128, mtdRev: "₹117.4K", arpu: "₹918", target: 64, goal: 200, pvMonth: 1 },
    { rank: 6, rep: "Prabhat", dayVal: 1, dayRev: "₹0.8", mtd: 121, mtdRev: "₹119.6K", arpu: "₹989", target: 61, goal: 200, pvMonth: 2 },
    { rank: 7, rep: "Farooq", dayVal: 0, dayRev: null, mtd: 25, mtdRev: "₹22.4K", arpu: "₹897", target: 13, goal: 200, pvMonth: 0 }
  ],
  
  destinations: [
    { name: "Thailand [True]", count: 328 },
    { name: "Thailand", count: 314 },
    { name: "Singapore, Malaysia", count: 53 },
    { name: "Vietnam", count: 52 },
    { name: "Singapore, Malaysia, Thailand...", count: 22 },
    { name: "Singapore, Malaysia, Indonesia...", count: 21 },
    { name: "Vietnamobile", count: 19 }
  ],
  
  dailySummary: {
    labels: ['01-06', '02-06', '03-06', '04-06', '05-06', '06-06', '07-06', '08-06', '09-06', '10-06', '11-06', '12-06', '13-06', '14-06', '15-06', '16-06', '17-06', '18-06', '19-06', '20-06', '21-06', '22-06', '23-06', '24-06', '25-06', '26-06', '27-06', '28-06', '29-06', '30-06'],
    data: [36, 44, 35, 48, 30, 56, 41, 39, 24, 41, 23, 27, 29, 31, 33, 23, 43, 38, 41, 28, 35, 23, 39, 28, 37, 21, 21, 24, 21, 21]
  },
  
  monthlySummary: {
    labels: ['Nov 25', 'Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26'],
    data: [15, 210, 340, 430, 530, 680, 950, 1024]
  },

  charts: {
    daily: null,
    monthly: null
  }
};

// DOM Elements
const elements = {
  leaderboardTbody: document.getElementById('leaderboard-tbody'),
  destinationsList: document.getElementById('destinations-list'),
  searchRepInput: document.getElementById('input-search-rep'),
  btnDownloadCsv: document.getElementById('btn-download-csv'),
  btnRefreshData: document.getElementById('btn-refresh-data'),
  
  // Views
  viewDashboard: document.getElementById('view-dashboard'),
  viewWallet: document.getElementById('view-wallet'),
  btnTabDashboard: document.getElementById('btn-tab-dashboard'),
  btnTabWallet: document.getElementById('btn-tab-wallet'),
  
  // Theme elements
  btnThemeToggle: document.getElementById('btn-theme-toggle'),
  themeMenu: document.getElementById('theme-menu'),
  themeLabel: document.getElementById('theme-label'),
  quickThemeDots: document.querySelectorAll('.theme-dot'),
  
  // Modal elements
  btnSupabaseModal: document.getElementById('btn-supabase-modal'),
  supabaseModal: document.getElementById('supabase-modal'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  inputSupabaseUrl: document.getElementById('input-supabase-url'),
  inputSupabaseKey: document.getElementById('input-supabase-key'),
  btnModalTest: document.getElementById('btn-modal-test'),
  btnModalSave: document.getElementById('btn-modal-save'),
  statusOutput: document.getElementById('supabase-status-output'),
  
  // Banner Elements
  bannerSupabaseUrl: document.getElementById('banner-supabase-url'),
  btnBannerConnect: document.getElementById('btn-banner-connect'),
  
  toastContainer: document.getElementById('toast-container')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  if (elements.bannerSupabaseUrl && state.url) {
    elements.bannerSupabaseUrl.value = state.url;
    elements.inputSupabaseUrl.value = state.url;
  }
  initTheme();
  initSupabaseClient();
  renderLeaderboard();
  renderDestinations();
  renderCharts();
  bindEvents();
});

/* --------------------------------------------------------------------------
   THEME SWITCHING LOGIC (8 DISTINCT PALETTES)
   -------------------------------------------------------------------------- */
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.currentTheme);
  updateThemeUI(state.currentTheme);
}

function updateThemeUI(themeKey) {
  const themeNames = {
    light: "Voyx Light",
    dark: "Obsidian Dark",
    cyber: "Cyber Neon",
    sunset: "Sunset Coral",
    emerald: "Emerald Luxe",
    sapphire: "Midnight Sapphire",
    synth: "Synthwave 80s",
    frost: "Nordic Frost"
  };
  elements.themeLabel.textContent = themeNames[themeKey] || "Voyx Light";
  
  // Highlight quick theme dots
  elements.quickThemeDots.forEach(dot => {
    if (dot.dataset.theme === themeKey) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function setTheme(themeKey) {
  state.currentTheme = themeKey;
  localStorage.setItem('voyx_theme', themeKey);
  document.documentElement.setAttribute('data-theme', themeKey);
  updateThemeUI(themeKey);
  elements.themeMenu.classList.remove('show');
  
  // Re-render charts with active theme colors
  setTimeout(() => renderCharts(), 50);
  
  showToast(`Aesthetic Theme: ${elements.themeLabel.textContent}`);
}

/* --------------------------------------------------------------------------
   TAB & VIEW SWITCHING LOGIC
   -------------------------------------------------------------------------- */
function switchTab(tabName) {
  state.activeTab = tabName;
  if (tabName === 'dashboard') {
    elements.btnTabDashboard.classList.add('active');
    elements.btnTabWallet.classList.remove('active');
    elements.viewDashboard.classList.remove('hidden');
    elements.viewWallet.classList.add('hidden');
  } else if (tabName === 'wallet') {
    elements.btnTabWallet.classList.add('active');
    elements.btnTabDashboard.classList.remove('active');
    elements.viewWallet.classList.remove('hidden');
    elements.viewDashboard.classList.add('hidden');
  }
}

/* --------------------------------------------------------------------------
   SUPABASE INTEGRATION LOGIC
   -------------------------------------------------------------------------- */
function initSupabaseClient() {
  if (window.supabase && state.url && state.apiKey) {
    try {
      state.supabaseClient = window.supabase.createClient(state.url, state.apiKey);
      console.log('Supabase initialized successfully:', state.url);
    } catch (err) {
      console.warn('Supabase initialization warning:', err.message);
    }
  }
}

async function syncWithSupabase() {
  if (!state.supabaseClient) {
    initSupabaseClient();
  }
  
  showToast("Connecting & querying Supabase API...");
  
  try {
    const tableLeaderboard = document.getElementById('map-table-leaderboard').value || 'sales_leaderboard';
    const { data, error } = await state.supabaseClient
      .from(tableLeaderboard)
      .select('*');
      
    if (error) throw error;
    
    if (data && data.length > 0) {
      state.leaderboard = data;
      renderLeaderboard();
      showToast("Live data fetched from Supabase DB!");
      updateStatusPill(true, `Connected! ${data.length} live records streamed.`);
    } else {
      showToast("Connected to Supabase! Table ready for inserts.");
      updateStatusPill(true, "Connected to Supabase DB!");
    }
  } catch (err) {
    console.log("Supabase fallback:", err.message);
    updateStatusPill(false, `Fallback Mode: Base Photo Dataset Active (${err.message || 'Connecting'})`);
    showToast("Active Key: Photo dataset displayed");
  }
}

function updateStatusPill(isConnected, msg) {
  if (isConnected) {
    elements.statusOutput.innerHTML = `
      <div class="status-pill status-connected">
        <i class="fa-solid fa-circle-check"></i> <span>${msg}</span>
      </div>`;
  } else {
    elements.statusOutput.innerHTML = `
      <div class="status-pill status-fallback">
        <i class="fa-solid fa-bolt"></i> <span>${msg}</span>
      </div>`;
  }
}

/* --------------------------------------------------------------------------
   LEADERBOARD TABLE & DESTINATIONS RENDERING
   -------------------------------------------------------------------------- */
function renderLeaderboard(filterText = '') {
  elements.leaderboardTbody.innerHTML = '';
  
  const filteredData = state.leaderboard.filter(item => 
    item.rep.toLowerCase().includes(filterText.toLowerCase())
  );
  
  filteredData.forEach(row => {
    const tr = document.createElement('tr');
    
    // Rank medal display
    let rankDisplay = `<span>${row.rank}</span>`;
    if (row.rank === 1) rankDisplay = `<div class="rank-badge rank-1">🥇</div>`;
    else if (row.rank === 2) rankDisplay = `<div class="rank-badge rank-2">🥈</div>`;
    else if (row.rank === 3) rankDisplay = `<div class="rank-badge rank-3">🥉</div>`;
    
    // Rep avatar initials
    const initials = state.avatarMap[row.rep] || row.rep.substring(0, 2).toUpperCase();
    
    // Day display calculation
    const dayDisplay = row.dayRev 
      ? `<span class="day-val">${row.dayVal}</span><span class="day-rev">${row.dayRev}</span>` 
      : `<span class="day-val">${row.dayVal}</span>`;
      
    // Target progress color class
    let targetClass = 'low';
    if (row.target >= 100) targetClass = 'gold';
    else if (row.target >= 80) targetClass = 'high';
    else if (row.target >= 60) targetClass = 'mid';
    
    const progressWidth = Math.min(row.target, 100);
    
    tr.innerHTML = `
      <td class="col-rank">${rankDisplay}</td>
      <td class="col-rep">
        <div class="rep-cell">
          <div class="rep-avatar">${initials}</div>
          <span>${row.rep}</span>
        </div>
      </td>
      <td class="col-day">${dayDisplay}</td>
      <td class="col-mtd">${row.mtd}</td>
      <td class="col-rev">${row.mtdRev}</td>
      <td class="col-arpu">${row.arpu}</td>
      <td class="col-target">
        <div class="target-container">
          <div class="target-header">
            <span class="target-perc">${row.target}%</span>
            <span class="target-goal">${row.goal || 200}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${targetClass}" style="width: ${progressWidth}%"></div>
          </div>
        </div>
      </td>
      <td class="col-pv">${row.pvMonth}</td>
    `;
    
    elements.leaderboardTbody.appendChild(tr);
  });
}

function renderDestinations() {
  elements.destinationsList.innerHTML = '';
  state.destinations.forEach(item => {
    const div = document.createElement('div');
    div.className = 'destination-item';
    div.innerHTML = `
      <span class="dest-name" title="${item.name}">${item.name}</span>
      <span class="dest-badge">${item.count}</span>
    `;
    elements.destinationsList.appendChild(div);
  });
}

/* --------------------------------------------------------------------------
   CHARTS RENDERING WITH THEME HARMONIZATION
   -------------------------------------------------------------------------- */
function renderCharts() {
  const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-orange').trim() || '#FF5500';
  const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim() || '#8E9BAE';
  
  // Filter daily summary based on selected period
  let labels = state.dailySummary.labels;
  let dataPoints = state.dailySummary.data;
  
  if (state.chartPeriod === '7d') {
    labels = labels.slice(-7);
    dataPoints = dataPoints.slice(-7);
  } else if (state.chartPeriod === '15d') {
    labels = labels.slice(-15);
    dataPoints = dataPoints.slice(-15);
  }

  // 1. Daily Summary Chart
  const ctxDaily = document.getElementById('chart-daily-summary').getContext('2d');
  if (state.charts.daily) state.charts.daily.destroy();
  
  state.charts.daily = new Chart(ctxDaily, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Daily Orders',
        data: dataPoints,
        borderColor: accentColor,
        backgroundColor: 'rgba(255, 85, 0, 0.05)',
        borderWidth: 3,
        pointBackgroundColor: accentColor,
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 7,
        tension: 0.35,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#181B26',
          titleFont: { family: 'Inter', size: 12 },
          bodyFont: { family: 'Inter', size: 12 }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: textColor, font: { size: 9 } } },
        y: { min: 0, max: 60, grid: { color: 'rgba(0, 0, 0, 0.04)' }, ticks: { color: textColor, font: { size: 10 }, stepSize: 10 } }
      }
    }
  });

  // 2. Monthly Summary Chart
  const ctxMonthly = document.getElementById('chart-monthly-summary').getContext('2d');
  if (state.charts.monthly) state.charts.monthly.destroy();
  
  const gradient = ctxMonthly.createLinearGradient(0, 0, 0, 200);
  gradient.addColorStop(0, accentColor);
  gradient.addColorStop(1, 'rgba(255, 85, 0, 0.0)');
  
  state.charts.monthly = new Chart(ctxMonthly, {
    type: 'line',
    data: {
      labels: state.monthlySummary.labels,
      datasets: [{
        label: 'Cumulative Orders',
        data: state.monthlySummary.data,
        borderColor: accentColor,
        backgroundColor: gradient,
        borderWidth: 3.5,
        pointBackgroundColor: accentColor,
        pointBorderColor: '#FFFFFF',
        pointRadius: 4.5,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { backgroundColor: '#181B26' }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } },
        y: { min: 0, max: 1200, grid: { color: 'rgba(0, 0, 0, 0.04)' }, ticks: { color: textColor, font: { size: 10 }, stepSize: 200 } }
      }
    }
  });
}

/* --------------------------------------------------------------------------
   CSV EXPORT LOGIC
   -------------------------------------------------------------------------- */
function downloadCSV() {
  const headers = ["Rank", "Sales Rep", "Day Count", "Day Rev", "MTD Count", "MTD Rev", "ARPU", "Target %", "PV Month"];
  const rows = state.leaderboard.map(r => [
    r.rank, `"${r.rep}"`, r.dayVal, `"${r.dayRev || '₹0'}"`, r.mtd, `"${r.mtdRev}"`, `"${r.arpu}"`, `"${r.target}%"`, r.pvMonth
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", `VOYX_Sales_Leaderboard_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast("Exported Sales Leaderboard CSV!");
}

/* --------------------------------------------------------------------------
   EVENT BINDINGS
   -------------------------------------------------------------------------- */
function bindEvents() {
  // Tabs Switching
  elements.btnTabDashboard.addEventListener('click', () => switchTab('dashboard'));
  elements.btnTabWallet.addEventListener('click', () => switchTab('wallet'));

  // Search Reps
  elements.searchRepInput.addEventListener('input', (e) => renderLeaderboard(e.target.value));

  // Export CSV & Refresh
  elements.btnDownloadCsv.addEventListener('click', downloadCSV);
  elements.btnRefreshData.addEventListener('click', syncWithSupabase);

  // Quick Theme Dots
  elements.quickThemeDots.forEach(dot => {
    dot.addEventListener('click', () => setTheme(dot.dataset.theme));
  });

  // Dropdown Theme Options
  elements.btnThemeToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    elements.themeMenu.classList.toggle('show');
  });
  document.addEventListener('click', () => elements.themeMenu.classList.remove('show'));

  document.querySelectorAll('.theme-option').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.theme-option').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      setTheme(item.dataset.theme);
    });
  });

  // Chart Period Filters
  document.querySelectorAll('.chart-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chartPeriod = btn.dataset.period;
      renderCharts();
    });
  });

  // Banner & Modal Connect
  if (elements.btnBannerConnect) {
    elements.btnBannerConnect.addEventListener('click', () => {
      const url = elements.bannerSupabaseUrl.value.trim();
      if (!url) { showToast("Please enter your Supabase Project URL!"); return; }
      state.url = url;
      localStorage.setItem('voyx_supabase_url', url);
      elements.inputSupabaseUrl.value = url;
      initSupabaseClient();
      syncWithSupabase();
    });
  }

  elements.btnSupabaseModal.addEventListener('click', () => elements.supabaseModal.classList.add('show'));
  elements.btnCloseModal.addEventListener('click', () => elements.supabaseModal.classList.remove('show'));
  elements.btnModalSave.addEventListener('click', () => {
    state.url = elements.inputSupabaseUrl.value.trim();
    state.apiKey = elements.inputSupabaseKey.value.trim();
    localStorage.setItem('voyx_supabase_url', state.url);
    if (elements.bannerSupabaseUrl) elements.bannerSupabaseUrl.value = state.url;
    initSupabaseClient();
    syncWithSupabase();
    elements.supabaseModal.classList.remove('show');
  });
  elements.btnModalTest.addEventListener('click', syncWithSupabase);
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check orange-text"></i> <span>${message}</span>`;
  elements.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
