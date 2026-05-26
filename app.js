(() => {
  const DATA = window.OWNERSHIP_DATA;
  const DOMAINS = window.LOGO_DOMAINS || {};
  const LOCAL_LOGOS = window.LOGO_ASSETS || {};

  const COLORS = {
    investor: "#ef4444",
    conglomerate: "#3b82f6",
    private_company: "#a855f7",
    subsidiary: "#8b5cf6",
    brand: "#cbd5e1",
  };

  const TYPE_LABEL = {
    investor: "Institutional investor",
    conglomerate: "Public parent company",
    private_company: "Private company",
    subsidiary: "Subsidiary",
    brand: "Brand",
  };

  // Bubble radii (pixels in graph space)
  const RADIUS = {
    investor: 28,
    conglomerate: 24,
    private_company: 22,
    subsidiary: 16,
    brand: 30,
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

  // ----- Build lookups -----
  const nodeById = new Map();
  for (const n of DATA.nodes) nodeById.set(n.id, n);

  const inEdges = new Map();
  const outEdges = new Map();
  for (const n of DATA.nodes) {
    inEdges.set(n.id, []);
    outEdges.set(n.id, []);
  }
  for (const l of DATA.links) {
    outEdges.get(l.source).push(l);
    inEdges.get(l.target).push(l);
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
    .nodeVal(n => Math.pow(RADIUS[n.type] || 14, 2))
    .nodeCanvasObjectMode(() => "replace")
    .nodeCanvasObject((node, ctx) => drawBubble(node, ctx))
    .nodePointerAreaPaint((node, color, ctx) => {
      const r = RADIUS[node.type] || 14;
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
      if (l.type === "equity") return highlighted ? 1.6 : 0.4;
      if (l.type === "subsidiary") return highlighted ? 3 : 1.8;
      return highlighted ? 1.6 : 0.7;
    })
    .linkLineDash(l => (l.type === "equity" ? [2, 4] : null))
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
      Graph.zoom(2.0, 600);
    })
    .onBackgroundClick(() => clearSelection())
    .cooldownTime(20000);

  // Kick off logo loads after the graph exists so image onload can redraw immediately.
  for (const n of DATA.nodes) loadLogo(n.id);

  // ----- Force tuning for "bubbles" feel -----
  // Equity links exist visually but barely pull (so investors don't form a nucleus).
  // Brand/subsidiary links pull moderately so each parent has its own loose cluster.
  Graph.d3Force("charge").strength(-280);
  Graph.d3Force("link")
    .distance(l => {
      if (l.type === "equity") return 260;
      if (l.type === "subsidiary") return 70;
      return 55;
    })
    .strength(l => {
      if (l.type === "equity") return 0.02;
      if (l.type === "subsidiary") return 0.5;
      return 0.55;
    });
  Graph.d3VelocityDecay(0.35);

  setTimeout(() => Graph.zoomToFit(800, 80), 1500);

  // ----- Bubble drawing -----
  function drawBubble(node, ctx) {
    const r = RADIUS[node.type] || 14;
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
    if (l.type === "equity") return "rgba(239,68,68,0.22)";
    if (l.type === "subsidiary") return "rgba(168,85,247,0.55)";
    return "rgba(155,160,170,0.22)";
  }

  function linkHighlightColor(l) {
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
      chain.push({ id: sid, via: linkId(parentLink), type: parentLink.type });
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
  const noteEl = document.getElementById("p-note");
  const ownersSection = document.getElementById("p-owners-section");
  const ownersList = document.getElementById("p-owners");
  const ownsSection = document.getElementById("p-owns-section");
  const ownsList = document.getElementById("p-owns");
  const chainSection = document.getElementById("p-chain-section");
  const chainList = document.getElementById("p-chain");

  function showEmptyPanel() {
    panelEl.classList.add("empty");
    emptyEl.hidden = false;
    contentEl.hidden = true;
  }

  function renderPanel(id, chain) {
    const node = nodeById.get(id);
    if (!node) return;

    panelEl.classList.remove("empty");
    emptyEl.hidden = true;
    contentEl.hidden = false;

    nameEl.textContent = node.label;
    typeEl.textContent = (TYPE_LABEL[node.type] || "") + (node.ticker ? "  ·  " + node.ticker : "");
    noteEl.textContent = node.note || "";
    noteEl.style.display = node.note ? "block" : "none";

    const incoming = inEdges.get(id) || [];
    if (incoming.length) {
      ownersSection.hidden = false;
      ownersList.innerHTML = "";
      for (const l of incoming) {
        const sid = typeof l.source === "object" ? l.source.id : l.source;
        const src = nodeById.get(sid);
        const li = document.createElement("li");
        li.appendChild(buildPanelNodeButton(src, () => selectNode(sid)));
        if (l.type === "equity") {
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
        }
        ownersList.appendChild(li);
      }
    } else {
      ownersSection.hidden = true;
    }

    const outgoing = outEdges.get(id) || [];
    if (outgoing.length) {
      ownsSection.hidden = false;
      ownsList.innerHTML = "";
      for (const l of outgoing) {
        const tid = typeof l.target === "object" ? l.target.id : l.target;
        const tgt = nodeById.get(tid);
        const li = document.createElement("li");
        li.appendChild(buildPanelNodeButton(tgt, () => selectNode(tid)));
        if (l.type === "equity") {
          const pct = document.createElement("span");
          pct.className = "pct";
          pct.textContent = "~" + l.pct + "%";
          li.appendChild(pct);
        }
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
        if (step.pct) {
          const pct = document.createElement("span");
          pct.className = "pct";
          pct.textContent = "~" + step.pct + "%";
          li.appendChild(pct);
        }
        chainList.appendChild(li);
      }
    } else {
      chainSection.hidden = true;
    }
  }

  // ----- Search -----
  const searchEl = document.getElementById("search");
  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    if (!q) {
      clearSelection();
      return;
    }
    const matches = DATA.nodes.filter(n => n.label.toLowerCase().includes(q));
    if (matches.length === 0) return;
    if (matches.length === 1 || matches[0].label.toLowerCase() === q) {
      selectNode(matches[0].id);
      return;
    }
    highlightNodes = new Set(matches.map(m => m.id));
    highlightLinks = new Set();
    requestRedraw();
  });

  searchEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const q = searchEl.value.trim().toLowerCase();
      const match = DATA.nodes.find(n => n.label.toLowerCase() === q)
                 || DATA.nodes.find(n => n.label.toLowerCase().startsWith(q))
                 || DATA.nodes.find(n => n.label.toLowerCase().includes(q));
      if (match) {
        selectNode(match.id);
        const live = Graph.graphData().nodes.find(n => n.id === match.id);
        if (live && live.x != null) {
          Graph.centerAt(live.x, live.y, 600);
          Graph.zoom(2.0, 600);
        }
      }
    }
  });

  document.getElementById("reset").addEventListener("click", () => {
    searchEl.value = "";
    clearSelection();
  });

  function resize() {
    Graph.width(container.clientWidth).height(container.clientHeight);
  }
  window.addEventListener("resize", resize);
  resize();
})();
