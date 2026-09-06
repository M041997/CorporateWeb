(() => {
  const DATASETS = {
    brands: window.OWNERSHIP_DATA,
    realty: window.REALTY_DATA,
  };
  let activeMode = "brands";
  let DATA = DATASETS[activeMode];
  const DOMAINS = window.LOGO_DOMAINS || {};
  const LOCAL_LOGOS = window.LOGO_ASSETS || {};
  const statusEl = document.getElementById("status");
  const titleEl = document.querySelector(".title h1");
  const taglineEl = document.querySelector(".title .tagline");

  const COLORS = {
    investor: "#ef4444",
    conglomerate: "#3b82f6",
    private_company: "#a855f7",
    subsidiary: "#8b5cf6",
    brand: "#cbd5e1",
    land_base: "#f59e0b",
    public_owner: "#14b8a6",
    agency: "#38bdf8",
    private_owner: "#f97316",
    land_use: "#84cc16",
    real_estate: "#fb7185",
  };

  const TYPE_LABEL = {
    investor: "Institutional investor",
    conglomerate: "Public parent company",
    private_company: "Private company",
    subsidiary: "Subsidiary",
    brand: "Brand",
    land_base: "National land base",
    public_owner: "Public / trust owner",
    agency: "Land-management agency",
    private_owner: "Large private owner example",
    land_use: "Private land-use category",
    real_estate: "Private ownership class",
  };

  // Bubble radii (pixels in graph space)
  const RADIUS = {
    investor: 46,
    conglomerate: 24,
    private_company: 22,
    subsidiary: 16,
    brand: 30,
    land_base: 62,
    public_owner: 38,
    agency: 28,
    private_owner: 24,
    land_use: 26,
    real_estate: 44,
  };

  // Approximate annual revenue in billions USD for visual scale only.
  // Private companies and foreign listings are rough estimates; this is not real-time financial data.
  const SIZE_METRIC = {
    cocacola_co: { revenue: 46, label: "revenue" },
    pepsico: { revenue: 91, label: "revenue" },
    kdp: { revenue: 15, label: "revenue" },
    tropicana_group: { revenue: 3, label: "revenue" },
    mondelez: { revenue: 36, label: "revenue" },
    krafth_heinz: { revenue: 27, label: "revenue" },
    general_mills: { revenue: 20, label: "revenue" },
    hershey: { revenue: 11, label: "revenue" },
    kellanova: { revenue: 13, label: "revenue" },
    wk_kellogg: { revenue: 3, label: "revenue" },
    conagra: { revenue: 12, label: "revenue" },
    mars: { revenue: 50, label: "revenue" },
    pg: { revenue: 84, label: "revenue" },
    unilever: { revenue: 65, label: "revenue" },
    nestle: { revenue: 103, label: "revenue" },
    danone: { revenue: 30, label: "revenue" },
    saputo: { revenue: 13, label: "revenue" },
    lactalis: { revenue: 31, label: "revenue" },
    dfa: { revenue: 24, label: "revenue" },
    bluetriton: { revenue: 4, label: "revenue" },
    comcast: { revenue: 121, label: "revenue" },
    nbcuniversal: { revenue: 40, label: "revenue" },
    disney: { revenue: 89, label: "revenue" },
    wbd: { revenue: 41, label: "revenue" },
    paramount: { revenue: 30, label: "revenue" },
    fox: { revenue: 14, label: "revenue" },
    newscorp: { revenue: 10, label: "revenue" },
    nyt: { revenue: 2.5, label: "revenue" },
    gannett: { revenue: 2.7, label: "revenue" },
    sinclair: { revenue: 3.2, label: "revenue" },
    nexstar: { revenue: 5, label: "revenue" },
    iheart: { revenue: 3.7, label: "revenue" },
  };

  const BRAND_IMAGE_OVERRIDES = {
    b_pepsi: [
      "assets/brands/pepsi.png",
    ],
    b_coke: [
      "assets/brands/coca-cola-bottle.png",
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Coca-Cola_logo.svg?width=256",
    ],
  };

  const HEALTH_SOURCES = {
    iarcMeat: {
      label: "IARC meat monograph",
      url: "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf",
    },
    acsMeat: {
      label: "American Cancer Society",
      url: "https://www.cancer.org/cancer/risk-prevention/diet-physical-activity/how-diet-and-physical-activity-impact-cancer-risk/red-meat-and-cancer.html",
    },
    fdaAcrylamide: {
      label: "FDA acrylamide",
      url: "https://www.fda.gov/food/process-contaminants-food/acrylamide",
    },
    nciAcrylamide: {
      label: "NCI acrylamide",
      url: "https://www.cancer.gov/about-cancer/causes-prevention/risk/diet/acrylamide-fact-sheet",
    },
    fdaMetals: {
      label: "FDA heavy metals",
      url: "https://www.fda.gov/food/environmental-contaminants-food/testing-results-arsenic-lead-cadmium-and-mercury",
    },
    fdaCloserZero: {
      label: "FDA Closer to Zero",
      url: "https://www.fda.gov/food/metals-and-your-food/closer-zero-action-plan-baby-foods",
    },
    cdcSugaryDrinks: {
      label: "CDC sugary drinks",
      url: "https://www.cdc.gov/nutrition/php/data-research/sugar-sweetened-beverages.html",
    },
  };

  const HEALTH_SIGNAL_LIBRARY = {
    processedMeat: {
      level: "high",
      title: "Cancer: processed meat category",
      badge: "IARC Group 1",
      summary: "Processed meat products are in a category IARC classifies as carcinogenic to humans, with the clearest evidence for colorectal cancer. This is a category signal, not a test of every product sold under the brand.",
      source: "iarcMeat",
      terms: ["cancer", "colorectal", "processed meat", "nitrite", "hot dog", "lunch meat", "jerky"],
    },
    redMeat: {
      level: "watch",
      title: "Cancer: red meat category",
      badge: "IARC 2A",
      summary: "Red meat is classified by IARC as probably carcinogenic to humans. Cancer groups generally advise limiting red and processed meats.",
      source: "acsMeat",
      terms: ["cancer", "red meat", "beef", "pork", "colorectal"],
    },
    acrylamide: {
      level: "watch",
      title: "Process contaminant: acrylamide",
      badge: "Watch",
      summary: "Acrylamide can form in some high-temperature cooked carbohydrate foods, including potato products, cereal-based snacks, crackers, cookies, and coffee. Human cancer evidence is still being studied, but FDA works with industry to reduce levels.",
      source: "fdaAcrylamide",
      terms: ["acrylamide", "carcinogen", "chips", "crackers", "cookies", "fried", "baked starch", "coffee"],
    },
    heavyMetals: {
      level: "watch",
      title: "Heavy metals: arsenic, lead, cadmium, mercury",
      badge: "FDA monitor",
      summary: "Heavy metals can enter foods through soil, water, and processing environments. FDA tracks arsenic, lead, cadmium, and mercury, with special focus on foods eaten by babies and young children.",
      source: "fdaMetals",
      terms: ["heavy metals", "lead", "arsenic", "cadmium", "mercury", "baby food", "rice", "juice"],
    },
    sugaryDrinkDisease: {
      level: "note",
      title: "Disease: sugar-sweetened beverage category",
      badge: "CDC link",
      summary: "Frequent sugar-sweetened beverage intake is associated with weight gain, obesity, type 2 diabetes, heart disease, non-alcoholic liver disease, tooth decay, and gout.",
      source: "cdcSugaryDrinks",
      terms: ["diabetes", "heart disease", "obesity", "sugary drink", "liver disease", "gout", "disease"],
    },
  };

  const HEALTH_RISK_BY_NODE = {};
  addHealthRisk([
    "b_oscarmayer", "b_lunchables", "b_slimjim",
  ], "processedMeat");
  addHealthRisk([
    "b_oscarmayer", "b_lunchables", "b_slimjim", "b_hotpockets",
  ], "redMeat");
  addHealthRisk([
    "b_lays", "b_doritos", "b_cheetos", "b_tostitos", "b_pringles", "b_ritz",
    "b_triscuit", "b_wheatthins", "b_chipsahoy", "b_oreo", "b_poptarts",
    "b_cheezit", "b_eggo", "b_frostedflakes", "b_cornflakes", "b_frootloops",
    "b_specialk", "b_luckycharms", "b_cheerios", "b_naturevalley", "b_bettycrocker",
    "b_pillsbury", "b_maxwell", "b_nescafe", "b_keurig", "b_oreida",
  ], "acrylamide");
  addHealthRisk([
    "b_gerber", "b_bensoriginal", "b_quaker", "b_cheerios", "b_luckycharms",
    "b_frostedflakes", "b_cornflakes", "b_frootloops", "b_specialk",
    "b_minutemaid", "b_caprisun", "b_naked", "b_tropicana",
  ], "heavyMetals");
  addHealthRisk([
    "b_coke", "b_sprite", "b_fanta", "b_minutemaid", "b_powerade", "b_bodyarmor",
    "b_vitaminwater", "b_pepsi", "b_mtdew", "b_gatorade", "b_drpepper", "b_7up",
    "b_snapple", "b_canadadry", "b_sunkist", "b_koolaid", "b_caprisun",
  ], "sugaryDrinkDisease");

  function addHealthRisk(ids, riskId) {
    for (const id of ids) {
      if (!HEALTH_RISK_BY_NODE[id]) HEALTH_RISK_BY_NODE[id] = [];
      if (!HEALTH_RISK_BY_NODE[id].includes(riskId)) HEALTH_RISK_BY_NODE[id].push(riskId);
    }
  }

  if (!DATA || !Array.isArray(DATA.nodes) || !Array.isArray(DATA.links)) {
    showStatus("Ownership data did not load. Check that data.js is being served.", true);
    return;
  }

  if (typeof ForceGraph !== "function") {
    showStatus("Graph library did not load. Check your network connection or refresh the page.", true);
    return;
  }

  // ----- Build lookups -----
  let nodeById = new Map();
  let inEdges = new Map();
  let outEdges = new Map();
  let maxConnectionScore = 1;
  buildLookups();

  function buildLookups() {
    nodeById = new Map();
    for (const n of DATA.nodes) nodeById.set(n.id, n);

    inEdges = new Map();
    outEdges = new Map();
    for (const n of DATA.nodes) {
      inEdges.set(n.id, []);
      outEdges.set(n.id, []);
    }
    for (const l of DATA.links) {
      if (!outEdges.has(l.source)) outEdges.set(l.source, []);
      if (!inEdges.has(l.target)) inEdges.set(l.target, []);
      outEdges.get(l.source).push(l);
      inEdges.get(l.target).push(l);
    }

    maxConnectionScore = Math.max(
      1,
      ...DATA.nodes.map(n => connectionScore(n.id))
    );
  }

  // ----- Logo loading -----
  // For each node with a domain, try Clearbit first, then Google favicons.
  // Cache: id -> { img: HTMLImageElement | null, failed: bool }
  const logoCache = new Map();

  function logoSourcesFor(id) {
    const domain = DOMAINS[id];
    return [
      ...(LOCAL_LOGOS[id] ? [LOCAL_LOGOS[id].src] : []),
      ...(BRAND_IMAGE_OVERRIDES[id] || []),
      ...(domain ? logoSources(domain) : []),
    ];
  }

  function logoSources(domain) {
    if (!domain) return [];
    return [
      `https://logo.clearbit.com/${domain}`,
      `https://www.google.com/s2/favicons?domain=${domain}&sz=256`,
      `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    ];
  }

  function loadLogo(id) {
    if (logoCache.has(id)) return;
    const sources = logoSourcesFor(id);
    if (sources.length === 0) {
      logoCache.set(id, { img: null, failed: true });
      return;
    }
    const entry = { img: null, failed: false };
    logoCache.set(id, entry);

    let i = 0;
    const tryNext = () => {
      if (i >= sources.length) {
        entry.failed = true;
        return;
      }
      const url = sources[i++];
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (img.naturalWidth > 1 && img.naturalHeight > 1) {
          entry.img = img;
          // Nudge the simulation so the canvas redraws and shows the new logo
          requestRedraw();
        } else {
          tryNext();
        }
      };
      img.onerror = () => tryNext();
      img.src = url;
    };
    tryNext();
  }

  // Debounced reheat — called when logos finish loading after sim has cooled
  let reheatTimer = null;
  let Graph = null;
  function requestRedraw() {
    if (reheatTimer) return;
    reheatTimer = setTimeout(() => {
      reheatTimer = null;
      if (Graph && typeof Graph.d3ReheatSimulation === "function") {
        Graph.d3ReheatSimulation();
      }
    }, 120);
  }

  // ----- Initialize force graph -----
  const container = document.getElementById("graph");
  Graph = ForceGraph()(container);

  let highlightNodes = new Set();
  let highlightLinks = new Set();
  let hoveredNode = null;

  Graph
    .graphData({
      nodes: DATA.nodes.map(n => ({ ...n })),
      links: DATA.links.map(l => ({ ...l })),
    })
    .backgroundColor("#0b0d12")
    .nodeId("id")
    .nodeRelSize(1)
    .nodeVal(n => Math.pow(radiusForNode(n), 2))
    .nodeCanvasObjectMode(() => "replace")
    .nodeCanvasObject((node, ctx) => drawBubble(node, ctx))
    .nodePointerAreaPaint((node, color, ctx) => {
      const r = radiusForNode(node);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, 2 * Math.PI);
      ctx.fill();
    })
    .nodeLabel(n => {
      const tag = TYPE_LABEL[n.type] || "";
      return `<div style="background:#181c25;color:#e6e9ef;padding:6px 10px;border-radius:6px;border:1px solid #232836;font-size:12px;font-family:-apple-system,BlinkMacSystemFont,sans-serif">
        <div style="font-weight:600">${escapeHtml(n.label)}</div>
        <div style="font-size:11px;color:#9aa3b2;margin-top:2px">${tag}${n.ticker ? " · " + n.ticker : ""}</div>
      </div>`;
    })
    .linkSource("source")
    .linkTarget("target")
    .linkColor(l => {
      const id = linkId(l);
      if (highlightLinks.size === 0) return linkBaseColor(l);
      return highlightLinks.has(id) ? linkHighlightColor(l) : "rgba(80,85,95,0.05)";
    })
    .linkWidth(l => {
      const id = linkId(l);
      const highlighted = highlightLinks.has(id);
      if (l.type === "land_share") return highlighted ? 3.2 : 1.8;
      if (l.type === "example") return highlighted ? 1.6 : 0.7;
      if (l.type === "equity") return highlighted ? 1.6 : 0.4;
      if (l.type === "subsidiary") return highlighted ? 3 : 1.8;
      return highlighted ? 1.6 : 0.7;
    })
    .linkLineDash(l => (l.type === "equity" || l.type === "example" ? [2, 4] : null))
    .linkDirectionalParticles(l => (highlightLinks.has(linkId(l)) ? 2 : 0))
    .linkDirectionalParticleWidth(2)
    .linkDirectionalParticleColor(l => linkHighlightColor(l))
    .onNodeHover(node => {
      hoveredNode = node;
      container.style.cursor = node ? "pointer" : "default";
    })
    .onNodeClick(node => {
      selectNode(node.id);
      Graph.centerAt(node.x, node.y, 600);
      Graph.zoom(zoomForNode(node), 600);
    })
    .onBackgroundClick(() => clearSelection())
    .cooldownTime(20000);

  // Kick off logo loads after the graph exists so image onload can redraw immediately.
  for (const n of DATA.nodes) loadLogo(n.id);

  // ----- Force tuning for "bubbles" feel -----
  // Equity links exist visually but barely pull (so investors don't form a nucleus).
  // Brand/subsidiary links pull moderately so each parent has its own loose cluster.
  configureForces();

  setTimeout(() => Graph.zoomToFit(800, 80), 1500);
  setTimeout(() => hideStatus(), 1800);

  function configureForces() {
    Graph.d3Force("charge").strength(n => {
      if (activeMode === "realty") {
        if (n.type === "land_base") return -760;
        if (n.type === "private_owner") return -230;
        return -430;
      }
      if (n.type === "investor") return -520;
      if (n.type === "brand") return -260;
      return -460;
    });
    Graph.d3Force("link")
      .distance(l => {
        if (l.type === "equity") return 420;
        if (l.type === "land_share") return 170;
        if (l.type === "example") return 230;
        if (l.type === "subsidiary") return 150;
        return 150;
      })
      .strength(l => {
        if (l.type === "equity") return 0.012;
        if (l.type === "land_share") return 0.18;
        if (l.type === "example") return 0.055;
        if (l.type === "subsidiary") return 0.18;
        return 0.14;
      });
    if (window.d3 && typeof window.d3.forceCollide === "function") {
      Graph.d3Force("collision", window.d3.forceCollide(n => radiusForNode(n) + 22).strength(1).iterations(4));
    }
    Graph.d3VelocityDecay(0.28);
  }

  // ----- Bubble drawing -----
  function drawBubble(node, ctx) {
    const r = radiusForNode(node);
    const x = node.x, y = node.y;
    const isHighlighted = highlightNodes.size === 0 || highlightNodes.has(node.id);
    const isHovered = hoveredNode && hoveredNode.id === node.id;
    const drawR = isHovered ? r * 1.12 : r;
    const accent = COLORS[node.type] || "#888";

    // Outer glow for highlighted / investor / hovered nodes
    if (isHovered || (highlightNodes.has(node.id) && highlightNodes.size > 0)) {
      ctx.save();
      ctx.shadowColor = node.type === "investor" ? "#ef4444" : "#f59e0b";
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(x, y, drawR, 0, 2 * Math.PI);
      ctx.fillStyle = "rgba(0,0,0,0)";
      ctx.fill();
      ctx.restore();
    }

    // Bubble body — radial gradient gives the glassy/bubble feel
    const grad = ctx.createRadialGradient(
      x - drawR * 0.35, y - drawR * 0.35, drawR * 0.1,
      x, y, drawR
    );
    if (isHighlighted) {
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.55, "#f4f5f8");
      grad.addColorStop(1, "#dde0e6");
    } else {
      grad.addColorStop(0, "#3b3f4a");
      grad.addColorStop(1, "#1a1d26");
    }
    ctx.beginPath();
    ctx.arc(x, y, drawR, 0, 2 * Math.PI);
    ctx.fillStyle = grad;
    ctx.fill();

    // Ring (colored by node type; gold if selected/highlighted)
    ctx.lineWidth = isHovered ? 2.2 : 1.4;
    ctx.strokeStyle = isHighlighted
      ? (highlightNodes.has(node.id) && highlightNodes.size > 0 ? "#f59e0b" : accent)
      : "rgba(80,85,95,0.6)";
    ctx.stroke();

    // Logo (clipped to inner circle). Brand fallbacks use readable text, not generic icons.
    const cache = logoCache.get(node.id);
    if (isHighlighted && node.type === "brand") {
      drawBrandContent(node, cache && cache.img, ctx, x, y, drawR, accent);
    } else if (isHighlighted && cache && cache.img) {
      drawLogoImage(cache.img, ctx, x, y, drawR);
    } else if (isHighlighted) {
      drawTextMark(node, ctx, x, y, drawR, accent);
    }

    // Caption below company / investor nodes only. Brand names live inside bubbles.
    if (isHighlighted && node.type !== "brand") {
      ctx.fillStyle = "rgba(230,233,239,0.85)";
      ctx.font = `600 ${Math.max(9, drawR * 0.44)}px -apple-system, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      drawWrappedLabel(ctx, node.label, x, y + drawR + 4, drawR * 3.3, Math.max(10, drawR * 0.52));
    }
  }

  // ----- Helpers -----
  function radiusForNode(node) {
    if (activeMode === "realty" && Number.isFinite(node.acres)) {
      return radiusForAcres(node.acres, node.type) + radiusForConnections(node.id) * 0.45;
    }
    const connectionBoost = radiusForConnections(node.id);
    if (node.type === "conglomerate" || node.type === "private_company") {
      return radiusForRevenue(SIZE_METRIC[node.id] && SIZE_METRIC[node.id].revenue) + connectionBoost;
    }
    if (node.type === "subsidiary" && SIZE_METRIC[node.id]) {
      return radiusForRevenue(SIZE_METRIC[node.id].revenue) * 0.82 + connectionBoost;
    }
    if (node.type === "investor") {
      return Math.min(78, RADIUS.investor + connectionBoost * 2.2);
    }
    return RADIUS[node.type] || 14;
  }

  function radiusForAcres(acres, type) {
    if (type === "land_base") return 72;
    const min = type === "private_owner" ? 18 : 24;
    const max = type === "real_estate" || type === "public_owner" ? 58 : 42;
    return Math.max(min, Math.min(max, 12 + Math.log10(acres + 1) * 13));
  }

  function radiusForRevenue(revenue) {
    if (!revenue) return 22;
    return Math.max(20, Math.min(46, 18 + Math.log10(revenue + 1) * 14));
  }

  function radiusForConnections(id) {
    const score = connectionScore(id);
    if (!score) return 0;
    return Math.log1p(score) / Math.log1p(maxConnectionScore) * 14;
  }

  function connectionScore(id) {
    return (outEdges.get(id) || []).reduce((sum, link) => {
      if (link.type === "equity") return sum + 1.2;
      if (link.type === "subsidiary") return sum + 2.5;
      return sum + 1.7;
    }, 0);
  }

  function sizeValue(id) {
    const node = nodeById.get(id);
    if (node && Number.isFinite(node.acres)) return node.acres;
    return (SIZE_METRIC[id] && SIZE_METRIC[id].revenue) || 0;
  }

  function sizeLabel(node) {
    if (Number.isFinite(node.acres)) {
      const total = DATA.meta && DATA.meta.totalAcres;
      const pct = total ? ` · ${formatPct(node.acres / total * 100)} of U.S. land` : "";
      return `Approx. acres: ${formatAcres(node.acres)}${pct}`;
    }
    const metric = SIZE_METRIC[node.id];
    if (!metric) return "";
    return `Approx. annual ${metric.label}: $${formatBillions(metric.revenue)}`;
  }

  function formatBillions(value) {
    return value >= 10 ? `${Math.round(value)}B` : `${value.toFixed(value >= 1 ? 1 : 2)}B`;
  }

  function formatAcres(value) {
    if (value >= 1000) return `${(value / 1000).toFixed(value >= 10000 ? 0 : 2)}B acres`;
    if (value >= 1) return `${value.toFixed(value >= 10 ? 0 : value >= 2 ? 1 : 2)}M acres`;
    return `${Math.round(value * 1000).toLocaleString()}K acres`;
  }

  function formatPct(value) {
    if (value >= 10) return `${value.toFixed(1)}%`;
    if (value >= 1) return `${value.toFixed(2)}%`;
    return `${value.toFixed(3)}%`;
  }

  function showStatus(message, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.toggle("error", isError);
    statusEl.classList.remove("hidden");
  }

  function hideStatus() {
    if (!statusEl) return;
    statusEl.classList.add("hidden");
  }

  function drawBrandContent(node, img, ctx, x, y, r, color) {
    if (img) {
      drawLogoImage(img, ctx, x, y, r * 1.02);
    } else {
      drawBubbleLabel(ctx, node.label, x, y, r * 1.55, r * 0.34, color);
    }
  }

  function drawLogoImage(img, ctx, x, y, r) {
    const padR = r * 0.82;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, padR, 0, 2 * Math.PI);
    ctx.clip();
    const aspect = img.naturalWidth / img.naturalHeight;
    let w, h;
    if (aspect >= 1) {
      w = padR * 1.85;
      h = w / aspect;
    } else {
      h = padR * 1.85;
      w = h * aspect;
    }
    ctx.drawImage(img, x - w / 2, y - h / 2, w, h);
    ctx.restore();
  }

  function drawTextMark(node, ctx, x, y, r, color) {
    const mark = getShortMark(node.label);
    ctx.fillStyle = color;
    ctx.font = `800 ${Math.max(10, r * 0.62)}px -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(mark, x, y);
  }

  function drawBubbleLabel(ctx, label, x, y, maxWidth, maxFontSize, color) {
    const text = String(label || "?").replace(/\([^)]*\)/g, "").trim();
    const words = text.split(/\s+/).filter(Boolean);
    const candidates = [];
    if (words.length > 1) candidates.push(words.slice(0, 2).join(" "));
    candidates.push(text);
    candidates.push(getShortMark(text));

    ctx.save();
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (const candidate of candidates) {
      for (let size = maxFontSize; size >= 7; size -= 1) {
        ctx.font = `800 ${size}px -apple-system, BlinkMacSystemFont, sans-serif`;
        if (ctx.measureText(candidate).width <= maxWidth) {
          ctx.fillText(candidate, x, y);
          ctx.restore();
          return;
        }
      }
    }

    ctx.font = "800 7px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(getShortMark(text), x, y);
    ctx.restore();
  }

  function getShortMark(label) {
    const cleaned = String(label || "?")
      .replace(/\([^)]*\)/g, "")
      .replace(/[^a-z0-9+&]/gi, " ")
      .trim();
    const words = cleaned.split(/\s+/).filter(Boolean);
    if (words.length === 0) return "?";
    if (words.length === 1) return words[0].slice(0, 4).toUpperCase();
    return words.slice(0, 2).map(word => word.charAt(0)).join("").toUpperCase();
  }

  function drawWrappedLabel(ctx, label, x, y, maxWidth, lineHeight) {
    const words = String(label).split(/\s+/);
    const lines = [];
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width <= maxWidth || !line) {
        line = next;
      } else {
        lines.push(line);
        line = word;
      }
    }
    if (line) lines.push(line);
    for (let i = 0; i < Math.min(lines.length, 2); i += 1) {
      ctx.fillText(lines[i], x, y + i * lineHeight);
    }
  }

  function linkId(l) {
    const s = typeof l.source === "object" ? l.source.id : l.source;
    const t = typeof l.target === "object" ? l.target.id : l.target;
    return `${s}->${t}`;
  }

  function linkBaseColor(l) {
    if (l.type === "land_share") return "rgba(20,184,166,0.42)";
    if (l.type === "example") return "rgba(249,115,22,0.3)";
    if (l.type === "equity") return "rgba(239,68,68,0.22)";
    if (l.type === "subsidiary") return "rgba(168,85,247,0.55)";
    return "rgba(155,160,170,0.22)";
  }

  function linkHighlightColor(l) {
    if (l.type === "land_share") return "#14b8a6";
    if (l.type === "example") return "#f97316";
    if (l.type === "equity") return "#ef4444";
    if (l.type === "subsidiary") return "#a855f7";
    return "#f59e0b";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  function buildPanelNodeButton(node, onClick) {
    const btn = document.createElement("button");
    btn.className = "node-link node-link-with-thumb";
    btn.onclick = onClick;

    const thumb = document.createElement("span");
    thumb.className = "node-thumb";
    const fallbackMark = getShortMark(node.label);

    const sources = logoSourcesFor(node.id);
    if (sources.length) {
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      let sourceIndex = 0;
      img.onerror = () => {
        sourceIndex += 1;
        if (sourceIndex < sources.length) {
          img.src = sources[sourceIndex];
        } else {
          img.remove();
          thumb.classList.add("node-thumb-fallback");
          thumb.textContent = fallbackMark;
        }
      };
      img.src = sources[sourceIndex];
      thumb.appendChild(img);
    } else {
      thumb.classList.add("node-thumb-fallback");
      thumb.textContent = fallbackMark;
    }

    const label = document.createElement("span");
    label.className = "node-link-label";
    label.textContent = node.label;

    btn.appendChild(thumb);
    btn.appendChild(label);
    return btn;
  }

  // ----- Selection / highlight -----
  function selectNode(id) {
    highlightNodes = new Set();
    highlightLinks = new Set();
    highlightNodes.add(id);

    for (const l of outEdges.get(id) || []) {
      const tid = typeof l.target === "object" ? l.target.id : l.target;
      highlightNodes.add(tid);
      highlightLinks.add(linkId(l));
    }
    for (const l of inEdges.get(id) || []) {
      const sid = typeof l.source === "object" ? l.source.id : l.source;
      highlightNodes.add(sid);
      highlightLinks.add(linkId(l));
    }

    const chain = traceToTop(id);
    for (const node of chain) {
      highlightNodes.add(node.id);
      if (node.via) highlightLinks.add(node.via);
    }

    renderPanel(id, chain);
    requestRedraw();
  }

  function clearSelection() {
    highlightNodes = new Set();
    highlightLinks = new Set();
    showEmptyPanel();
    Graph.zoomToFit(600, 80);
    requestRedraw();
  }

  function traceToTop(startId) {
    const chain = [];
    const visited = new Set([startId]);
    let cur = startId;

    while (true) {
      const incoming = (inEdges.get(cur) || []).filter(l => l.type !== "equity");
      if (incoming.length === 0) break;
      const parentLink = incoming.find(l => {
        const sid = typeof l.source === "object" ? l.source.id : l.source;
        return !visited.has(sid);
      });
      if (!parentLink) break;
      const sid = typeof parentLink.source === "object" ? parentLink.source.id : parentLink.source;
      chain.push({ id: sid, via: linkId(parentLink), type: parentLink.type, pct: parentLink.pct });
      visited.add(sid);
      cur = sid;
    }

    const investorLinks = (inEdges.get(cur) || []).filter(l => l.type === "equity");
    for (const l of investorLinks) {
      const sid = typeof l.source === "object" ? l.source.id : l.source;
      chain.push({ id: sid, via: linkId(l), type: "equity", pct: l.pct });
    }
    return chain;
  }

  // ----- Panel rendering -----
  const panelEl = document.getElementById("panel");
  const emptyEl = panelEl.querySelector(".panel-empty");
  const contentEl = panelEl.querySelector(".panel-content");
  const nameEl = document.getElementById("p-name");
  const typeEl = document.getElementById("p-type");
  const ownerLabelEl = document.getElementById("p-owner-label");
  const noteEl = document.getElementById("p-note");
  const sizeEl = document.getElementById("p-size");
  const healthSection = document.getElementById("p-health-section");
  const healthEl = document.getElementById("p-health");
  const ownersSection = document.getElementById("p-owners-section");
  const ownersList = document.getElementById("p-owners");
  const ownsSection = document.getElementById("p-owns-section");
  const ownsList = document.getElementById("p-owns");
  const chainSection = document.getElementById("p-chain-section");
  const chainList = document.getElementById("p-chain");

  function showEmptyPanel() {
    panelEl.classList.add("empty");
    renderEmptyPanel();
    emptyEl.hidden = false;
    contentEl.hidden = true;
  }

  function renderEmptyPanel() {
    if (activeMode === "realty") {
      emptyEl.innerHTML = `
        <h2>Click any node</h2>
        <p>Tap a land class, agency, or owner example to see approximate acres and percent of the U.S. land base.</p>

        <h3>Start with</h3>
        <div class="starter-grid">
          <button class="starter-button" data-start-node="weyerhaeuser">Weyerhaeuser</button>
          <button class="starter-button" data-start-node="kroenke">Stan Kroenke</button>
          <button class="starter-button" data-start-node="emmerson">Sierra Pacific</button>
          <button class="starter-button" data-start-node="john_malone">John Malone</button>
          <button class="starter-button" data-start-node="blm">BLM</button>
        </div>

        <h3>Legend</h3>
        <ul class="legend">
          <li><span class="dot dot-land"></span> National / land-use category</li>
          <li><span class="dot dot-public"></span> Public or trust owner</li>
          <li><span class="dot dot-agency"></span> Federal agency</li>
          <li><span class="dot dot-realestate"></span> Private owner example</li>
        </ul>

        <h3>Edges</h3>
        <ul class="legend">
          <li><span class="edge edge-subsidiary"></span> Share of parent category</li>
          <li><span class="edge edge-equity"></span> Example owner, not additive</li>
        </ul>

        <p class="footnote">${escapeHtml(DATA.meta && DATA.meta.footnote || "")}</p>
        <p class="footnote">Sources: ${sourceLinksHtml()}</p>
      `;
      bindStarterButtons();
      return;
    }

    emptyEl.innerHTML = `
      <h2>Click any node</h2>
      <p>
        Tap a brand to trace it up to its parent company — and from there, to the
        institutional investors that own a slice of nearly every public US corporation.
      </p>

      <h3>Start with</h3>
      <div class="starter-grid">
        <button class="starter-button" data-start-node="b_oreo">Oreo</button>
        <button class="starter-button" data-start-node="b_tide">Tide</button>
        <button class="starter-button" data-start-node="m_cnn">CNN</button>
        <button class="starter-button" data-start-node="b_coke">Coca-Cola</button>
        <button class="starter-button" data-start-node="m_disneyplus">Disney+</button>
        <button class="starter-button" data-start-node="b_dove">Dove</button>
      </div>

      <h3>Legend</h3>
      <ul class="legend">
        <li><span class="dot dot-investor"></span> Institutional investor</li>
        <li><span class="dot dot-conglomerate"></span> Public parent company</li>
        <li><span class="dot dot-private"></span> Private company</li>
        <li><span class="dot dot-subsidiary"></span> Subsidiary</li>
        <li><span class="dot dot-brand"></span> Brand</li>
      </ul>

      <h3>Edges</h3>
      <ul class="legend">
        <li><span class="edge edge-equity"></span> Equity stake (dashed)</li>
        <li><span class="edge edge-subsidiary"></span> Subsidiary</li>
        <li><span class="edge edge-brand"></span> Owns brand</li>
      </ul>

      <p class="footnote">
        Institutional ownership percentages are approximate, drawn from publicly
        disclosed 13F filings. Parent-company bubble size is scaled by approximate
        annual revenue and number of owned / connected brands. Illustrative — not
        investment advice.
      </p>
    `;
    bindStarterButtons();
  }

  function sourceLinksHtml() {
    const sources = DATA.meta && DATA.meta.sources;
    if (!Array.isArray(sources) || !sources.length) return "see dataset notes";
    return sources
      .map(source => `<a class="health-source" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a>`)
      .join(" · ");
  }

  function renderPanel(id, chain) {
    const node = nodeById.get(id);
    if (!node) return;

    panelEl.classList.remove("empty");
    emptyEl.hidden = true;
    contentEl.hidden = false;

    nameEl.textContent = node.label;
    typeEl.textContent = (TYPE_LABEL[node.type] || "") + (node.ticker ? "  ·  " + node.ticker : "");
    const ownerText = ownershipLabelFor(node);
    ownerLabelEl.textContent = ownerText;
    ownerLabelEl.style.display = ownerText ? "inline-flex" : "none";
    noteEl.className = "p-note";
    noteEl.textContent = node.note || "";
    noteEl.style.display = node.note ? "block" : "none";
    const sizeText = sizeLabel(node);
    sizeEl.textContent = sizeText;
    sizeEl.style.display = sizeText ? "block" : "none";
    if (activeMode === "brands") {
      renderHealthSignals(node);
    } else {
      healthSection.hidden = true;
      healthEl.innerHTML = "";
    }

    const incoming = sortedLinks(inEdges.get(id) || [], "source");
    if (incoming.length) {
      ownersSection.hidden = false;
      setSectionHeading(ownersSection, node.type === "brand" ? "Brand owner / holders" : "Owned / held by");
      ownersList.innerHTML = "";
      for (const l of incoming) {
        const sid = typeof l.source === "object" ? l.source.id : l.source;
        const src = nodeById.get(sid);
        const li = document.createElement("li");
        li.appendChild(buildPanelNodeButton(src, () => selectNode(sid)));
        if (Number.isFinite(l.pct)) {
          const pct = document.createElement("span");
          pct.className = "pct";
          pct.textContent = "~" + l.pct + "%";
          li.appendChild(pct);
        } else if (l.type === "subsidiary") {
          const tag = document.createElement("span");
          tag.className = "pct";
          tag.style.color = "#a855f7";
          tag.textContent = "subsidiary";
          li.appendChild(tag);
        } else if (l.type === "example") {
          const tag = document.createElement("span");
          tag.className = "pct";
          tag.style.color = "#f97316";
          tag.textContent = "example";
          li.appendChild(tag);
        }
        appendMetric(li, src);
        ownersList.appendChild(li);
      }
    } else {
      ownersSection.hidden = true;
    }

    const outgoing = sortedLinks(outEdges.get(id) || [], "target");
    if (outgoing.length) {
      ownsSection.hidden = false;
      setSectionHeading(ownsSection, node.type === "investor" ? "Connected companies" : "Owns / connects to");
      ownsList.innerHTML = "";
      for (const l of outgoing) {
        const tid = typeof l.target === "object" ? l.target.id : l.target;
        const tgt = nodeById.get(tid);
        const li = document.createElement("li");
        li.appendChild(buildPanelNodeButton(tgt, () => selectNode(tid)));
        if (Number.isFinite(l.pct)) {
          const pct = document.createElement("span");
          pct.className = "pct";
          pct.textContent = "~" + l.pct + "%";
          li.appendChild(pct);
        } else if (l.type === "example") {
          const tag = document.createElement("span");
          tag.className = "pct";
          tag.style.color = "#f97316";
          tag.textContent = "example";
          li.appendChild(tag);
        }
        appendMetric(li, tgt);
        ownsList.appendChild(li);
      }
    } else {
      ownsSection.hidden = true;
    }

    if (chain && chain.length) {
      chainSection.hidden = false;
      chainList.innerHTML = "";
      for (const step of chain) {
        const stepNode = nodeById.get(step.id);
        if (!stepNode) continue;
        const li = document.createElement("li");
        li.appendChild(buildPanelNodeButton(stepNode, () => selectNode(stepNode.id)));
        if (Number.isFinite(step.pct)) {
          const pct = document.createElement("span");
          pct.className = "pct";
          pct.textContent = "~" + step.pct + "%";
          li.appendChild(pct);
        }
        appendMetric(li, stepNode);
        chainList.appendChild(li);
      }
    } else {
      chainSection.hidden = true;
    }
  }

  function renderHealthSignals(node) {
    const signals = healthSignalsFor(node);
    healthEl.innerHTML = "";
    healthSection.hidden = false;

    if (!signals.length) {
      const empty = document.createElement("p");
      empty.className = "health-empty";
      empty.textContent = node.type === "brand"
        ? "No category-level cancer, heavy-metal, or sugary-drink signal is tagged for this brand in this educational snapshot."
        : "No tagged brand in this visible ownership cluster has a category-level health signal in this educational snapshot.";
      healthEl.appendChild(empty);
      return;
    }

    const list = document.createElement("div");
    list.className = "health-list";
    for (const item of signals) {
      const signal = HEALTH_SIGNAL_LIBRARY[item.id];
      if (!signal) continue;

      const card = document.createElement("article");
      card.className = `health-card health-${signal.level}`;

      const title = document.createElement("div");
      title.className = "health-title";
      const strong = document.createElement("strong");
      strong.textContent = signal.title;
      const badge = document.createElement("span");
      badge.className = "health-badge";
      badge.textContent = signal.badge;
      title.appendChild(strong);
      title.appendChild(badge);

      const summary = document.createElement("p");
      summary.textContent = item.brands && item.brands.length
        ? `${signal.summary} Tagged brands here: ${item.brands.join(", ")}.`
        : signal.summary;

      const source = HEALTH_SOURCES[signal.source];
      const link = document.createElement("a");
      link.className = "health-source";
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.label;

      card.appendChild(title);
      card.appendChild(summary);
      card.appendChild(link);
      list.appendChild(card);
    }
    healthEl.appendChild(list);

    const footnote = document.createElement("p");
    footnote.className = "health-footnote";
    footnote.textContent = "Signals are category-level risk markers for learning and comparison, not medical advice or a claim that every product under a brand contains the same chemical level.";
    healthEl.appendChild(footnote);
  }

  function healthSignalsFor(node) {
    const direct = HEALTH_RISK_BY_NODE[node.id] || [];
    if (direct.length) return direct.map(id => ({ id }));

    if (node.type === "brand") return [];

    const grouped = new Map();
    const children = ownedBrandDescendants(node.id);
    for (const child of children) {
      const riskIds = HEALTH_RISK_BY_NODE[child.id] || [];
      for (const riskId of riskIds) {
        if (!grouped.has(riskId)) grouped.set(riskId, []);
        grouped.get(riskId).push(child.label);
      }
    }

    return [...grouped.entries()]
      .map(([id, brands]) => ({ id, brands: brands.slice(0, 6) }))
      .sort((a, b) => signalRank(a.id) - signalRank(b.id));
  }

  function ownedBrandDescendants(id) {
    const results = [];
    const queue = [id];
    const visited = new Set([id]);

    while (queue.length) {
      const cur = queue.shift();
      for (const link of outEdges.get(cur) || []) {
        if (link.type === "equity") continue;
        const targetId = typeof link.target === "object" ? link.target.id : link.target;
        if (visited.has(targetId)) continue;
        visited.add(targetId);
        const target = nodeById.get(targetId);
        if (!target) continue;
        if (target.type === "brand") results.push(target);
        queue.push(targetId);
      }
    }

    return results;
  }

  function signalRank(id) {
    const signal = HEALTH_SIGNAL_LIBRARY[id];
    if (!signal) return 99;
    if (signal.level === "high") return 0;
    if (signal.level === "watch") return 1;
    return 2;
  }

  function setSectionHeading(section, text) {
    const heading = section.querySelector("h3");
    if (heading) heading.textContent = text;
  }

  function ownershipLabelFor(node) {
    if (activeMode === "realty") {
      if (node.id === "us_land") return "Baseline for percent-of-America calculations";
      if (Number.isFinite(node.acres)) {
        const total = DATA.meta && DATA.meta.totalAcres;
        const share = total ? `${formatPct(node.acres / total * 100)} of U.S. land` : "land ownership snapshot";
        const path = ownershipPathFor(node.id);
        if (path.length) return `${share} · under ${path.map(item => item.label).join(" → ")}`;
        return share;
      }
      return "";
    }

    if (node.type === "brand" || node.type === "subsidiary") {
      const path = ownershipPathFor(node.id);
      if (!path.length) return "";
      return `${node.type === "brand" ? "Brand owner" : "Owned by"}: ${path.map(item => item.label).join(" → ")}`;
    }

    const ownedBrands = ownedBrandDescendants(node.id);
    if (ownedBrands.length) {
      return `Owns or controls ${ownedBrands.length} brand${ownedBrands.length === 1 ? "" : "s"} in this map`;
    }

    const equityCount = (outEdges.get(node.id) || []).filter(link => link.type === "equity").length;
    if (equityCount) return `Holds reported stakes in ${equityCount} compan${equityCount === 1 ? "y" : "ies"} in this map`;

    return "";
  }

  function ownershipPathFor(id) {
    const path = [];
    const visited = new Set([id]);
    let cur = id;

    while (true) {
      const parentLink = (inEdges.get(cur) || []).find(link => {
        if (link.type === "equity") return false;
        const sourceId = typeof link.source === "object" ? link.source.id : link.source;
        return !visited.has(sourceId);
      });
      if (!parentLink) break;
      const sourceId = typeof parentLink.source === "object" ? parentLink.source.id : parentLink.source;
      const parent = nodeById.get(sourceId);
      if (!parent) break;
      path.push(parent);
      visited.add(sourceId);
      cur = sourceId;
    }

    return path;
  }

  function sortedLinks(links, endpoint) {
    return [...links].sort((a, b) => {
      const aid = typeof a[endpoint] === "object" ? a[endpoint].id : a[endpoint];
      const bid = typeof b[endpoint] === "object" ? b[endpoint].id : b[endpoint];
      const sizeDiff = sizeValue(bid) - sizeValue(aid);
      if (sizeDiff !== 0) return sizeDiff;
      const an = nodeById.get(aid);
      const bn = nodeById.get(bid);
      return (an ? an.label : aid).localeCompare(bn ? bn.label : bid);
    });
  }

  function appendMetric(li, node) {
    if (Number.isFinite(node.acres)) {
      const span = document.createElement("span");
      span.className = "metric";
      span.textContent = formatAcres(node.acres);
      li.appendChild(span);
      return;
    }
    const metric = SIZE_METRIC[node.id];
    if (!metric) return;
    const span = document.createElement("span");
    span.className = "metric";
    span.textContent = "$" + formatBillions(metric.revenue);
    li.appendChild(span);
  }

  function riskSignalsForSort(mode, riskIds) {
    const ids = [...riskIds];
    if (mode === "overall") return ids;
    if (mode === "cancer") return ids.filter(id => id === "processedMeat" || id === "redMeat" || id === "acrylamide");
    return ids.filter(id => id === mode);
  }

  function riskScore(riskIds) {
    return riskIds.reduce((score, id) => {
      if (id === "processedMeat") return score + 100;
      if (id === "redMeat") return score + 70;
      if (id === "acrylamide") return score + 60;
      if (id === "heavyMetals") return score + 55;
      if (id === "sugaryDrinkDisease") return score + 25;
      return score;
    }, 0);
  }

  function riskIndexEntries(mode) {
    return DATA.nodes
      .filter(node => node.type === "brand")
      .map(node => {
        const allRiskIds = HEALTH_RISK_BY_NODE[node.id] || [];
        const riskIds = riskSignalsForSort(mode, allRiskIds);
        return { node, riskIds, score: riskScore(riskIds) };
      })
      .filter(entry => entry.riskIds.length)
      .sort((a, b) => {
        const scoreDiff = b.score - a.score;
        if (scoreDiff !== 0) return scoreDiff;
        return a.node.label.localeCompare(b.node.label);
      });
  }

  function showRiskIndex() {
    const mode = riskSortEl.value || "overall";
    const labels = {
      overall: "Overall chemical risk",
      cancer: "Cancer signals",
      heavyMetals: "Heavy metals",
      acrylamide: "Acrylamide",
      sugaryDrinkDisease: "Disease links",
    };
    const entries = riskIndexEntries(mode);

    panelEl.classList.remove("empty");
    emptyEl.hidden = true;
    contentEl.hidden = false;

    nameEl.textContent = "Chemical risk index";
    typeEl.textContent = labels[mode] || labels.overall;
    ownerLabelEl.style.display = "none";
    noteEl.className = "search-summary";
    noteEl.textContent = entries.length
      ? `${entries.length} tagged brand${entries.length === 1 ? "" : "s"}, sorted by signal strength. Sources are shown on each row.`
      : "No brands match this health-signal sort.";
    noteEl.style.display = "block";
    sizeEl.style.display = "none";
    healthSection.hidden = true;
    ownersSection.hidden = true;
    chainSection.hidden = true;
    ownsSection.hidden = !entries.length;
    setSectionHeading(ownsSection, "Sorted brands");
    ownsList.innerHTML = "";

    highlightNodes = new Set(entries.map(entry => entry.node.id));
    highlightLinks = new Set();

    for (const entry of entries.slice(0, 40)) {
      const li = document.createElement("li");
      li.className = "risk-row";

      const main = document.createElement("div");
      main.className = "risk-row-main";

      const title = document.createElement("div");
      title.className = "risk-row-title";
      title.appendChild(buildPanelNodeButton(entry.node, () => {
        searchEl.value = entry.node.label;
        focusNode(entry.node.id, 1.7);
      }));

      for (const riskId of entry.riskIds) {
        const signal = HEALTH_SIGNAL_LIBRARY[riskId];
        if (!signal) continue;
        const chip = document.createElement("span");
        chip.className = `risk-chip ${signal.level === "high" ? "high" : signal.level === "note" ? "note" : ""}`;
        chip.textContent = signal.badge;
        title.appendChild(chip);
      }

      const owner = document.createElement("div");
      owner.className = "risk-owner";
      owner.textContent = ownershipLabelFor(entry.node);

      const sources = document.createElement("div");
      sources.className = "risk-sources";
      const sourceIds = [...new Set(entry.riskIds.map(id => HEALTH_SIGNAL_LIBRARY[id] && HEALTH_SIGNAL_LIBRARY[id].source).filter(Boolean))];
      for (const sourceId of sourceIds) {
        const source = HEALTH_SOURCES[sourceId];
        if (!source) continue;
        const link = document.createElement("a");
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = source.label;
        sources.appendChild(link);
      }

      main.appendChild(title);
      main.appendChild(owner);
      main.appendChild(sources);
      li.appendChild(main);
      ownsList.appendChild(li);
    }

    requestRedraw();
  }

  function focusNode(id, zoom = 1.7) {
    selectNode(id);
    const live = Graph.graphData().nodes.find(n => n.id === id);
    if (live && live.x != null && live.y != null) {
      Graph.centerAt(live.x, live.y, 600);
      Graph.zoom(zoom, 600);
    }
  }

  function renderSearchResults(matches, query) {
    panelEl.classList.remove("empty");
    emptyEl.hidden = true;
    contentEl.hidden = false;

    nameEl.textContent = matches.length ? "Search results" : "No matches";
    typeEl.textContent = query ? `"${query}"` : "";
    noteEl.className = "search-summary";
    noteEl.textContent = matches.length
      ? `${matches.length} match${matches.length === 1 ? "" : "es"}. Pick one to trace its ownership.`
      : "Try a brand, parent company, channel, newspaper, or investor name.";
    noteEl.style.display = "block";
    ownerLabelEl.style.display = "none";
    sizeEl.style.display = "none";
    healthSection.hidden = true;
    ownersSection.hidden = true;
    chainSection.hidden = true;

    ownsSection.hidden = !matches.length;
    setSectionHeading(ownsSection, "Matches");
    ownsList.innerHTML = "";
    for (const match of matches) {
      const li = document.createElement("li");
      li.appendChild(buildPanelNodeButton(match, () => {
        searchEl.value = match.label;
        focusNode(match.id, zoomForNode(match));
      }));
      appendMetric(li, match);
      ownsList.appendChild(li);
    }
  }

  // ----- Search -----
  const searchEl = document.getElementById("search");
  const riskSortEl = document.getElementById("risk-sort");
  const riskIndexButton = document.getElementById("risk-index");

  riskIndexButton.addEventListener("click", () => {
    searchEl.value = "";
    showRiskIndex();
  });

  riskSortEl.addEventListener("change", () => {
    showRiskIndex();
  });

  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    if (!q) {
      clearSelection();
      return;
    }
    const matches = DATA.nodes.filter(n => searchableNodeText(n).includes(q));
    if (matches.length === 0) {
      highlightNodes = new Set();
      highlightLinks = new Set();
      renderSearchResults([], searchEl.value.trim());
      requestRedraw();
      return;
    }
    if (matches.length === 1 || matches[0].label.toLowerCase() === q) {
      focusNode(matches[0].id, zoomForNode(matches[0]));
      return;
    }
    highlightNodes = new Set(matches.map(m => m.id));
    highlightLinks = new Set();
    renderSearchResults(matches.slice(0, 12), searchEl.value.trim());
    requestRedraw();
  });

  searchEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const q = searchEl.value.trim().toLowerCase();
      const match = DATA.nodes.find(n => n.label.toLowerCase() === q)
                 || DATA.nodes.find(n => n.label.toLowerCase().startsWith(q))
                 || DATA.nodes.find(n => searchableNodeText(n).includes(q));
      if (match) {
        focusNode(match.id, zoomForNode(match));
      }
    }
  });

  function bindStarterButtons() {
    for (const button of document.querySelectorAll("[data-start-node]")) {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-start-node");
        const node = nodeById.get(id);
        if (!node) return;
        searchEl.value = node.label;
        focusNode(id, zoomForNode(node));
      });
    }
  }
  bindStarterButtons();

  document.getElementById("reset").addEventListener("click", () => {
    searchEl.value = "";
    clearSelection();
  });

  for (const button of document.querySelectorAll("[data-map-mode]")) {
    button.addEventListener("click", () => setDatasetMode(button.getAttribute("data-map-mode")));
  }

  function setDatasetMode(mode) {
    if (!DATASETS[mode] || mode === activeMode) return;
    activeMode = mode;
    DATA = DATASETS[mode];
    buildLookups();
    highlightNodes = new Set();
    highlightLinks = new Set();
    hoveredNode = null;
    searchEl.value = "";

    for (const n of DATA.nodes) loadLogo(n.id);
    Graph.graphData({
      nodes: DATA.nodes.map(n => ({ ...n })),
      links: DATA.links.map(l => ({ ...l })),
    });
    configureForces();
    updateChromeForMode();
    showEmptyPanel();
    requestRedraw();
    setTimeout(() => Graph.zoomToFit(700, 80), 200);
  }

  function updateChromeForMode() {
    const meta = DATA.meta || {};
    if (titleEl) titleEl.textContent = meta.title || "Who Owns What";
    if (taglineEl) taglineEl.textContent = meta.tagline || "A map of who actually owns the brands you buy.";
    searchEl.placeholder = meta.searchPlaceholder || "Search a brand (e.g. Oreo, Coca-Cola, CNN)…";
    const realty = activeMode === "realty";
    riskSortEl.style.display = realty ? "none" : "";
    riskIndexButton.style.display = realty ? "none" : "";
    for (const button of document.querySelectorAll("[data-map-mode]")) {
      button.classList.toggle("active", button.getAttribute("data-map-mode") === activeMode);
    }
  }

  function zoomForNode(node) {
    if (activeMode === "realty") {
      if (node.type === "land_base") return 0.9;
      if (node.type === "private_owner") return 1.8;
      return 1.25;
    }
    return node.type === "investor" ? 1.0 : node.type === "brand" ? 1.7 : 1.25;
  }

  function searchableNodeText(node) {
    const parts = [node.label, node.note || "", node.ticker || "", TYPE_LABEL[node.type] || ""];
    if (Number.isFinite(node.acres)) {
      parts.push(formatAcres(node.acres), String(node.acres), "acres", "land realty real estate");
    }
    const direct = HEALTH_RISK_BY_NODE[node.id] || [];
    for (const riskId of direct) {
      const signal = HEALTH_SIGNAL_LIBRARY[riskId];
      if (!signal) continue;
      parts.push(signal.title, signal.badge, signal.summary, ...(signal.terms || []));
    }
    return parts.join(" ").toLowerCase();
  }

  function resize() {
    Graph.width(container.clientWidth).height(container.clientHeight);
  }
  window.addEventListener("resize", resize);
  updateChromeForMode();
  renderEmptyPanel();
  resize();
})();
