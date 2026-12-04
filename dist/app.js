// ============================================================================
// app.js — Interactive Deficit Simulator, Inspector Drawer & 36-Policy Matrix
// ============================================================================

(function () {
  const DATA = window.ATLAS_DATA;
  const policyMap = new Map(DATA.policies.map((p) => [p.id, p]));

  // State
  const state = {
    activeIds: new Set(DATA.presets.balanced4.ids),
    activePreset: "balanced4",
    mode: "productspace3D",
    filterCluster: "all",
    filterTier: "all",
    searchQuery: "",
    selectedId: "hsg-upzone-transit"
  };

  // DOM References
  const el = {
    canvas: document.getElementById("spaceCanvas"),
    tooltip: document.getElementById("canvasTooltip"),
    inspector: document.getElementById("inspectorPane"),
    deficitPctVal: document.getElementById("deficitPctVal"),
    deficitDollarVal: document.getElementById("deficitDollarVal"),
    meterFill: document.getElementById("meterFill"),
    meterStatus: document.getElementById("meterStatus"),
    scenarioText: document.getElementById("scenarioText"),
    kpiDirect: document.getElementById("kpiDirect"),
    kpiGdp: document.getElementById("kpiGdp"),
    kpiCount: document.getElementById("kpiCount"),
    catalogRoot: document.getElementById("policyCatalogRoot"),
    searchInput: document.getElementById("policySearch"),
    overrunsStats: document.getElementById("ironLawStats"),
    whyOverrunsGrid: document.getElementById("whyOverrunsGrid"),
    successCasesGrid: document.getElementById("successCasesGrid"),
    limitsGrid: document.getElementById("whyNotEveryGrid")
  };

  // ---------------- Fiscal & GDP Math (CBO-grounded rules of thumb) ----------------
  function computeSimulation() {
    const base = DATA.baseline;
    const baseDeficitB = base.deficitT * 1000; // $1,980B (6.2% of $32T)
    let directFiscalB = 0;
    let rawGdpBoostPct = 0;
    const hasAllPayer = state.activeIds.has("hlt-all-payer");
    const hasSinglePayer = state.activeIds.has("hlt-single-payer-hybrid");

    state.activeIds.forEach((id) => {
      const p = policyMap.get(id);
      if (!p) return;
      // Avoid double-counting overlapping full-system healthcare overhauls
      if (id === "hlt-single-payer-hybrid" && hasAllPayer) {
        rawGdpBoostPct += p.gdpBoostPct * 0.25;
        return;
      }
      directFiscalB += p.annualFiscalB;
      rawGdpBoostPct += p.gdpBoostPct;
    });

    // Cap cumulative 10-yr real GDP level lift conservatively at 4.5%
    const gdpBoostPct = Math.min(4.5, rawGdpBoostPct);
    const newGdpT = base.gdpT * (1 + gdpBoostPct / 100);
    // Conservative CBO rule-of-thumb net federal revenue feedback (~14% of added GDP after wage-indexed entitlements)
    const growthRevenueB = (newGdpT - base.gdpT) * 1000 * 0.14;
    const primaryReductionB = directFiscalB + growthRevenueB;
    // Steady-state interest savings on reduced annual borrowing (~6% compounding over 3-5 yrs at ~4.3% rates)
    const interestSavingsB = Math.max(0, primaryReductionB * 0.06);
    const totalReductionB = primaryReductionB + interestSavingsB;

    const newDeficitB = Math.max(0, baseDeficitB - totalReductionB);
    const newDeficitPct = (newDeficitB / (newGdpT * 1000)) * 100;

    return {
      directFiscalB: Math.round(directFiscalB),
      growthRevenueB: Math.round(growthRevenueB),
      interestSavingsB: Math.round(interestSavingsB),
      totalReductionB: Math.round(totalReductionB),
      gdpBoostPct: Number(gdpBoostPct.toFixed(2)),
      newGdpT: Number(newGdpT.toFixed(2)),
      newDeficitB: Math.round(newDeficitB),
      newDeficitPct: Number(newDeficitPct.toFixed(2)),
      overlapWarning: hasAllPayer && hasSinglePayer
    };
  }

  // ---------------- Initialize 3D Engine ----------------
  const space = new window.PolicySpace3D(el.canvas, DATA, {
    onSelect(policy) {
      state.selectedId = policy.id;
      renderInspector();
    },
    onModeChange(newMode) {
      state.mode = newMode;
      syncModeButtons();
    },
    onHover(policy, mx, my) {
      if (!policy) {
        el.tooltip.classList.remove("is-visible");
        return;
      }
      const cl = DATA.clusters[policy.cluster];
      const on = state.activeIds.has(policy.id);
      el.tooltip.innerHTML = `
        <div class="tt-meta" style="color:${cl.color}">${policy.code} · ${cl.short} · T${policy.tier} ${on ? "· ACTIVE" : ""}</div>
        <div class="tt-title">${policy.title}</div>
        <div class="tt-impact">${policy.impactLabel}</div>
      `;
      positionTooltip(mx, my);
      el.tooltip.classList.add("is-visible");
    },
    onHoverMove(mx, my) {
      positionTooltip(mx, my);
    }
  });

  function positionTooltip(mx, my) {
    const pad = 16;
    const stageRect = el.canvas.parentElement.getBoundingClientRect();
    let left = mx + 16;
    let top = my - 12;
    if (left + 265 > stageRect.width) left = mx - 275;
    if (top + 100 > stageRect.height) top = stageRect.height - 110;
    el.tooltip.style.left = Math.max(pad, left) + "px";
    el.tooltip.style.top = Math.max(pad, top) + "px";
  }

  // ---------------- Render Telemetry & Inspector ----------------
  function updateTelemetry() {
    const sim = computeSimulation();
    const isTarget = sim.newDeficitPct <= DATA.baseline.targetPctGdp;

    el.deficitPctVal.textContent = sim.newDeficitPct.toFixed(2) + "% GDP";
    el.deficitPctVal.className = "meter-value " + (isTarget ? "is-target" : "is-over");

    el.deficitDollarVal.textContent = "$" + (sim.newDeficitB / 1000).toFixed(2) + "T";

    // Bar spans 0% to 8% GDP (so 4.0% target sits exactly at 50%)
    const pctWidth = Math.min(100, Math.max(3, (sim.newDeficitPct / 8.0) * 100));
    el.meterFill.style.width = pctWidth + "%";
    el.meterFill.className = "meter-fill" + (isTarget ? " is-target" : "");

    el.meterStatus.textContent = isTarget
      ? `Target met (${(4.0 - sim.newDeficitPct).toFixed(2)} pts under 4.0%)`
      : `Needs ${(sim.newDeficitPct - 4.0).toFixed(2)} pts more to reach ≤4.0%`;

    el.kpiDirect.textContent = (sim.directFiscalB >= 0 ? "-$" : "+$") + Math.abs(sim.directFiscalB) + "B/yr";
    el.kpiGdp.textContent = "+" + sim.gdpBoostPct.toFixed(2) + "% (+$" + sim.growthRevenueB + "B rev)";
    el.kpiCount.textContent = state.activeIds.size + " / " + DATA.policies.length;

    if (state.activePreset && DATA.presets[state.activePreset]) {
      el.scenarioText.textContent = DATA.presets[state.activePreset].description;
    } else if (state.activeIds.size === 0) {
      el.scenarioText.textContent = "Baseline FY 2026 (CBO Nov 2026): 6.2% deficit ($1.98T), 100% public debt-to-GDP. Click any 3D node or toggle policies below to build your path to ≤4.0%.";
    } else {
      el.scenarioText.textContent = `Custom portfolio (${state.activeIds.size} policies active): combines $${sim.directFiscalB}B/yr direct fiscal reform + $${sim.growthRevenueB}B/yr pro-growth revenue + ~$${sim.interestSavingsB}B/yr debt-service relief.${sim.overlapWarning ? " (Note: All-Payer and Single-Payer overlap is de-duplicated automatically.)" : ""}`;
    }

    space.setState({
      activeIds: state.activeIds,
      filterCluster: state.filterCluster,
      filterTier: state.filterTier,
      searchQuery: state.searchQuery,
      selectedId: state.selectedId,
      savedBillions: sim.totalReductionB,
      deficitPct: sim.newDeficitPct
    });
  }

  function renderInspector() {
    const p = policyMap.get(state.selectedId) || DATA.policies[0];
    const cl = DATA.clusters[p.cluster];
    const tier = DATA.tiers[p.tier];
    const isOn = state.activeIds.has(p.id);

    // Find connected synergy neighbors
    const synergies = [];
    DATA.edges.forEach(([a, b, desc]) => {
      if (a === p.id) synergies.push({ other: policyMap.get(b), desc });
      else if (b === p.id) synergies.push({ other: policyMap.get(a), desc });
    });

    el.inspector.innerHTML = `
      <div>
        <div class="inspector-kicker" style="color:${cl.color}">${p.code} · ${cl.name} · ${tier.short}</div>
        <h3 class="inspector-title">${p.title}</h3>
      </div>

      <button class="toggle-policy-btn ${isOn ? "is-on" : ""}" id="inspectorToggleBtn">
        ${isOn ? "✓ Active in Your ≤4% Plan (Click to Remove)" : "+ Add Policy to Your ≤4% Plan"}
      </button>

      <div class="inspector-metrics">
        <div class="metric-box">
          <span class="k">Fiscal Impact</span>
          <span class="v">${p.annualFiscalB >= 0 ? "-$" + p.annualFiscalB + "B/yr" : "+$" + Math.abs(p.annualFiscalB) + "B/yr cost"}</span>
        </div>
        <div class="metric-box">
          <span class="k">10-Yr GDP / Mobility</span>
          <span class="v">${p.gdpBoostPct > 0 ? "+" + p.gdpBoostPct.toFixed(2) + "% GDP" : "Direct Fiscal"}</span>
        </div>
      </div>

      <div class="inspector-block">
        <h4>How It Works</h4>
        <p>${p.mechanism}</p>
      </div>

      <div class="inspector-block">
        <h4>Fact-Check & Evidence</h4>
        <p>${p.evidence}</p>
      </div>

      <div class="inspector-block inspector-tradeoff">
        <h4>Trade-Offs & Opposition</h4>
        <p>${p.tradeoffs}</p>
      </div>

      <div class="inspector-block">
        <h4>Attributed Sources</h4>
        <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted)">${p.sources}</p>
      </div>

      ${synergies.length ? `
        <div class="inspector-block">
          <h4>Connected Nodes in Policy Space (${synergies.length})</h4>
          <div class="synergy-list">
            ${synergies.map((s) => `
              <button class="synergy-btn" data-jump="${s.other.id}">
                <strong>${s.other.code} · ${s.other.title}</strong>
                ${s.desc}
              </button>
            `).join("")}
          </div>
        </div>
      ` : ""}
    `;

    document.getElementById("inspectorToggleBtn").addEventListener("click", () => {
      togglePolicy(p.id);
    });

    el.inspector.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-jump");
        state.selectedId = targetId;
        space.focusNode(targetId);
        renderInspector();
      });
    });
  }

  // ---------------- Render Static Research Section (Anatomy of Overruns) ----------------
  function renderOverrunsSection() {
    const ov = DATA.overruns;

    el.overrunsStats.innerHTML = ov.ironLawStats.map((s) => `
      <div class="stat-card">
        <div class="big">${s.value}</div>
        <div class="lbl">${s.label}</div>
        <div class="sub">${s.sub}</div>
      </div>
    `).join("");

    el.whyOverrunsGrid.innerHTML = ov.whyOverruns.map((c) => `
      <article class="editorial-card">
        <div class="meta">${c.source}</div>
        <h4>${c.title}</h4>
        <p>${c.body}</p>
      </article>
    `).join("");

    el.successCasesGrid.innerHTML = ov.successCases.map((c) => `
      <article class="editorial-card">
        <div class="meta">${c.domain}</div>
        <h4>${c.name}</h4>
        <div class="case-verdict">${c.verdict}</div>
        <p>${c.why}</p>
      </article>
    `).join("");

    el.limitsGrid.innerHTML = ov.whyNotEveryProject.map((l) => `
      <article class="limit-item">
        <h4>${l.title}</h4>
        <p>${l.body}</p>
      </article>
    `).join("");
  }

  // ---------------- Render Extensive 36-Policy Tiered Matrix ----------------
  function renderCatalog() {
    const q = state.searchQuery.trim().toLowerCase();
    const tiersToShow = state.filterTier === "all" ? [1, 2, 3] : [Number(state.filterTier)];

    let html = "";
    tiersToShow.forEach((tierNum) => {
      const tierInfo = DATA.tiers[tierNum];
      const matches = DATA.policies.filter((p) => {
        if (p.tier !== tierNum) return false;
        if (state.filterCluster !== "all" && p.cluster !== state.filterCluster) return false;
        if (q) {
          const hay = (p.title + " " + p.mechanism + " " + p.evidence + " " + p.tradeoffs + " " + p.sources + " " + p.code).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!matches.length) return;

      html += `
        <div class="tier-group">
          <div class="tier-banner">
            <h3>${tierInfo.name}</h3>
            <span>${tierInfo.subtitle} (${matches.length} policies)</span>
          </div>
          <div class="policy-grid">
            ${matches.map((p) => {
              const cl = DATA.clusters[p.cluster];
              const isOn = state.activeIds.has(p.id);
              return `
                <article class="policy-card ${isOn ? "is-enabled" : ""}" data-card="${p.id}">
                  <div>
                    <div class="policy-card-head">
                      <div class="policy-tags">
                        <span class="legend-dot" style="background:${cl.color}"></span>
                        <span class="policy-code">${p.code}</span>
                        <span>${cl.short}</span>
                      </div>
                      <span class="policy-impact">${p.impactLabel}</span>
                    </div>
                    <h4>${p.title}</h4>
                  </div>

                  <p class="policy-desc">${p.mechanism}</p>

                  <div class="policy-detail-row">
                    <strong>Evidence:</strong> ${p.evidence}
                  </div>

                  <div class="policy-tradeoff-note">
                    <strong>Trade-Offs:</strong> ${p.tradeoffs}
                  </div>

                  <div class="policy-card-foot">
                    <span class="policy-source">${p.sources}</span>
                    <div class="policy-actions">
                      <button class="mini-btn" data-locate="${p.id}" title="Fly to node in 3D Space">3D View</button>
                      <button class="mini-btn ${isOn ? "is-on" : ""}" data-toggle="${p.id}">
                        ${isOn ? "✓ Active" : "+ Enable"}
                      </button>
                    </div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </div>
      `;
    });

    if (!html) {
      html = `<p style="color:var(--text-muted);padding:24px 0;">No policies match your current filter/search.</p>`;
    }

    el.catalogRoot.innerHTML = html;

    el.catalogRoot.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => togglePolicy(btn.getAttribute("data-toggle")));
    });

    el.catalogRoot.querySelectorAll("[data-locate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-locate");
        state.selectedId = id;
        space.focusNode(id);
        renderInspector();
        document.getElementById("atlas-stage").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // ---------------- State Mutators & Event Wiring ----------------
  function togglePolicy(id) {
    state.activePreset = null;
    if (state.activeIds.has(id)) state.activeIds.delete(id);
    else state.activeIds.add(id);
    syncPresetButtons();
    updateTelemetry();
    renderInspector();
    renderCatalog();
  }

  function applyPreset(key) {
    state.activePreset = key;
    if (key === "clear") {
      state.activeIds = new Set();
      state.activePreset = null;
    } else {
      state.activeIds = new Set(DATA.presets[key].ids);
    }
    syncPresetButtons();
    updateTelemetry();
    renderInspector();
    renderCatalog();
  }

  function syncPresetButtons() {
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-preset") === state.activePreset);
    });
  }

  function syncModeButtons() {
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-mode") === state.mode);
    });
  }

  function syncClusterFilters() {
    document.querySelectorAll("[data-cluster-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cluster-filter") === state.filterCluster);
    });
  }

  function syncTierFilters() {
    document.querySelectorAll("[data-tier-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-tier-filter") === String(state.filterTier));
    });
  }

  // Bind UI Controls
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => applyPreset(btn.getAttribute("data-preset")));
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.getAttribute("data-mode");
      space.setMode(state.mode);
      syncModeButtons();
    });
  });

  document.getElementById("zoomInBtn").addEventListener("click", () => space.zoomBy(0.22));
  document.getElementById("zoomOutBtn").addEventListener("click", () => space.zoomBy(-0.22));
  document.getElementById("resetCamBtn").addEventListener("click", () => space.resetView());

  document.querySelectorAll("[data-cluster-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-cluster-filter");
      state.filterCluster = state.filterCluster === val && val !== "all" ? "all" : val;
      syncClusterFilters();
      updateTelemetry();
      renderCatalog();
    });
  });

  document.querySelectorAll("[data-tier-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filterTier = btn.getAttribute("data-tier-filter");
      syncTierFilters();
      updateTelemetry();
      renderCatalog();
    });
  });

  el.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    updateTelemetry();
    renderCatalog();
  });

  // Initial Render
  renderOverrunsSection();
  syncPresetButtons();
  syncModeButtons();
  syncClusterFilters();
  syncTierFilters();
  updateTelemetry();
  renderInspector();
  renderCatalog();
})();
