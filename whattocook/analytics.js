const ANALYTICS_KEY = "whattocook_insight_v1";

function getDefaultAnalytics() {
  return {
    visits: 0,
    visitLogs: [],
    payClicks: 0,
    clickLogs: [],
    purchases: 0,
    purchaseLogs: [],
    sources: {}
  };
}

function loadAnalytics() {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return getDefaultAnalytics();
    return { ...getDefaultAnalytics(), ...JSON.parse(raw) };
  } catch {
    return getDefaultAnalytics();
  }
}

function saveAnalytics(data) {
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

function detectTrafficSource() {
  const params = new URLSearchParams(window.location.search);
  const utm = params.get("utm_source") || params.get("src");
  if (utm) return utm.trim().toLowerCase();
  if (document.referrer) {
    try {
      return new URL(document.referrer).hostname.replace("www.", "");
    } catch {
      return "referral";
    }
  }
  return "langsung";
}

function trackVisit(pageName) {
  const data = loadAnalytics();
  const source = detectTrafficSource();
  data.visits += 1;
  data.sources[source] = (data.sources[source] || 0) + 1;
  data.visitLogs.unshift({
    page: pageName,
    source,
    timestamp: new Date().toISOString()
  });
  data.visitLogs = data.visitLogs.slice(0, 50);
  saveAnalytics(data);
  return data;
}

function trackPayClick(planId, planName, price) {
  const data = loadAnalytics();
  data.payClicks += 1;
  data.clickLogs.unshift({
    planId,
    planName,
    price,
    timestamp: new Date().toISOString()
  });
  data.clickLogs = data.clickLogs.slice(0, 50);
  saveAnalytics(data);
  return data;
}

function trackPurchase(order) {
  const data = loadAnalytics();
  data.purchases += 1;
  data.purchaseLogs.unshift({
    orderCode: order.orderCode,
    planName: order.planName,
    total: order.total,
    source: order.channel || "langsung",
    method: order.methodLabel,
    status: "Menunggu Konfirmasi Pembayaran",
    timestamp: new Date().toISOString()
  });
  data.purchaseLogs = data.purchaseLogs.slice(0, 50);
  saveAnalytics(data);
  return data;
}

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

function escapeInsightHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInsightModal(containerEl) {
  const data = loadAnalytics();
  const ctr = data.visits > 0 ? ((data.payClicks / data.visits) * 100).toFixed(1) : "0.0";
  const conv = data.payClicks > 0 ? ((data.purchases / data.payClicks) * 100).toFixed(1) : "0.0";
  const totalRevenue = data.purchaseLogs.reduce((sum, item) => sum + (Number(item.total) || 0), 0);

  const sourceEntries = Object.entries(data.sources).sort((a, b) => b[1] - a[1]);
  const maxSource = sourceEntries.length > 0 ? sourceEntries[0][1] : 1;

  const sourceHtml =
    sourceEntries.length === 0
      ? '<p class="empty-tags">Belum ada data sumber kunjungan.</p>'
      : sourceEntries
          .map(([src, count]) => {
            const widthPct = Math.round((count / maxSource) * 100);
            return `
              <div class="insight-bar-row">
                <div class="insight-bar-label">
                  <span>${escapeInsightHtml(src)}</span>
                  <strong>${count} kunjungan</strong>
                </div>
                <div class="insight-bar-track">
                  <div class="insight-bar-fill" style="width: ${widthPct}%"></div>
                </div>
              </div>
            `;
          })
          .join("");

  const purchaseRowsHtml =
    data.purchaseLogs.length === 0
      ? '<p class="empty-tags">Belum ada transaksi tercatat. Coba selesaikan alur checkout mode demo.</p>'
      : `<ul class="drawer-list">
          ${data.purchaseLogs
            .slice(0, 8)
            .map(
              (p) => `
              <li class="drawer-item" style="align-items:flex-start; flex-direction:column; gap:0.25rem;">
                <div style="display:flex; justify-content:space-between; width:100%; gap:0.5rem;">
                  <strong>${escapeInsightHtml(p.orderCode)} — ${escapeInsightHtml(p.planName)}</strong>
                  <span class="status-tag" style="color:var(--amber);">${escapeInsightHtml(p.status)}</span>
                </div>
                <div style="font-size:0.8rem; color:var(--text-muted);">
                  ${formatRupiah(p.total)} • ${escapeInsightHtml(p.method)} • Kanal: ${escapeInsightHtml(p.source)} • ${new Date(p.timestamp).toLocaleString("id-ID")}
                </div>
              </li>
            `
            )
            .join("")}
         </ul>`;

  containerEl.innerHTML = `
    <div class="demo-pill-inline">📊 Laporan Insight &amp; Konversi SaaS (Mode Demo)</div>
    <h2 id="insight-title" style="margin-top:0.5rem;">Insight Pengunjung &amp; Pembelian</h2>
    <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0.25rem;">
      Mencatat kunjungan halaman, klik tombol pesan/bayar, dan pesanan yang masuk untuk evaluasi performa website.
    </p>

    <div class="insight-kpi-grid">
      <div class="insight-kpi">
        <span class="kpi-label">Total Kunjungan</span>
        <strong class="kpi-value">${data.visits}</strong>
        <span class="kpi-sub">Semua halaman</span>
      </div>
      <div class="insight-kpi">
        <span class="kpi-label">Klik Pesan / Bayar</span>
        <strong class="kpi-value">${data.payClicks}</strong>
        <span class="kpi-sub">CTR ${ctr}% dari kunjungan</span>
      </div>
      <div class="insight-kpi">
        <span class="kpi-label">Pesanan Masuk</span>
        <strong class="kpi-value">${data.purchases}</strong>
        <span class="kpi-sub">Konversi ${conv}% dari klik</span>
      </div>
      <div class="insight-kpi">
        <span class="kpi-label">Nilai Pesanan Demo</span>
        <strong class="kpi-value" style="font-size:1.1rem;">${formatRupiah(totalRevenue)}</strong>
        <span class="kpi-sub">Menunggu konfirmasi</span>
      </div>
    </div>

    <div class="modal-section" style="margin-top:1.1rem;">
      <h3>Sumber Kunjungan (UTM / Referrer)</h3>
      <p style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.55rem;">
        Tip iklan: gunakan link <code>?utm_source=tiktok</code>, <code>?utm_source=instagram</code>, atau <code>?utm_source=threads</code> saat promosi!
      </p>
      ${sourceHtml}
    </div>

    <div class="modal-section">
      <h3>Riwayat Pesanan Tercatat</h3>
      ${purchaseRowsHtml}
    </div>

    <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top:1rem;">
      <button type="button" class="btn btn-primary" id="export-insight-csv-btn">⬇️ Unduh Laporan (.CSV)</button>
      <button type="button" class="btn btn-secondary" id="reset-insight-btn">🗑️ Reset Data Demo</button>
    </div>
  `;

  const exportBtn = document.getElementById("export-insight-csv-btn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const current = loadAnalytics();
      const rows = [
        ["Metrik", "Nilai", "Keterangan"],
        ["Total Kunjungan", current.visits, "Seluruh halaman"],
        ["Klik Tombol Pesan/Bayar", current.payClicks, "CTA & tombol checkout"],
        ["Pesanan Masuk", current.purchases, "Status Menunggu Konfirmasi Pembayaran"],
        [],
        ["Kode Order", "Paket", "Total", "Metode", "Kanal", "Status", "Waktu"]
      ];
      for (const p of current.purchaseLogs) {
        rows.push([p.orderCode, p.planName, p.total, p.method, p.source, p.status, p.timestamp]);
      }
      const csv = rows
        .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
        .join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "whattocook-insight-report.csv";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const resetBtn = document.getElementById("reset-insight-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      saveAnalytics(getDefaultAnalytics());
      renderInsightModal(containerEl);
    });
  }
}
