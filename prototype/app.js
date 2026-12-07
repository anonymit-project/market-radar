(() => {
  const labels = { radar: "Radar de oportunidades", history: "Histórico de señales", assets: "Universo de activos", "asset-detail": "Ficha de activo" };
  const pages = [...document.querySelectorAll(".page")];
  const sidebar = document.getElementById("sidebar");
  const state = { radar: null, history: null, filter: "all", selected: null };
  const money = value => new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const toast = message => {
    const node = document.getElementById("toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    setTimeout(() => node.classList.remove("show"), 2600);
  };
  function navigate(name) {
    pages.forEach(page => page.classList.toggle("active", page.id === "page-" + name));
    document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.page === name));
    document.getElementById("breadcrumbCurrent").textContent = labels[name] || "Ficha de activo";
    sidebar.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function signalFor(snapshot) {
    const active = state.history?.active?.[snapshot.symbol];
    if (active) return { status: "hold", label: "MANTENER", sellPrice: active.targetPrice, stopPrice: active.stopPrice };
    const latestSell = state.history?.events?.find(event => event.symbol === snapshot.symbol && event.side === "SELL" && event.signalDate === snapshot.observedAt);
    if (latestSell) return { status: "sell", label: "VENDER", sellPrice: latestSell.limitPrice };
    const signal = snapshot.signal;
    if (signal.status === "buy") return { status: "buy", label: "COMPRAR", buyPrice: signal.levels.maxEntry, sellPrice: signal.levels.target, stopPrice: signal.levels.invalidation };
    if (signal.status === "avoid") return { status: "avoid", label: "NO COMPRAR" };
    return { status: "wait", label: "ESPERAR" };
  }
  function renderRadar() {
    const host = document.getElementById("radarCards");
    if (!host || !state.radar) return;
    const items = state.radar.snapshots.filter(item => state.filter === "all" || (state.filter === "buy" ? signalFor(item).status === "buy" : state.filter === "wait" ? ["wait", "hold"].includes(signalFor(item).status) : ["avoid", "sell"].includes(signalFor(item).status)));
    if (!items.length) {
      host.innerHTML = '<article class="panel radar-card"><p>No hay activos en este filtro. El radar no inventa oportunidades.</p></article>';
    } else {
      host.innerHTML = items.map(item => {
        const signal = signalFor(item);
        const tag = signal.status === "buy" ? "buy" : ["avoid", "sell"].includes(signal.status) ? "neutral" : "watch";
        const levels = signal.buyPrice ? '<div class="levels"><div><small>COMPRAR HASTA</small><b>' + money(signal.buyPrice) + '</b></div><div><small>VENDER OBJETIVO</small><b>' + money(signal.sellPrice) + '</b></div><div><small>INVALIDACIÓN</small><b>' + money(signal.stopPrice) + '</b></div></div>' : signal.sellPrice ? '<div class="levels"><div><small>VENDER OBJETIVO</small><b>' + money(signal.sellPrice) + '</b></div>' + (signal.stopPrice ? '<div><small>INVALIDACIÓN</small><b>' + money(signal.stopPrice) + '</b></div>' : '') + '</div>' : "";
        return '<article class="panel radar-card"><div class="radar-card-top"><div class="asset-heading"><span class="asset-logo">' + esc(item.symbol.slice(0, 1)) + '</span><span><b>' + esc(item.name) + '</b><small>' + esc(item.symbol) + ' · ' + esc(item.market) + '</small></span></div><span class="signal-tag ' + tag + '">' + signal.label + '</span></div><div class="levels"><div><small>PRECIO OBSERVADO</small><b>' + money(item.signal.observedPrice) + '</b></div></div>' + levels + '<div class="radar-card-foot"><span>Último cierre: <b>' + esc(item.observedAt) + '</b></span><button class="text-link" data-asset="' + esc(item.symbol) + '">Ver ficha →</button></div></article>';
      }).join("");
    }
    const meta = document.getElementById("radarUpdatedAt");
    if (meta) meta.textContent = "Actualizado · " + new Date(state.radar.fetchedAt).toLocaleString("es-ES");
    const badge = document.getElementById("radarUniverseStatus");
    if (badge) badge.textContent = state.radar.snapshots.length + " ACTIVOS CON DATOS REALES";
    const ribbon = document.querySelector(".demo-ribbon");
    if (ribbon) ribbon.innerHTML = '<span class="pulse"></span> RADAR EOD · DATOS REALES IEX · SEÑALES EXPERIMENTALES';
  }
  function renderAssets() {
    const body = document.querySelector("#assetTable tbody");
    if (!body || !state.radar) return;
    body.innerHTML = state.radar.snapshots.map(item => {
      const s = signalFor(item);
      const klass = s.status === "buy" ? "buy" : ["avoid", "sell"].includes(s.status) ? "neutral" : "watch";
      return '<tr data-asset="' + esc(item.symbol) + '"><td><b>' + esc(item.name) + '</b><small>' + esc(item.symbol) + ' · ' + esc(item.market) + '</small></td><td>Acción</td><td>' + money(item.signal.observedPrice) + '</td><td>—</td><td><span class="signal-tag ' + klass + '">' + s.label + '</span></td><td><span class="quality">OK</span></td></tr>';
    }).join("");
    const heading = document.querySelector("#page-assets .page-heading p");
    if (heading) heading.textContent = state.radar.snapshots.length + " acciones USA · datos diarios reales de Alpaca IEX.";
    const badge = document.querySelector("#page-assets .page-heading .demo-chip");
    if (badge) badge.textContent = state.radar.snapshots.length + " ACTIVOS REALES";
    const disclaimer = document.querySelector("#page-assets .bottom-disclaimer");
    if (disclaimer) disclaimer.textContent = "Feed IEX parcial, no consolidado. Los activos sin datos válidos no aparecen.";
  }
  function renderHistory() {
    if (!state.history) return;
    const stats = document.querySelector(".history-stats");
    if (stats) stats.innerHTML = '<article class="stat-card"><div class="stat-top"><span>Señales registradas</span></div><div class="stat-value">' + state.history.events.length + '</div><div class="stat-foot">Compras y ventas guardadas localmente</div></article><article class="stat-card"><div class="stat-top"><span>Seguimientos evaluados</span></div><div class="stat-value">' + state.history.evaluations.length + '</div><div class="stat-foot">Resultados observados, no simulados</div></article>';
    const performance = document.querySelector(".history-performance");
    if (performance) performance.hidden = true;
    const ledger = document.querySelector(".history-ledger tbody");
    if (!ledger) return;
    const header = document.querySelector(".history-ledger thead tr");
    if (header) header.innerHTML = "<th>FECHA</th><th>ACTIVO</th><th>SEÑAL</th><th>PRECIO REF.</th><th>PRECIO OBJETIVO</th><th>1D</th><th>5D</th><th>10D</th><th>30D</th><th>90D</th>";
    const evaluations = new Map();
    for (const item of state.history.evaluations) {
      if (!evaluations.has(item.eventId)) evaluations.set(item.eventId, {});
      evaluations.get(item.eventId)[item.horizon] = item.returnPct;
    }
    ledger.innerHTML = state.history.events.length ? state.history.events.map(event => {
      const result = evaluations.get(event.id) || {};
      const date = new Date(event.createdAt).toLocaleString("es-ES");
      const target = event.side === "BUY" ? money(event.targetPrice) : money(event.limitPrice);
      return '<tr><td>' + esc(date) + '</td><td><b>' + esc(event.symbol) + '</b></td><td><span class="signal-tag ' + (event.side === "BUY" ? "buy" : "neutral") + '">' + esc(event.side) + '</span></td><td>' + money(event.referencePrice) + '</td><td>' + esc(target) + '</td>' + [1,5,10,30,90].map(h => '<td>' + (result[h] === undefined ? "Pendiente" : (result[h] > 0 ? "+" : "") + result[h] + "%") + '</td>').join("") + '</tr>';
    }).join("") : '<tr><td colspan="11">Todavía no se han generado señales de compra o venta. Las esperas no se registran como operaciones.</td></tr>';
    const badge = document.querySelector("#page-history .page-heading .demo-chip");
    if (badge) badge.textContent = "HISTÓRICO REAL";
    const note = document.querySelector("#page-history .bottom-disclaimer");
    if (note) note.textContent = "Histórico local de señales derivadas. Las evaluaciones se completan cuando el radar registra nuevas sesiones; no se rellenan días que el sistema no haya observado.";
  }
  function renderDetail(symbol) {
    const item = state.radar?.snapshots.find(row => row.symbol === symbol);
    if (!item) return;
    state.selected = symbol;
    const s = signalFor(item);
    document.getElementById("detailName").textContent = item.name;
    document.getElementById("detailSub").textContent = item.symbol + " · " + item.market + " · USD · Alpaca IEX";
    document.getElementById("detailPrice").textContent = money(item.signal.observedPrice);
    document.getElementById("detailChange").textContent = "Cierre observado " + item.observedAt;
    document.getElementById("detailPriceBadge").textContent = "EOD REAL · IEX";
    document.getElementById("detailDataMeta").textContent = "Fuente Alpaca · Feed IEX no consolidado · " + (item.quality.bars ?? "—") + " barras · " + (Number.isFinite(item.freshnessDays) ? item.freshnessDays : "—") + " días de frescura";
    const signal = document.getElementById("detailSignal");
    signal.textContent = s.label;
    signal.className = "signal-tag " + (s.status === "buy" ? "buy" : s.status === "avoid" ? "neutral" : "watch");
    document.getElementById("detailScore").textContent = item.signal.score ?? "—";
    document.querySelector(".detail-score span").textContent = "Cumplimiento de reglas · no probabilidad";
    document.getElementById("detailExplanation").textContent = item.signal.reasons.join(". ");
    const levels = document.getElementById("detailLevels");
    levels.hidden = !(s.buyPrice || s.sellPrice);
    if (s.buyPrice) levels.innerHTML = '<div><small>COMPRAR HASTA</small><b>' + money(s.buyPrice) + '</b></div><div><small>VENDER OBJETIVO</small><b>' + money(s.sellPrice) + '</b></div><div><small>INVALIDACIÓN</small><b>' + money(s.stopPrice) + '</b></div>';
    else if (s.sellPrice) levels.innerHTML = '<div><small>VENDER OBJETIVO</small><b>' + money(s.sellPrice) + '</b></div>' + (s.stopPrice ? '<div><small>INVALIDACIÓN</small><b>' + money(s.stopPrice) + '</b></div>' : '');
    const ind = item.indicators;
    document.getElementById("detailRsi").textContent = ind.rsi14;
    document.getElementById("detailRsiFoot").textContent = "RSI 14";
    document.getElementById("detailSma20").textContent = (Number.isFinite(ind.sma20) ? money(ind.sma20) : "—");
    document.getElementById("detailSma50").textContent = (Number.isFinite(ind.sma50) ? money(ind.sma50) : "—");
    document.getElementById("detailAtr").textContent = (Number.isFinite(ind.atr14) ? money(ind.atr14) : "—");
    document.getElementById("detailVolatility").textContent = (Number.isFinite(ind.volatility20AnnualizedPct) ? ind.volatility20AnnualizedPct + "%" : "—");
    document.getElementById("detailDisclaimer").textContent = item.signal.newsStatus === "risk_block" ? "Riesgo negativo material detectado en fuente primaria potencial; salida experimental, no ejecutada. Sin backtesting validado." : item.signal.newsStatus === "ready" ? "Noticias recientes analizadas por Ollama local; no equivale a verificación factual. Señal experimental sin backtesting validado." : "Sin evidencia primaria reciente suficiente; el radar bloquea nuevas compras. Señal experimental sin backtesting validado.";
    document.querySelectorAll("#page-asset-detail > article.panel").forEach(panel => panel.hidden = true);
    document.querySelector("#page-asset-detail .chart-panel").hidden = true;
    document.querySelector("#page-asset-detail .detail-grid").hidden = false;
    navigate("asset-detail");
  }
  async function loadRadar() {
    const apiBase = String(window.MARKET_RADAR_API_URL || "").replace(/\/$/, "");
    const response = await fetch(apiBase + "/api/radar", { cache: "no-store", credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudo consultar el radar.");
    state.radar = data;
    state.history = data.history || await (await fetch(apiBase + "/api/history", { cache: "no-store", credentials: "include" })).json();
    renderRadar(); renderAssets(); renderHistory();
  }
  document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { navigate(pageButton.dataset.page); return; }
    const assetButton = event.target.closest("[data-asset]");
    if (assetButton) { renderDetail(assetButton.dataset.asset); return; }
    const filter = event.target.closest("[data-signal-filter]");
    if (filter) {
      state.filter = filter.dataset.signalFilter;
      filter.parentElement.querySelectorAll("[data-signal-filter]").forEach(button => button.classList.toggle("active", button === filter));
      renderRadar();
    }
  });
  document.getElementById("menuToggle")?.addEventListener("click", () => sidebar.classList.toggle("open"));
  document.getElementById("assetSearch")?.addEventListener("input", event => {
    const query = event.target.value.trim().toLocaleLowerCase("es");
    document.querySelectorAll("#assetTable tbody tr").forEach(row => row.hidden = !row.textContent.toLocaleLowerCase("es").includes(query));
  });
  document.querySelectorAll('[data-page="news"]').forEach(node => node.hidden = true);
  document.getElementById("page-news")?.setAttribute("hidden", "hidden");
  const refresh = () => loadRadar().catch(error => {
    const host = document.getElementById("radarCards");
    if (host) host.innerHTML = '<article class="panel radar-card"><b>Radar no disponible</b><p>' + esc(error.message) + '</p><small>Comprueba el servidor local y las claves de Alpaca. No se mostrarán precios ficticios.</small></article>';
  });
  refresh();
  setInterval(refresh, 30 * 60 * 1000);
})();