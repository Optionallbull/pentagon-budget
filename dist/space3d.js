// ============================================================================
// space3d.js — Interactive 3D Policy Constellation & Confetti Budget Globe
// Inspired by Harvard CID's Globe of Economic Complexity (productspace3D)
// ============================================================================

class PolicySpace3D {
  constructor(canvas, data, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.data = data;
    this.callbacks = callbacks || {};

    this.mode = "productspace3D"; // 'productspace3D' | 'globe3D' | 'tiers3D'
    this.activeIds = new Set();
    this.filterCluster = "all";
    this.filterTier = "all";
    this.filterPillar = "all";
    this.isolateLinks = false;
    this.searchQuery = "";
    this.selectedId = null;
    this.hoveredId = null;

    // Camera & Orbit (framed comfortably for all 7 clusters / 60 nodes)
    this.rotY = 0.42;
    this.rotX = 0.22;
    this.targetRotY = 0.42;
    this.targetRotX = 0.22;
    this.zoom = 0.96;
    this.targetZoom = 0.96;
    this.autoRotate = true;
    this.isDragging = false;
    this.dragMoved = false;
    this.lastX = 0;
    this.lastY = 0;

    // Deficit telemetry for globe3D mode
    this.savedBillions = 0;
    this.deficitPct = data.baseline.deficitPctGdp;

    // Build 3D geometry
    this.nodes = [];
    this.nodeMap = new Map();
    this.projectedNodes = [];
    this.stars = [];
    this.globeDots = [];
    this.deficitDots = [];
    this.time = 0;

    this._initStars();
    this._initNodes();
    this._initGlobeDots();
    this._bindEvents();
    this.resize();
    this._loop();
  }

  _seededRand(seed) {
    let x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }

