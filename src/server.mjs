import http from "node:http";
import { formatCLP } from "./config.mjs";
import { runMonitorCycle } from "./monitor.mjs";
import { getConfiguredChannels, sendTestNotification } from "./notifier.mjs";

const PORT = Number(process.env.PORT || 3000);
const CHECK_INTERVAL_SECONDS = Math.max(60, Number(process.env.CHECK_INTERVAL_SECONDS || 120));
const CHECK_TOKEN = process.env.CHECK_TOKEN || "";

let lastResult = null;
let isRunning = false;
let runCount = 0;

async function executeCycle(trigger = "interval", { forceNotify = false, seedHistoryOnly = false } = {}) {
  if (isRunning) {
    return { skipped: true, reason: "check_already_in_progress", lastResult };
  }
  isRunning = true;
  try {
    const res = await runMonitorCycle({ notify: true, forceNotify, seedHistoryOnly });
    runCount += 1;
    lastResult = { ...res, trigger, runCount };
    console.log(
      `[${res.finishedAt}] Check #${runCount} (${trigger}) done in ${res.durationMs}ms | deals=${res.deals.length} | notified=${res.notifiedCount} | errors=${res.errors.length}`
    );
    return lastResult;
  } catch (err) {
    console.error(`[${new Date().toISOString()}] Monitor error:`, err);
    return { error: err.message };
  } finally {
    isRunning = false;
  }
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHtmlLayout(title, bodyHtml) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 1080px; margin: 24px auto; padding: 0 16px; color: #111827; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0 28px; font-size: 14px; }
    th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #e5e7eb; }
    th { background: #f9fafb; }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
}

function renderProductSections(items = [], icon = "📱") {
  return items
    .map((s) => {
      const rows = (s.optionsByStoreAndCapacity || [])
        .slice(0, 12)
        .map(
          (o) => `
          <tr>
            <td><strong>${escapeHtml(o.store)}</strong></td>
            <td>${escapeHtml(o.capacity)}</td>
            <td><strong>${formatCLP(o.specificPrice)}</strong><br><small>${escapeHtml(o.paymentLabel)}</small></td>
            <td>${formatCLP(o.anyPaymentPrice)}</td>
            <td><small>${escapeHtml(o.source)}</small></td>
            <td><a href="${escapeHtml(o.url)}" target="_blank" rel="noreferrer">Ir a tienda</a></td>
          </tr>`
        )
        .join("");

      return `
        <h3>${icon} ${escapeHtml(s.name)} <small>(${s.listingsCount} ofertas)</small></h3>
        <p><small>Umbral alerta: &lt; ${formatCLP(s.thresholds.specificPaymentMax)} (medio específico) / &lt; ${formatCLP(
        s.thresholds.anyPaymentMax
      )} (todo medio)</small></p>
        <table>
          <thead><tr><th>Tienda</th><th>Capacidad</th><th>Mejor precio</th><th>Todo medio</th><th>Fuente</th><th>Link</th></tr></thead>
          <tbody>${rows || "<tr><td colspan='6'>Sin resultados</td></tr>"}</tbody>
        </table>`;
    })
    .join("");
}

function renderDealCards(deals = []) {
  return deals
    .map(
      (d) => `
      <div style="border:1px solid #10b981;border-radius:8px;padding:12px;margin-bottom:10px;background:#ecfdf5">
        <strong>${escapeHtml(d.phoneName)} (${escapeHtml(d.capacity)})</strong> — <strong style="color:#047857">${formatCLP(d.dealPrice)}</strong>
        (ahorro -${formatCLP(d.savingsClp)} / -${d.savingsPct.toFixed(1)}%)<br>
        Tienda: <strong>${escapeHtml(d.store)}</strong> | Pago: ${escapeHtml(d.paymentMethod)}<br>
        Stock: ${escapeHtml(d.stockNote)} | <a href="${escapeHtml(d.url)}" target="_blank" rel="noreferrer">Ver publicación</a>
      </div>`
    )
    .join("");
}

function renderFlightsHtml() {
  const updated = lastResult
    ? new Date(lastResult.finishedAt).toLocaleString("es-CL", { timeZone: "America/Santiago" })
    : "Ejecutando primer chequeo...";

  const mainProducts = (lastResult?.summaryByPhone || []).filter(
    (s) => (s.dashboardGroup || "main") === "main"
  );
  const mainDeals = (lastResult?.deals || []).filter(
    (d) => (d.dashboardGroup || "main") === "main"
  );

  const flightSections = (lastResult?.flights?.summaries || [])
    .map((f) => {
      const rows = (f.bestPerDatePair || [])
        .map(
          (p) => `
          <tr>
            <td><strong>${escapeHtml(p.departureDate)} → ${escapeHtml(p.returnDate)}</strong> (${p.nights}d)</td>
            <td><strong>${formatCLP(p.bestPrice)}</strong></td>
            <td>${escapeHtml(p.bestAirline)} (${escapeHtml(p.bestStopsLabel)})</td>
            <td>${p.bestDirectPrice ? `${formatCLP(p.bestDirectPrice)} (${escapeHtml(p.bestDirectAirline)})` : "—"}</td>
            <td><a href="${escapeHtml(p.url)}" target="_blank" rel="noreferrer">Google Flights</a></td>
          </tr>`
        )
        .join("");

      return `
        <h3>✈️ ${escapeHtml(f.name)} <small>(${f.offersFound} vuelos · umbral: &lt; ${formatCLP(f.maxPriceClp)})</small></h3>
        <table>
          <thead><tr><th>Fechas (3 semanas)</th><th>Mejor precio</th><th>Aerolínea / Escalas</th><th>Mejor directo</th><th>Link</th></tr></thead>
          <tbody>${rows || "<tr><td colspan='5'>Sin resultados</td></tr>"}</tbody>
        </table>`;
    })
    .join("");

  const flightDealCards = (lastResult?.flights?.deals || [])
    .map(
      (d) => `
      <div style="border:1px solid #0ea5e9;border-radius:8px;padding:12px;margin-bottom:10px;background:#f0f9ff">
        <strong>✈️ ${escapeHtml(d.origin)} ↔ ${escapeHtml(d.destination)} (${escapeHtml(d.departureDate)} → ${escapeHtml(d.returnDate)})</strong> —
        <strong style="color:#0369a1">${formatCLP(d.price)}</strong>
        (ahorro -${formatCLP(d.savingsClp)} / -${d.savingsPct.toFixed(1)}%)<br>
        Aerolínea: <strong>${escapeHtml(d.airline)}</strong> (${escapeHtml(d.stopsLabel)}) |
        <a href="${escapeHtml(d.url)}" target="_blank" rel="noreferrer">Ver en Google Flights</a>
      </div>`
    )
    .join("");

  const mainProductSections = renderProductSections(mainProducts, "📱");
  const mainDealCards = renderDealCards(mainDeals);

  return renderHtmlLayout(
    "Monitor de Vuelos y Equipos — Chile",
    `<h1>✈️ Monitor de Vuelos + 📱 Xiaomi 17 Ultra / 18 Pro / Pro Max</h1>
    <p>
      <strong>Último chequeo:</strong> ${escapeHtml(updated)} (chequeo #${runCount})<br>
      <strong>Intervalo:</strong> equipos cada ${CHECK_INTERVAL_SECONDS}s · vuelos cada ${Number(process.env.FLIGHT_CHECK_INTERVAL_MINUTES || 30)} min
    </p>
    <h2>🚨 Alertas activas bajo umbral</h2>
    ${flightDealCards || mainDealCards ? `${flightDealCards}${mainDealCards}` : "<p>No hay bajas confirmadas bajo umbral en el último chequeo.</p>"}
    <h2>✈️ Vuelos monitoreados</h2>
    ${flightSections || "<p>Cargando vuelos...</p>"}
    ${mainProductSections ? `<h2>📱 Equipos monitoreados</h2>${mainProductSections}` : ""}`
  );
}

function renderPanchoHtml() {
  const updated = lastResult
    ? new Date(lastResult.finishedAt).toLocaleString("es-CL", { timeZone: "America/Santiago" })
    : "Ejecutando primer chequeo...";

  const panchoProducts = (lastResult?.summaryByPhone || []).filter(
    (s) => s.dashboardGroup === "pancho"
  );
  const panchoDeals = (lastResult?.deals || []).filter(
    (d) => d.dashboardGroup === "pancho"
  );

  const sections = renderProductSections(panchoProducts, "🔪");
  const dealCards = renderDealCards(panchoDeals);

  return renderHtmlLayout(
    "Monitor Wayu + Samsung — Pancho",
    `<h1>🔪 Monitor de Precios — Wayu, Galaxy Watch y Buds 4</h1>
    <p>
      <strong>Último chequeo:</strong> ${escapeHtml(updated)} (chequeo #${runCount})<br>
      <strong>Intervalo:</strong> cada ${CHECK_INTERVAL_SECONDS}s
    </p>
    <h2>🚨 Alertas activas bajo umbral</h2>
    ${dealCards || "<p>No hay bajas confirmadas bajo umbral en el último chequeo.</p>"}
    <h2>📊 Comparativa por tienda</h2>
    ${sections || "<p>Cargando productos...</p>"}`
  );
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (url.pathname === "/health") {
    if (req.method === "HEAD") {
      res.writeHead(200);
      res.end();
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        ok: true,
        isRunning,
        runCount,
        intervalSeconds: CHECK_INTERVAL_SECONDS,
        lastCheckedAt: lastResult?.finishedAt || null
      })
    );
    return;
  }

  if (url.pathname === "/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(lastResult || { status: "initializing" }, null, 2));
    return;
  }

  if (url.pathname === "/check") {
    if (CHECK_TOKEN && url.searchParams.get("token") !== CHECK_TOKEN) {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "unauthorized" }));
      return;
    }
    const force = url.searchParams.get("force") === "1";
    const result = await executeCycle("http", { forceNotify: force });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(result, null, 2));
    return;
  }

  if (url.pathname === "/test-notify") {
    if (CHECK_TOKEN && url.searchParams.get("token") !== CHECK_TOKEN) {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "unauthorized" }));
      return;
    }
    const publicBase = process.env.RENDER_EXTERNAL_URL || `https://${req.headers.host || ""}`;
    const target = url.searchParams.get("target") || "default";
    const result = await sendTestNotification(publicBase, target);
    res.writeHead(result.ok ? 200 : 500, { "Content-Type": "application/json" });
    res.end(JSON.stringify(result, null, 2));
    return;
  }

  if (url.pathname === "/pancho" || url.pathname === "/pancho/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderPanchoHtml());
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(renderFlightsHtml());
});

server.listen(PORT, () => {
  console.log(
    `Chile Phone Price Monitor listening on port ${PORT} (interval=${CHECK_INTERVAL_SECONDS}s, channels=${
      getConfiguredChannels().join(",") || "none"
    })`
  );
  // Delay initial heavy scrape by 2s so /health responds immediately on cold start
  setTimeout(() => executeCycle("startup", { seedHistoryOnly: true }), 2000);
  setInterval(() => executeCycle("interval"), CHECK_INTERVAL_SECONDS * 1000);
});
