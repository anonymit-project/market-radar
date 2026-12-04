(() => {
  const labels = {radar:"Radar de oportunidades",history:"Histórico de señales",assets:"Universo de activos",news:"Noticias y alertas","asset-detail":"Ficha de activo"};
  const pages = [...document.querySelectorAll(".page")];
  const sidebar = document.getElementById("sidebar");
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function navigate(name) {
    pages.forEach(page => page.classList.toggle("active", page.id === "page-" + name));
    document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.page === name));
    document.getElementById("breadcrumbCurrent").textContent = labels[name] || "Ficha de activo";
    sidebar.classList.remove("open");
    window.scrollTo({top:0,behavior:"smooth"});
  }

  const assets = {
    NVDA:{name:"NVIDIA",sub:"NVDA · NASDAQ · USD · Tecnología",price:"182,40 $",score:"91",signal:"Compra moderada",explanation:"Retroceso controlado hacia zona de soporte con recuperación del impulso relativo. La señal permanece dentro del rango de entrada simulado."},
    MSFT:{name:"Microsoft",sub:"MSFT · NASDAQ · USD · Software y cloud",price:"528,16 $",score:"83",signal:"Compra moderada",explanation:"Continuidad de tendencia y mejora de amplitud. Pendiente de confirmación de volumen en la siguiente sesión."},
    META:{name:"Meta Platforms",sub:"META · NASDAQ · USD · Plataformas",price:"672,30 $",score:"68",signal:"Neutral",explanation:"Movimiento lateral con señales mixtas. No existe una ventaja suficientemente clara en este ejemplo."},
    AMZN:{name:"Amazon",sub:"AMZN · NASDAQ · USD · Comercio y cloud",price:"238,70 $",score:"77",signal:"Vigilancia",explanation:"Mejora gradual del impulso, todavía pendiente de superar una zona de resistencia ficticia."},
    JNJ:{name:"Johnson & Johnson",sub:"JNJ · NYSE · USD · Salud",price:"168,92 $",score:"75",signal:"Vigilancia",explanation:"Comportamiento defensivo y volatilidad moderada. Se mantiene en observación sin señal de entrada."},
    ASML:{name:"ASML",sub:"ASML · Euronext Amsterdam · EUR · Semiconductores",price:"684,20 €",score:"86",signal:"Vigilancia",explanation:"Fortaleza relativa positiva, pero el precio se aproxima al límite superior de entrada. Evitar perseguir el movimiento."},
    SAP:{name:"SAP",sub:"SAP · XETRA · EUR · Software empresarial",price:"224,80 €",score:"71",signal:"Neutral",explanation:"Tendencia constructiva, aunque sin confirmación suficiente para activar una señal."},
    SAN:{name:"Banco Santander",sub:"SAN · BME Madrid · EUR · Banca",price:"8,42 €",score:"79",signal:"Compra moderada",explanation:"Mejora de momentum y fortaleza relativa en el ejemplo. La señal requiere confirmación del entorno sectorial."},
    SPY:{name:"SPDR S&P 500 ETF",sub:"SPY · NYSE Arca · USD · ETF",price:"662,10 $",score:"80",signal:"Neutral",explanation:"Activo de referencia con tendencia positiva. Se utiliza como comparación del mercado, no como oportunidad prioritaria."},
    VWCE:{name:"Vanguard FTSE All-World",sub:"VWCE · XETRA · EUR · ETF UCITS",price:"142,60 €",score:"78",signal:"Neutral",explanation:"Exposición global diversificada. Seguimiento de tendencia y contexto general del mercado."},
    BTC:{name:"Bitcoin",sub:"BTC/USD · CRYPTO · USD · Cripto",price:"94.280 $",score:"74",signal:"Posible rebote",explanation:"Recuperación rápida tras una caída, con volatilidad elevada. La confirmación de estructura todavía es débil."},
    ETH:{name:"Ethereum",sub:"ETH/USD · CRYPTO · USD · Cripto",price:"3.180 $",score:"69",signal:"Vigilancia",explanation:"Volatilidad alta y recuperación incompleta. Se mantiene en observación a la espera de una estructura más clara."}
  };

  let nvdaData = null;
  let nvdaRequest = null;
  let radarFilter = "all";

  function setDetailMeta(message) {
    document.getElementById("detailDataMeta").textContent = message;
  }
  function setIndicator(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  }
  function renderChart(bars) {
    const svg = document.querySelector(".detail-chart svg");
    if (!svg || !bars?.length) return;
    const values = bars.slice(-90).map(bar => bar.close);
    const min = Math.min(...values), span = Math.max(...values) - min || 1;
    const points = values.map((value, i) => [(i * 760 / Math.max(1, values.length - 1)).toFixed(1), (190 - (value - min) / span * 170).toFixed(1)]);
    const line = "M " + points.map(p => p.join(" ")).join(" L ");
    const paths = svg.querySelectorAll("path");
    if (paths[0]) paths[0].setAttribute("d", line + " L 760 210 L 0 210 Z");
    if (paths[1]) paths[1].setAttribute("d", line);
  }
  function renderRadarCard() {
    const host=document.getElementById("radarCards");
    if(!host||!nvdaData?.signal)return;
    const signal=nvdaData.signal, money=new Intl.NumberFormat("es-ES",{style:"currency",currency:"USD",maximumFractionDigits:2});
    if(radarFilter!=="all"&&signal.status!==radarFilter){host.innerHTML='<article class="panel radar-card"><p>No hay señales de esta categoría en el universo real analizado.</p></article>';return;}
    const label=signal.label||"Sin señal";
    const klass=signal.status==="buy"?"buy":signal.status==="avoid"?"neutral":"watch";
    const levels=signal.levels;
    const levelMarkup=levels
      ? '<div class="levels"><div><small>PRECIO OBSERVADO</small><b>'+money.format(signal.observedPrice)+'</b></div><div><small>ENTRADA</small><b>'+money.format(levels.entryLow)+'–'+money.format(levels.entryHigh)+'</b></div><div><small>MÁX. ACEPTABLE</small><b>'+money.format(levels.maxEntry)+'</b></div><div><small>OBJETIVO / INVALIDACIÓN</small><b>'+money.format(levels.target)+' / '+money.format(levels.invalidation)+'</b></div></div>'
      : '<div class="panel-footer-note">'+(signal.reasons||[]).map(reason=>'<span>'+reason+'</span>').join('<br>')+'</div>';
    host.innerHTML='<article class="panel radar-card"><div class="radar-card-top"><div class="asset-heading"><span class="asset-logo logo-nvda">N</span><span><b>NVIDIA</b><small>NVDA · NASDAQ · USD · Alpaca IEX</small></span></div><span class="signal-tag '+klass+'">'+label+'</span></div><div class="score-line"><div><strong>'+(signal.score??"—")+'</strong><small>/100 reglas</small></div><div class="score-track"><i style="width:'+(signal.score??0)+'%"></i></div></div><p>'+(signal.reasons||[]).join(". ")+'.</p>'+levelMarkup+'<div class="radar-card-foot"><span>Horizonte: <b>'+(signal.horizon||"No definido")+'</b></span><span>Cierre: '+nvdaData.observedAt+'</span><button class="text-link" data-asset="NVDA">Ver ficha →</button></div></article>';
    const updated=document.getElementById("radarUpdatedAt");
    if(updated)updated.textContent="Datos consultados · "+new Date(nvdaData.fetchedAt).toLocaleString("es-ES");
    const chip=document.getElementById("radarUniverseStatus");
    if(chip)chip.textContent="1 ACTIVO REAL · "+(signal.status==="buy"?"1 CANDIDATO":signal.status==="avoid"?"1 EVITAR":"SIN COMPRA CONFIRMADA");
  }

  function renderNvdaData() {
    const latest = nvdaData.bars.at(-1);
    renderRadarCard();
    const money = new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    document.getElementById("detailPrice").textContent = money.format(latest.close);
    document.getElementById("detailSignal").textContent = "Sin señal";
    document.getElementById("detailSignal").className = "signal-tag neutral";
    document.getElementById("detailScore").textContent = "—";
    document.querySelector(".detail-score span").textContent = "Indicadores descriptivos · sin recomendación";
    document.getElementById("detailExplanation").textContent = "Datos EOD reales del feed IEX de Alpaca. Esta primera integración calcula indicadores, pero todavía no existe un motor de señales validado; por tanto, no emite compra, venta ni niveles de entrada.";
    document.getElementById("detailLevels").hidden = true;
    const change = nvdaData.indicators.change1dPct, changeNode = document.getElementById("detailChange");
    changeNode.textContent = (change > 0 ? "▲ " : change < 0 ? "▼ " : "") + Math.abs(change).toFixed(2).replace(".", ",") + "% vs. cierre anterior";
    changeNode.className = change > 0 ? "positive" : change < 0 ? "negative" : "";
    document.getElementById("detailPriceBadge").textContent = "EOD REAL · IEX";
    setDetailMeta("Fuente: Alpaca · Feed IEX (no consolidado) · Cierre observado: " + nvdaData.observedAt + " · Consultado: " + new Date(nvdaData.fetchedAt).toLocaleString("es-ES") + " · " + nvdaData.freshnessLabel + " · Calidad: válida · " + nvdaData.quality.bars + " barras");
    setIndicator("#detailRsi", nvdaData.indicators.rsi14.toFixed(1).replace(".", ","));
    setIndicator("#detailRsiFoot", nvdaData.indicators.rsi14 >= 70 ? "Zona de sobrecompra" : nvdaData.indicators.rsi14 <= 30 ? "Zona de sobreventa" : "Zona neutral");
    setIndicator("#detailSma20", money.format(nvdaData.indicators.sma20));
    setIndicator("#detailSma20Foot", latest.close >= nvdaData.indicators.sma20 ? "Precio sobre SMA20" : "Precio bajo SMA20");
    setIndicator("#detailSma50", money.format(nvdaData.indicators.sma50));
    setIndicator("#detailSmaFoot", latest.close >= nvdaData.indicators.sma50 ? "Precio sobre SMA50" : "Precio bajo SMA50");
    setIndicator("#detailAtr", money.format(nvdaData.indicators.atr14));
    setIndicator("#detailVolatility", nvdaData.indicators.volatility20AnnualizedPct.toFixed(1).replace(".", ",") + "%");
    renderChart(nvdaData.bars);
    document.getElementById("detailDisclaimer").textContent = "NVDA: barras EOD reales de Alpaca IEX e indicadores calculados localmente. No hay señal de compra/venta ni niveles operativos. IEX no representa el volumen consolidado.";
  }
  async function loadNvdaData() {
    if (nvdaData) return nvdaData;
    if (nvdaRequest) return nvdaRequest;
    nvdaRequest = fetch("/api/nvda", { cache: "no-store" }).then(async response => {
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "No se pudieron cargar datos reales.");
      nvdaData = payload;
      return payload;
    }).finally(() => { nvdaRequest = null; });
    return nvdaRequest;
  }
  async function openAsset(symbol) {
    const asset = assets[symbol];
    if (!asset) return;
    document.getElementById("detailName").textContent = asset.name;
    document.getElementById("detailSub").textContent = asset.sub;
    document.getElementById("detailScore").textContent = asset.score;
    document.querySelector(".detail-score span").textContent = "/100 · Calidad ilustrativa";
    document.getElementById("detailSignal").textContent = asset.signal;
    document.getElementById("detailExplanation").textContent = asset.explanation;
    const signal = document.getElementById("detailSignal");
    signal.className = "signal-tag " + (asset.signal.toLowerCase().includes("compra") ? "buy" : asset.signal.toLowerCase().includes("vig") ? "watch" : "neutral");
    document.getElementById("detailLevels").hidden = false;
    document.getElementById("detailPriceBadge").textContent = "DATOS DE DEMO";
    document.getElementById("detailPrice").textContent = asset.price;
    document.getElementById("detailChange").textContent = "Variación ilustrativa";
    document.getElementById("detailChange").className = "";
    setDetailMeta("Datos ficticios del prototipo. No utilizar para decisiones de inversión.");
    document.getElementById("detailDisclaimer").textContent = "Ficha de demostración. Precios, puntuaciones y señales ilustrativos; no utilizar para decisiones de inversión.";
    const eventPanel = document.querySelector("#page-asset-detail > article.panel");
    if (eventPanel) eventPanel.hidden = symbol === "NVDA";
    navigate("asset-detail");
    if (symbol !== "NVDA") {
      setIndicator("#detailRsi", "—"); setIndicator("#detailRsiFoot", "Datos demo no calculados");
      setIndicator("#detailSma20", "—"); setIndicator("#detailSma20Foot", "Datos demo no calculados");
      setIndicator("#detailSma50", "—"); setIndicator("#detailSmaFoot", "Datos demo no calculados");
      setIndicator("#detailAtr", "—"); setIndicator("#detailVolatility", "—");
      document.querySelectorAll(".detail-chart svg path").forEach(path => path.setAttribute("d", ""));
      return;
    }
    if (!nvdaData) {
      document.getElementById("detailPrice").textContent = "—";
      document.getElementById("detailPriceBadge").textContent = "ESPERANDO DATOS REALES";
      document.getElementById("detailSignal").textContent = "Sin señal";
      document.getElementById("detailSignal").className = "signal-tag neutral";
      document.getElementById("detailScore").textContent = "—";
      document.querySelector(".detail-score span").textContent = "Sin análisis cuantitativo";
      document.getElementById("detailExplanation").textContent = "Solicitando barras EOD reales de NVDA a Alpaca IEX. Si faltan credenciales o los datos no superan los controles, no se mostrará ningún precio ficticio como real.";
      document.getElementById("detailLevels").hidden = true;
      setIndicator("#detailRsi", "—"); setIndicator("#detailRsiFoot", "Pendiente");
      setIndicator("#detailSma20", "—"); setIndicator("#detailSma20Foot", "Pendiente");
      setIndicator("#detailSma50", "—"); setIndicator("#detailSmaFoot", "Pendiente");
      setIndicator("#detailAtr", "—"); setIndicator("#detailVolatility", "—");
      const paths = document.querySelectorAll(".detail-chart svg path");
      paths.forEach(path => path.setAttribute("d", ""));
      setDetailMeta("Fuente: Alpaca IEX · Estado: pendiente de consulta · No se emiten señales.");
    }
    try { await loadNvdaData(); renderNvdaData(); }
    catch (error) {
      document.getElementById("detailPrice").textContent = "—";
      document.getElementById("detailPriceBadge").textContent = "DATOS NO DISPONIBLES";
      document.getElementById("detailExplanation").textContent = error.message;
      document.getElementById("detailSignal").textContent = "Sin señal";
      document.getElementById("detailSignal").className = "signal-tag neutral";
      setDetailMeta("No se han cargado datos reales. Comprueba la configuración local; no se muestran valores simulados.");
      showToast("NVDA sin datos reales: " + error.message);
    }
  }

  document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { navigate(pageButton.dataset.page); return; }
    const assetButton = event.target.closest("[data-asset]");
    if (assetButton) { openAsset(assetButton.dataset.asset); return; }
    const period = event.target.closest(".period");
    if (period) {
      document.querySelectorAll(".period").forEach(button => button.classList.remove("active"));
      period.classList.add("active");
      showToast("Rango temporal ilustrativo: " + period.textContent);
      return;
    }
    const filter = event.target.closest("[data-signal-filter]");
    if (filter) {
      radarFilter=filter.dataset.signalFilter;
      filter.parentElement.querySelectorAll("[data-signal-filter]").forEach(button => button.classList.toggle("active",button===filter));
      renderRadarCard();
    }
  });

  document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
  loadNvdaData().then(data => { nvdaData=data; renderRadarCard(); }).catch(error => { const host=document.getElementById("radarCards"); if(host){const card=document.createElement("article");card.className="panel radar-card";const title=document.createElement("b");title.textContent="NVDA · Datos no disponibles";const message=document.createElement("p");message.textContent=error.message;const foot=document.createElement("div");foot.className="radar-card-foot";foot.textContent="Comprueba que el servidor local está activo y las claves Paper están configuradas.";card.append(title,message,foot);host.replaceChildren(card);} });
  const refreshDemo = document.getElementById("refreshDemo");
  if (refreshDemo) refreshDemo.addEventListener("click", () => showToast("Vista de demostración: no hay datos nuevos."));
  document.getElementById("assetSearch").addEventListener("input", event => {
    const query = event.target.value.trim().toLocaleLowerCase("es");
    document.querySelectorAll("#assetTable tbody tr").forEach(row => {
      row.hidden = !row.textContent.toLocaleLowerCase("es").includes(query);
    });
  });
  document.querySelectorAll(".toggle").forEach(toggle => {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("on");
      showToast("Preferencia visual modificada (no se guarda).");
    });
  });
})();