  _initStars() {
    for (let i = 0; i < 160; i++) {
      const r = 4.6 + this._seededRand(i + 1) * 4.5;
      const theta = this._seededRand(i + 201) * Math.PI * 2;
      const phi = Math.acos(2 * this._seededRand(i + 401) - 1);
      this.stars.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        size: 0.6 + this._seededRand(i + 601) * 1.1,
        alpha: 0.12 + this._seededRand(i + 801) * 0.26
      });
    }
  }

  _initNodes() {
    const { policies, clusters } = this.data;
    const clusterKeys = Object.keys(clusters);
    const byCluster = {};
    clusterKeys.forEach((k) => (byCluster[k] = []));
    policies.forEach((p) => byCluster[p.cluster].push(p));

    // Arrange each cluster into a natural 3D organic constellation around its center
    policies.forEach((p, idx) => {
      const cl = clusters[p.cluster];
      const siblings = byCluster[p.cluster];
      const localIdx = siblings.indexOf(p);
      const n = siblings.length;

      // Golden-angle Fibonacci offset inside cluster
      const golden = Math.PI * (3 - Math.sqrt(5));
      const yOff = 1 - (localIdx / Math.max(n - 1, 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - yOff * yOff));
      const theta = golden * localIdx + idx * 0.35;
      const spread = 0.50 + (p.tier - 1) * 0.13;

      const psPos = {
        x: cl.center[0] * 0.92 + Math.cos(theta) * radiusAtY * spread,
        y: cl.center[1] * 0.92 + yOff * 0.48,
        z: cl.center[2] * 0.92 + Math.sin(theta) * radiusAtY * spread
      };

      // Tier Strata 3D position: 3 crisp horizontal architectural planes across all 7 clusters
      const tierY = p.tier === 1 ? 1.15 : p.tier === 2 ? 0.0 : -1.15;
      const clusterIdx = clusterKeys.indexOf(p.cluster);
      const clusterAngleOffset = (clusterIdx / clusterKeys.length) * Math.PI * 2 - Math.PI;
      const tierSiblings = policies.filter((q) => q.tier === p.tier && q.cluster === p.cluster);
      const tIdx = tierSiblings.indexOf(p);
      const tCount = tierSiblings.length;
      const arcSpan = ((Math.PI * 2) / clusterKeys.length) * 0.78;
      const angle = clusterAngleOffset + ((tIdx + 0.5) / Math.max(tCount, 1) - 0.5) * arcSpan;
      const ringR = 1.42 + (tIdx % 2) * 0.52;

      const tierPos = {
        x: Math.cos(angle) * ringR,
        y: tierY + ((tIdx % 2) - 0.5) * 0.08,
        z: Math.sin(angle) * ringR
      };

      // Visual node weight based on combined fiscal + GDP leverage
      const leverage = Math.abs(p.annualFiscalB) + p.gdpBoostPct * 95;
      const baseRadius = 5.0 + Math.min(9.5, Math.sqrt(Math.max(leverage, 8)) * 0.64);

      const node = {
        policy: p,
        color: cl.color,
        baseRadius,
        psPos,
        tierPos,
        x: psPos.x,
        y: psPos.y,
        z: psPos.z,
        tx: psPos.x,
        ty: psPos.y,
        tz: psPos.z
      };
      this.nodes.push(node);
      this.nodeMap.set(p.id, node);
    });
  }

  _initGlobeDots() {
    // 740 particles on a Fibonacci sphere: 1 dot = $10B of the $7.4T FY 2026 Federal Budget
    const cats = this.data.baseline.categories;
    const totalDots = 740;
    const assignments = [];
    cats.forEach((c) => {
      const count = Math.round(c.amountB / 10);
      for (let i = 0; i < count; i++) assignments.push(c);
    });
    while (assignments.length < totalDots) assignments.push(cats[cats.length - 1]);

    const golden = Math.PI * (3 - Math.sqrt(5));
    const R = 1.72;
    for (let i = 0; i < totalDots; i++) {
      const y = 1 - (i / (totalDots - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const cat = assignments[i];
      this.globeDots.push({
        x: Math.cos(theta) * r * R,
        y: y * R,
        z: Math.sin(theta) * r * R,
        color: cat.color,
        catId: cat.id,
        label: cat.label
      });
    }

    // 198 orbiting deficit particles (1 dot = $10B of the $1.98T FY 2026 deficit)
    const defCount = 198;
    for (let i = 0; i < defCount; i++) {
      const angle = (i / defCount) * Math.PI * 2;
      const band = (i % 3) - 1;
      const radius = 2.28 + band * 0.14;
      const yOff = Math.sin(angle * 3 + band) * 0.16 + band * 0.08;
      this.deficitDots.push({
        index: i,
        angle,
        radius,
        yOff,
        speed: 0.14 + (i % 5) * 0.015
      });
    }
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === "productspace3D") {
      this.nodes.forEach((n) => {
        n.tx = n.psPos.x;
        n.ty = n.psPos.y;
        n.tz = n.psPos.z;
      });
      this.targetRotX = 0.22;
      this.targetZoom = 0.96;
    } else if (mode === "tiers3D") {
      this.nodes.forEach((n) => {
        n.tx = n.tierPos.x;
        n.ty = n.tierPos.y;
        n.tz = n.tierPos.z;
      });
      this.targetRotX = 0.34;
      this.targetZoom = 0.95;
    } else if (mode === "globe3D") {
      this.targetRotX = 0.22;
      this.targetZoom = 1.05;
    }
  }

  setState({ activeIds, filterCluster, filterTier, filterPillar, isolateLinks, searchQuery, selectedId, savedBillions, deficitPct }) {
    if (activeIds) this.activeIds = new Set(activeIds);
    if (filterCluster !== undefined) this.filterCluster = filterCluster;
    if (filterTier !== undefined) this.filterTier = filterTier;
    if (filterPillar !== undefined) this.filterPillar = filterPillar;
    if (isolateLinks !== undefined) this.isolateLinks = isolateLinks;
    if (searchQuery !== undefined) this.searchQuery = searchQuery.trim().toLowerCase();
    if (selectedId !== undefined) this.selectedId = selectedId;
    if (savedBillions !== undefined) this.savedBillions = savedBillions;
    if (deficitPct !== undefined) this.deficitPct = deficitPct;
  }

  focusNode(id) {
    const node = this.nodeMap.get(id);
    if (!node) return;
    this.selectedId = id;
    if (this.mode === "globe3D") {
      this.setMode("productspace3D");
      if (this.callbacks.onModeChange) this.callbacks.onModeChange("productspace3D");
    }
    this.autoRotate = false;
    this.targetRotY = -Math.atan2(node.tx, node.tz);
    this.targetRotX = Math.max(-0.65, Math.min(0.65, node.ty * 0.25));
    this.targetZoom = Math.max(this.targetZoom, 1.12);
  }

  zoomBy(delta) {
    this.targetZoom = Math.max(0.6, Math.min(2.1, this.targetZoom + delta));
  }

  resetView() {
    this.targetRotY = 0.42;
    this.targetRotX = this.mode === "tiers3D" ? 0.34 : 0.22;
    this.targetZoom = 0.96;
    this.autoRotate = true;
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(300, rect.width);
    this.height = Math.max(360, rect.height);
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  _matchesFilter(policy) {
    if (this.filterCluster !== "all" && policy.cluster !== this.filterCluster) return false;
    if (this.filterTier !== "all" && String(policy.tier) !== String(this.filterTier)) return false;
    if (this.filterPillar !== "all" && !(policy.wellbeing || []).includes(this.filterPillar)) return false;
    if (this.searchQuery) {
      const hay = (policy.title + " " + policy.mechanism + " " + policy.sources + " " + policy.code).toLowerCase();
      if (!hay.includes(this.searchQuery)) return false;
    }
    return true;
  }

  _project(x, y, z) {
    // Rotate around Y then X
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;

    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    // Pull camera back so all 7 clusters / 60 nodes fit cleanly inside the viewport
    const camDist = 7.4 / this.zoom;
    const depth = camDist - z2;
    const fov = Math.min(this.width, this.height) * 0.96;
    const scale = fov / Math.max(0.8, depth);

    return {
      sx: this.width * 0.5 + x1 * scale,
      sy: this.height * 0.50 - y2 * scale,
      scale,
      z: z2,
      visible: depth > 0.6
    };
  }

  _bindEvents() {
    window.addEventListener("resize", () => this.resize());

    const pointerDown = (clientX, clientY) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.autoRotate = false;
      this.lastX = clientX;
      this.lastY = clientY;
      this.canvas.style.cursor = "grabbing";
    };

    const pointerMove = (clientX, clientY) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;

      if (this.isDragging) {
        const dx = clientX - this.lastX;
        const dy = clientY - this.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
        this.targetRotY += dx * 0.0065;
        this.targetRotX = Math.max(-1.15, Math.min(1.15, this.targetRotX + dy * 0.0055));
        this.lastX = clientX;
        this.lastY = clientY;
        return;
      }

      if (this.mode !== "globe3D") {
        const hit = this._hitTest(mx, my);
        const newHover = hit ? hit.policy.id : null;
        if (newHover !== this.hoveredId) {
          this.hoveredId = newHover;
          this.canvas.style.cursor = newHover ? "pointer" : "grab";
          if (this.callbacks.onHover) {
            this.callbacks.onHover(hit ? hit.policy : null, mx, my);
          }
        } else if (hit && this.callbacks.onHoverMove) {
          this.callbacks.onHoverMove(mx, my);
        }
      } else {
        this.hoveredId = null;
        this.canvas.style.cursor = "grab";
        if (this.callbacks.onHover) this.callbacks.onHover(null, 0, 0);
      }
    };

    const pointerUp = (clientX, clientY) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.canvas.style.cursor = this.hoveredId ? "pointer" : "grab";

      if (!this.dragMoved && this.mode !== "globe3D") {
        const rect = this.canvas.getBoundingClientRect();
        const hit = this._hitTest(clientX - rect.left, clientY - rect.top);
        if (hit && this.callbacks.onSelect) {
          this.focusNode(hit.policy.id);
          this.callbacks.onSelect(hit.policy);
        }
      }
    };

    this.canvas.addEventListener("mousedown", (e) => pointerDown(e.clientX, e.clientY));
    window.addEventListener("mousemove", (e) => pointerMove(e.clientX, e.clientY));
    window.addEventListener("mouseup", (e) => pointerUp(e.clientX, e.clientY));

    this.canvas.addEventListener("mouseleave", () => {
      if (!this.isDragging) {
        this.hoveredId = null;
        if (this.callbacks.onHover) this.callbacks.onHover(null, 0, 0);
      }
    });

    this.canvas.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) {
          pointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    this.canvas.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length === 1 && this.isDragging) {
          pointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    this.canvas.addEventListener("touchend", (e) => {
      if (e.changedTouches.length === 1) {
        pointerUp(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
      }
    });
  }

  _hitTest(mx, my) {
    for (let i = this.projectedNodes.length - 1; i >= 0; i--) {
      const item = this.projectedNodes[i];
      if (!item.visible) continue;
      const dx = mx - item.sx;
      const dy = my - item.sy;
      const hitR = Math.max(13, item.radius + 5);
      if (dx * dx + dy * dy <= hitR * hitR) return item.node;
    }
    return null;
  }

  _hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  _drawStars() {
    const ctx = this.ctx;
    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const p = this._project(s.x, s.y, s.z);
      if (!p.visible) continue;
      ctx.fillStyle = `rgba(210, 224, 240, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawTierPlanes() {
    const ctx = this.ctx;
    const tiers = [
      { y: 1.15, label: "TIER 1 · COMMON SENSE" },
      { y: 0.0, label: "TIER 2 · STRUCTURAL UPGRADES" },
      { y: -1.15, label: "TIER 3 · SYSTEM REDESIGNS" }
    ];

    tiers.forEach((t) => {
      const segments = 48;
      const r = 2.05;
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const p = this._project(Math.cos(a) * r, t.y, Math.sin(a) * r);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const lblP = this._project(-2.15, t.y, 0);
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(186, 200, 218, 0.6)";
      ctx.textAlign = "left";
      ctx.fillText(t.label, lblP.sx, lblP.sy - 6);
    });
  }

  _drawPolicySpace() {
    const ctx = this.ctx;

    this.nodes.forEach((n) => {
      n.x += (n.tx - n.x) * 0.085;
      n.y += (n.ty - n.y) * 0.085;
      n.z += (n.tz - n.z) * 0.085;
    });

    if (this.mode === "tiers3D") {
      this._drawTierPlanes();
    } else {
      Object.values(this.data.clusters).forEach((cl) => {
        if (this.filterCluster !== "all" && this.filterCluster !== cl.id) return;
        const p = this._project(cl.center[0] * 0.92, cl.center[1] * 0.92 + 0.72, cl.center[2] * 0.92);
        if (!p.visible) return;
        ctx.font = "600 10.5px 'JetBrains Mono', monospace";
        ctx.fillStyle = this._hexToRgba(cl.color, 0.82);
        ctx.textAlign = "center";
        ctx.fillText(cl.short.toUpperCase(), p.sx, p.sy);
      });
    }

    // Project all 60 nodes
    const projMap = new Map();
    const projected = [];
    this.nodes.forEach((n) => {
      const p = this._project(n.x, n.y, n.z);
      const depthNorm = Math.max(0.35, Math.min(1.25, (p.z + 3.2) / 5.4));
      const radius = n.baseRadius * (0.62 + depthNorm * 0.48) * Math.pow(this.zoom, 0.42);
      const item = {
        node: n,
        sx: p.sx,
        sy: p.sy,
        z: p.z,
        visible: p.visible,
        depthNorm,
        radius,
        matches: this._matchesFilter(n.policy),
        isActive: this.activeIds.has(n.policy.id),
        isSelected: this.selectedId === n.policy.id,
        isHovered: this.hoveredId === n.policy.id
      };
      projected.push(item);
      projMap.set(n.policy.id, item);
    });

    // ONLY isolate/dim non-neighbors when actively hovering OR when user explicitly turns on Isolate Links!
    // Otherwise ALL 60 nodes shine brightly so the entire Product Space constellation is immediately visible.
    const isolateId = this.hoveredId || (this.isolateLinks ? this.selectedId : null);
    const neighborIds = new Set();
    if (isolateId) {
      neighborIds.add(isolateId);
      this.data.edges.forEach(([a, b]) => {
        if (a === isolateId) neighborIds.add(b);
        if (b === isolateId) neighborIds.add(a);
      });
    }

    // Also highlight edges touching the currently selected node without dimming the rest of the galaxy
    const highlightEdgeId = this.hoveredId || this.selectedId;

    // Draw causal filament edges
    this.data.edges.forEach(([idA, idB], edgeIdx) => {
      const a = projMap.get(idA);
      const b = projMap.get(idB);
      if (!a || !b || !a.visible || !b.visible) return;

      const bothMatch = a.matches && b.matches;
      const touchesHighlight = highlightEdgeId && (idA === highlightEdgeId || idB === highlightEdgeId);
      const bothActive = a.isActive && b.isActive;

      let alpha = 0.14;
      let width = 0.85;
      let strokeColor = "#94a3b8";

      if (!bothMatch) {
        alpha = 0.03;
      } else if (touchesHighlight) {
        alpha = 0.68;
        width = 1.6;
        strokeColor = a.node.color;
      } else if (isolateId) {
        alpha = 0.05;
      } else if (bothActive) {
        alpha = 0.28;
        width = 1.1;
        strokeColor = a.node.color;
      }

      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.strokeStyle = this._hexToRgba(strokeColor, alpha);
      ctx.lineWidth = width;
      ctx.stroke();

      if (bothMatch && (touchesHighlight || (!isolateId && bothActive))) {
        const t = (this.time * 0.28 + edgeIdx * 0.17) % 1;
        const px = a.sx + (b.sx - a.sx) * t;
        const py = a.sy + (b.sy - a.sy) * t;
        ctx.fillStyle = this._hexToRgba(a.node.color, touchesHighlight ? 0.92 : 0.55);
        ctx.beginPath();
        ctx.arc(px, py, touchesHighlight ? 2.2 : 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    projected.sort((a, b) => a.z - b.z);
    this.projectedNodes = projected;

    // Draw ALL 60 nodes vividly
    projected.forEach((item) => {
      if (!item.visible) return;
      const { node, sx, sy, radius, matches, isActive, isSelected, isHovered, depthNorm } = item;
      const filteredOut = !matches;
      const softDimmed = isolateId && !neighborIds.has(node.policy.id);

      // Outer atmospheric glow for active, selected, hovered, or matching nodes
      if (!filteredOut && !softDimmed) {
        const glowMult = isSelected || isHovered ? 3.1 : isActive ? 2.25 : 1.55;
        const glowAlpha = isSelected || isHovered ? 0.52 : isActive ? 0.30 : 0.14;
        const glowR = radius * glowMult;
        const grad = ctx.createRadialGradient(sx, sy, radius * 0.2, sx, sy, glowR);
        grad.addColorStop(0, this._hexToRgba(node.color, glowAlpha));
        grad.addColorStop(1, this._hexToRgba(node.color, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Core orb — clearly visible for ALL 60 policies (active = solid bright, inactive = crisp hollow/translucent orb)
      const coreAlpha = filteredOut
        ? 0.08
        : softDimmed
          ? 0.28
          : isActive
            ? 0.94
            : 0.48 + 0.18 * depthNorm;

      ctx.fillStyle = this._hexToRgba(node.color, coreAlpha);
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Bright specular core for enabled policies
      if (isActive && !filteredOut && !softDimmed) {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.42 + 0.32 * depthNorm})`;
        ctx.beginPath();
        ctx.arc(sx - radius * 0.22, sy - radius * 0.22, radius * 0.34, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp orbital ring
      if ((isSelected || isHovered) && !filteredOut) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.arc(sx, sy, radius + 4.2, 0, Math.PI * 2);
        ctx.stroke();
      } else if (!filteredOut && !softDimmed) {
        ctx.strokeStyle = this._hexToRgba(node.color, isActive ? 0.72 : 0.55);
        ctx.lineWidth = isActive ? 1.15 : 0.95;
        ctx.beginPath();
        ctx.arc(sx, sy, radius + (isActive ? 2.4 : 1.5), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Labels
      const showTitle = !filteredOut && (isSelected || isHovered || (isolateId && neighborIds.has(node.policy.id)));
      const showCode = !filteredOut && !softDimmed && depthNorm > 0.62;

      if (showTitle) {
        const shortTitle = node.policy.title.length > 34
          ? node.policy.title.slice(0, 32) + "…"
          : node.policy.title;
        ctx.font = isSelected || isHovered
          ? "600 12px 'Inter', sans-serif"
          : "500 10.5px 'Inter', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(241, 245, 249, 0.96)";
        ctx.fillText(shortTitle, sx, sy - radius - 8);
      } else if (showCode) {
        ctx.font = "500 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = `rgba(203, 213, 225, ${Math.min(0.72, depthNorm * 0.72)})`;
        ctx.fillText(node.policy.code, sx, sy + radius + 10);
      }
    });
  }

  _drawBudgetGlobe() {
    const ctx = this.ctx;

    // Combine budget sphere particles + orbiting deficit particles and depth-sort
    const items = [];
    for (let i = 0; i < this.globeDots.length; i++) {
      const d = this.globeDots[i];
      const p = this._project(d.x, d.y, d.z);
      if (!p.visible) continue;
      items.push({
        sx: p.sx,
        sy: p.sy,
        z: p.z,
        color: d.color,
        r: Math.max(1.8, (2.2 + (p.z + 2) * 0.45) * Math.pow(this.zoom, 0.4)),
        alpha: Math.max(0.18, Math.min(0.95, (p.z + 2.3) / 3.8)),
        isSaved: false,
        isDeficit: false
      });
    }

    // How many $10B deficit dots have been eliminated by selected policies?
    const savedDotsCount = Math.min(198, Math.max(0, Math.round(this.savedBillions / 10)));
    for (let i = 0; i < this.deficitDots.length; i++) {
      const d = this.deficitDots[i];
      const isSaved = i < savedDotsCount;
      const a = d.angle + this.time * d.speed;
      const rad = isSaved ? d.radius + 0.28 : d.radius;
      const x = Math.cos(a) * rad;
      const z = Math.sin(a) * rad;
      const y = d.yOff + (isSaved ? Math.sin(this.time + i) * 0.08 : 0);
      const p = this._project(x, y, z);
      if (!p.visible) continue;
      items.push({
        sx: p.sx,
        sy: p.sy,
        z: p.z,
        color: isSaved ? "#22c55e" : "#f43f5e",
        r: isSaved ? 2.4 : 2.9,
        alpha: isSaved ? 0.72 : Math.max(0.32, Math.min(0.98, (p.z + 2.6) / 4.2)),
        isSaved,
        isDeficit: !isSaved
      });
    }

    items.sort((a, b) => a.z - b.z);

    // Draw subtle equatorial target orbit line
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const p = this._project(Math.cos(a) * 2.28, 0, Math.sin(a) * 2.28);
      if (i === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.strokeStyle = this.deficitPct <= 4.0
      ? "rgba(34, 197, 94, 0.35)"
      : "rgba(244, 63, 94, 0.25)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Render all confetti dots
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      ctx.fillStyle = this._hexToRgba(it.color, it.alpha);
      ctx.beginPath();
      ctx.arc(it.sx, it.sy, it.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center Globe Scale Caption
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(226, 232, 240, 0.75)";
    ctx.textAlign = "center";
    ctx.fillText(
      `1 DOT = $10 BILLION  ·  740 BUDGET DOTS ($7.4T)  ·  ${198 - savedDotsCount} DEFICIT DOTS LEFT`,
      this.width * 0.5,
      this.height - 20
    );
  }

  _loop() {
    this.time += 0.016;
    if (this.autoRotate && !this.isDragging) {
      this.targetRotY += this.mode === "globe3D" ? 0.0028 : 0.0016;
    }

    this.rotY += (this.targetRotY - this.rotY) * 0.08;
    this.rotX += (this.targetRotX - this.rotX) * 0.08;
    this.zoom += (this.targetZoom - this.zoom) * 0.09;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle deep-space radial vignette (no grid lines, no purple-on-dark)
    const bgGrad = ctx.createRadialGradient(
      this.width * 0.5,
      this.height * 0.5,
      30,
      this.width * 0.5,
      this.height * 0.5,
      Math.max(this.width, this.height) * 0.72
    );
    bgGrad.addColorStop(0, "#0e1520");
    bgGrad.addColorStop(0.65, "#080c13");
    bgGrad.addColorStop(1, "#05070b");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    this._drawStars();
    if (this.mode === "globe3D") {
      this._drawBudgetGlobe();
    } else {
      this._drawPolicySpace();
    }

    requestAnimationFrame(() => this._loop());
  }
}

window.PolicySpace3D = PolicySpace3D;
