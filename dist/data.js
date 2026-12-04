// ============================================================================
// Fiscal & Well-Being Complexity Atlas — 60 Fact-Checked Policies Across 7 Clusters
// Sources: CBO (Nov 2026 Monthly Budget Review, Feb 2026 Outlook, Oct 2026 Flood
// Adaptation), GAO-25-107569, GAO-26-108457, GAO-27-108012, GAO-27-108713, SIPRI
// (Apr 2026), CMS (Jun 2026), CRFB (2026), OECD Better Life Initiative, Amartya Sen,
// Bent Flyvbjerg Oxford DB, James Heckman (NBER), Raj Chetty (Opportunity Insights),
// Pew Charitable Trusts (2024–2025), Brookings / Hamilton Project, NBER (Jul 2026 NYC
// Congestion Pricing), Brennan Center & PPI (2026), FERC Order 1920, KFF, Health
// Affairs, CSIS, Quincy Institute, AEI, Heritage Foundation, NYU Transit Costs Project.
// ============================================================================

window.ATLAS_DATA = {
  baseline: {
    year: "FY 2026",
    gdpT: 32.0,
    outlaysT: 7.40,
    revenuesT: 5.42,
    deficitT: 1.98,
    deficitPctGdp: 6.2,
    targetPctGdp: 4.0,
    debtPctGdp: 100.0,
    fiftyYearAvgDeficit: 3.8,
    categories: [
      { id: "ss",       label: "Social Security", amountB: 1700, color: "#64748b" },
      { id: "medicare", label: "Medicare",        amountB: 1100, color: "#14b8a6" },
      { id: "interest", label: "Net Debt Interest", amountB: 1050, color: "#f43f5e" },
      { id: "defense",  label: "Defense (DoD)",   amountB: 917,  color: "#f59e0b" },
      { id: "medicaid", label: "Medicaid",        amountB: 723,  color: "#0ea5e9" },
      { id: "other",    label: "VA, Safety Net, Infra & Other", amountB: 1910, color: "#94a3b8" }
    ]
  },

  // Rigorous 5-Pillar Well-Being Framework (OECD Better Life + Sen Capabilities + Chetty/Heckman)
  wellbeingPillars: [
    {
      id: "healthspan",
      name: "Healthspan & Physical Safety",
      short: "Healthspan",
      color: "#14b8a6",
      basis: "WHO Social Determinants; CDC; NBER",
      definition: "Years lived free of preventable chronic disease, toxic air/water/lead, traffic trauma, violent crime, and chronic sleep deprivation—not merely how much a country spends on late-stage hospital procedures."
    },
    {
      id: "security",
      name: "Economic Security & Time Sovereignty",
      short: "Security & Time",
      color: "#f59e0b",
      basis: "OECD Better Life Index; Yale Budget Lab",
      definition: "Freedom from catastrophic shocks (medical bankruptcy, eviction, unaffordable childcare) plus control over daily time—shorter commutes, predictable schedules, and minimal bureaucratic 'time tax.'"
    },
    {
      id: "mobility",
      name: "Agency & Upward Mobility",
      short: "Agency & Mobility",
      color: "#38bdf8",
      basis: "Amartya Sen Capabilities; Raj Chetty (Opportunity Insights); Heckman",
      definition: "Real freedom to change employers, move to high-opportunity cities, start a firm, or build skills regardless of childhood zip code—without job lock, non-competes, or housing walls blocking the door."
    },
    {
      id: "connection",
      name: "Social Connection & Civic Trust",
      short: "Connection & Trust",
      color: "#fb7185",
      basis: "OECD Better Life; Opportunity Insights; U.S. Surgeon General",
      definition: "Walkable neighborhoods, accessible 'third places' (parks, libraries, plazas), cross-class social ties, low loneliness, youth mental-health protection, and competent, responsive public institutions."
    },
    {
      id: "stability",
      name: "Environmental & Intergenerational Stability",
      short: "Long-Run Stability",
      color: "#84cc16",
      basis: "OECD Future Well-Being Capital; CBO; GAO",
      definition: "Preserving the four capital stocks that sustain future generations: reliable low-carbon energy, flood/heat resilience, intact ecosystems, and sustainable public finances instead of 120%-of-GDP debt."
    }
  ],

  // 7 Non-Purple Semantic Clusters arranged harmoniously in 3D space
  clusters: {
    defense: {
      id: "defense",
      name: "Defense & Acquisition",
      short: "Defense",
      color: "#f59e0b",
      center: [-1.95, 0.72, 0.45],
      summary: "Curbing megaproject overruns, ending cost-plus lock-in, and aligning global posture with fiscal sustainability."
    },
    health: {
      id: "health",
      name: "Healthcare & Prevention",
      short: "Health & Prevention",
      color: "#14b8a6",
      center: [-0.25, 1.35, -0.85],
      summary: "Lowering hospital/drug monopoly pricing, cutting billing waste, and investing upstream in healthspan."
    },
    housing: {
      id: "housing",
      name: "Housing Density & Job Mobility",
      short: "Housing & Mobility",
      color: "#38bdf8",
      center: [1.85, 0.55, 0.45],
      summary: "Legalizing denser homes near jobs and transit, removing career barriers, and growing the productive GDP base."
    },
    education: {
      id: "education",
      name: "Education, Childhood & Human Capital",
      short: "Education & Kids",
      color: "#84cc16",
      center: [1.55, -0.95, -0.65],
      summary: "High-ROI early development, phonics, dual apprenticeships, and universal opportunity across zip codes."
    },
    energy: {
      id: "energy",
      name: "Energy, Grid & Climate Resilience",
      short: "Energy & Resilience",
      color: "#eab308",
      center: [0.05, -1.35, -0.95],
      summary: "Abundant low-carbon electricity, congestion pricing, urban cooling, and ending repeat-disaster subsidies."
    },
    civic: {
      id: "civic",
      name: "Justice, State Capacity & Civic Trust",
      short: "Civic & Justice",
      color: "#fb7185",
      center: [-1.65, -0.85, -0.45],
      summary: "Eliminating the bureaucratic 'time tax,' modernizing legal immigration, reforming incarceration, and rebuilding third places."
    },
    fiscal: {
      id: "fiscal",
      name: "Tax Base & Fiscal Rules",
      short: "Fiscal & Tax Base",
      color: "#f97316",
      center: [0.05, -0.25, 1.65],
      summary: "Closing the tax gap, trimming distorting loopholes, stabilizing Social Security, and enforcing boom-time debt brakes."
    }
  },

  tiers: {
    1: {
      id: 1,
      name: "Tier 1 · Common Sense",
      subtitle: "“Wait, why aren't we doing this already?” High-evidence, lower-friction reforms across every sector.",
      short: "T1 Common Sense"
    },
    2: {
      id: 2,
      name: "Tier 2 · Structural Upgrades",
      subtitle: "High-leverage reforms that confront entrenched lobbies, local bottlenecks, and broken incentives.",
      short: "T2 Structural"
    },
    3: {
      id: 3,
      name: "Tier 3 · System Redesigns",
      subtitle: "“Just better stuff.” Deep institutional overhauls with major well-being upside and real trade-offs.",
      short: "T3 Redesign"
    }
  },

  // ==========================================================================
  // 60 FACT-CHECKED POLICIES ACROSS 7 CLUSTERS
  // ==========================================================================
  policies: [
    // ---------------- 1. DEFENSE & ACQUISITION (8) ----------------
    {
      id: "def-fixed-price",
      code: "D-01",
      title: "Ban Production Concurrency & Enforce Fixed-Price Lots",
      cluster: "defense",
      tier: 1,
      annualFiscalB: 20,
      gdpBoostPct: 0.0,
      wellbeing: ["stability"],
      impactLabel: "$15–25B/yr saved",
      sources: "GAO-26-109135 (2026); Bent Flyvbjerg",
      mechanism: "Require prototypes to prove mature technology (TRL ≥ 7) before mass production begins. Restrict cost-plus contracts strictly to early R&D and mandate fixed-price contracts for production lots.",
      evidence: "GAO's 2025–2026 Weapon Systems Assessments show major programs take nearly 12 years to reach initial capability largely because DoD begins manufacturing while designs are still changing (the F-35 concurrency trap). By contrast, fixed-price production lots on the B-21 Raider shifted inflation overruns onto the contractor rather than taxpayers.",
      tradeoffs: "Defense primes may refuse to bid on frontier systems under fixed-price terms, or pad upfront bids with large risk premiums. Works best for mature, incremental builds rather than first-of-a-kind physics."
    },
    {
      id: "def-audit-inventory",
      code: "D-02",
      title: "Enforce Clean Financial Audits & Automated Parts Tracking",
      cluster: "defense",
      tier: 1,
      annualFiscalB: 15,
      gdpBoostPct: 0.0,
      wellbeing: ["connection", "stability"],
      impactLabel: "$10–20B/yr saved",
      sources: "GAO-27-108713 (Nov 2026); POGO; Taxpayers for Common Sense",
      mechanism: "Tie a percentage of administrative/overhead budgets to passing subsystem audits, retire duplicative legacy IT systems, and deploy modern ERP asset tracking for spare parts.",
      evidence: "DoD remains the only major federal agency never to pass a clean financial audit. In Nov 2026 (GAO-27-108713), GAO reported the F-35 program still could not account for over $85M in lost spare parts flagged three years earlier.",
      tradeoffs: "Modernizing decades-old accounting IT requires upfront spending and takes multiple years; audits identify misallocation gradually rather than yielding instant giant windfalls."
    },
    {
      id: "def-right-to-repair",
      code: "D-03",
      title: "Military Right-to-Repair & Open Modular Architecture (MOSA)",
      cluster: "defense",
      tier: 1,
      annualFiscalB: 14,
      gdpBoostPct: 0.0,
      wellbeing: ["stability"],
      impactLabel: "$10–18B/yr saved",
      sources: "GAO-26-108140 (Apr 2026); DoD Sustainment Reviews",
      mechanism: "Require DoD to acquire technical data rights and mandate open modular hardware/software interfaces so military depots and competing third-party vendors can repair gear and upgrade subsystems.",
      evidence: "GAO found 14 of 36 reviewed weapon systems had critical operations-and-sustainment cost growth. Roughly 70% of a weapon's lifetime cost is sustainment, where proprietary contractor monopolies inflate spare-part prices.",
      tradeoffs: "Contractors demand higher upfront acquisition prices when required to sell IP and technical data packages, and warn that third-party modifications can complicate warranty liability."
    },
    {
      id: "def-brac-overhead",
      code: "D-04",
      title: "Base Realignment (BRAC) & Headquarters Consolidation",
      cluster: "defense",
      tier: 2,
      annualFiscalB: 16,
      gdpBoostPct: 0.02,
      wellbeing: ["stability"],
      impactLabel: "$12–20B/yr steady-state",
      sources: "CBO Support Cost Studies; DoD Infrastructure Reports",
      mechanism: "Authorize a new independent BRAC round to close ~15–20% of surplus domestic base capacity and trim overlapping defense agency headquarters and service contractors.",
      evidence: "CBO has documented that support and administrative functions consume a significantly larger share of DoD spending today than in the 1980s. Prior BRAC rounds (1988–2005) yielded recurring multi-billion-dollar annual savings once transitions finished.",
      tradeoffs: "Politically toxic for members of Congress whose districts lose bases and local jobs; requires 3–5 years of upfront environmental cleanup and relocation costs before net savings materialize."
    },
    {
      id: "def-attritable-modular",
      code: "D-05",
      title: "Shift From Exquisite Platforms to Modular & Unmanned Systems",
      cluster: "defense",
      tier: 2,
      annualFiscalB: 35,
      gdpBoostPct: 0.05,
      wellbeing: ["stability"],
      impactLabel: "$25–45B/yr saved",
      sources: "CSIS; Quincy Institute; Flyvbjerg Modularity Principle",
      mechanism: "Rebalance procurement away from small fleets of ultra-expensive bespoke platforms toward mass-producible drones, loitering munitions, standardized naval hulls, and multi-year block buys.",
      evidence: "Modern conflicts show cheap, modular autonomous systems can neutralize billion-dollar legacy assets. Factory-scale repeatable units benefit from steep learning curves—the opposite of bespoke megaproject fat-tail risk.",
      tradeoffs: "Unmanned and smaller platforms cannot yet replace all high-end missions (strategic airlift, nuclear submarines, global power projection); rapid tech obsolescence requires continuous software refresh."
    },
    {
      id: "def-nuclear-missile-cap",
      code: "D-06",
      title: "Cap Speculative Missile Shields & Re-Scope Nuclear Overruns",
      cluster: "defense",
      tier: 2,
      annualFiscalB: 42,
      gdpBoostPct: 0.0,
      wellbeing: ["stability"],
      impactLabel: "$30–55B/yr saved",
      sources: "CBO (2026); GAO-25-107569; Taxpayers for Common Sense",
      mechanism: "Re-evaluate or extend Minuteman III life instead of absorbing uncontrolled Sentinel ICBM overruns (>$36B Nunn-McCurdy breach in one year) and avoid committing to a ~$1.2T continental missile shield.",
      evidence: "CBO estimated in 2026 that a nationwide shield matching the 'Iron Dome for America' concept would cost ~$1.2T over 20 years, while GAO flagged Sentinel ICBM as accounting for 73% of FY 2025's $49.3B MDAP cost spike.",
      tradeoffs: "Defense analysts at AEI and Heritage argue that aging land-based ICBMs cannot be extended indefinitely and warn that scaling back nuclear or missile-defense modernization could weaken deterrence against China and Russia."
    },
    {
      id: "def-allied-restraint",
      code: "D-07",
      title: "Allied Burden-Sharing & Strategic Restraint Posture",
      cluster: "defense",
      tier: 3,
      annualFiscalB: 75,
      gdpBoostPct: 0.0,
      wellbeing: ["stability"],
      impactLabel: "$60–100B/yr saved",
      sources: "Quincy Institute; SIPRI (Apr 2026); CFR; CBO",
      mechanism: "Transition primary conventional deterrence in Europe to European NATO allies, reduce permanent Middle East/European garrisons, and size active-duty forces around maritime & homeland deterrence.",
      evidence: "SIPRI (Apr 2026) reports European NATO spending jumped 14% in 2025 to $559B, creating real capacity for regional self-defense. CBO's smaller-budget models confirm that saving $75B+/yr requires shrinking force structure and global missions.",
      tradeoffs: "Critics at AEI, CSIS, and Heritage caution that pulling back forward presence could embolden adversaries, erode alliance credibility, or prompt non-nuclear allies in Asia and Europe to pursue their own nuclear weapons."
    },
    {
      id: "def-multiyear-capital",
      code: "D-08",
      title: "Multi-Year Capital Budgets (End Continuing-Resolution Chaos)",
      cluster: "defense",
      tier: 3,
      annualFiscalB: 12,
      gdpBoostPct: 0.02,
      wellbeing: ["stability"],
      impactLabel: "$8–15B/yr saved",
      sources: "RAND; GAO; CSIS",
      mechanism: "Replace erratic annual continuing resolutions with stable 3-to-5-year capital revolving accounts for vetted modular programs so shipyards and sub-tier suppliers can lock in bulk materials and steady workforces.",
      evidence: "Virginia-class submarines (Blocks I–IV) achieved major unit-cost reductions specifically through multi-year block procurement; stop-start Congressional funding forces suppliers to charge delay premiums.",
      tradeoffs: "Reduces Congress's year-by-year appropriations leverage and makes it harder to abruptly reallocate funds if geopolitical priorities change mid-cycle."
    },

    // ---------------- 2. HEALTHCARE & PREVENTION (11) ----------------
    {
      id: "hlt-site-neutral",
      code: "H-01",
      title: "Universal Site-Neutral Payments (Medicare + Commercial)",
      cluster: "health",
      tier: 1,
      annualFiscalB: 22,
      gdpBoostPct: 0.08,
      wellbeing: ["security", "stability"],
      impactLabel: "$15–25B/yr federal ($40B+ total)",
      sources: "CBO (2026); CRFB (May 2026); KFF; PMC (Oct 2026)",
      mechanism: "Pay the exact same fee for routine outpatient visits, imaging, and drug infusions whether performed at an independent doctor's office or a hospital-owned clinic.",
      evidence: "CBO (Dec 2026) found hospitals charge commercial insurers 240% of Medicare rates for outpatient services. Following CMS's 2025–2026 off-campus rules, an Oct 2026 PMC study found Medicare outpatient site-neutrality saves ~$6.5B/yr alone, while CRFB projects hundreds of billions over a decade if extended to commercial markets.",
      tradeoffs: "Hospital associations (reported by KFF Health News) oppose cuts, arguing higher outpatient facility fees cross-subsidize 24/7 emergency rooms and uncompensated care. Requires targeted rural/safety-net hospital support."
    },
    {
      id: "hlt-billing-transparency",
      code: "H-02",
      title: "Uniform Electronic Billing & Enforced Price Transparency",
      cluster: "health",
      tier: 1,
      annualFiscalB: 12,
      gdpBoostPct: 0.12,
      wellbeing: ["security", "healthspan"],
      impactLabel: "$8–15B/yr federal ($25B+ system)",
      sources: "Health Affairs; KFF; CMS",
      mechanism: "Mandate one standardized real-time electronic claims and prior-authorization protocol across all insurers, paired with strict fines for hospitals failing to publish machine-readable negotiated prices.",
      evidence: "Health Affairs estimates administrative complexity is a primary driver of excess U.S. health spending; U.S. physician practices spend hundreds of hours per year navigating incompatible insurer portals and prior-authorization rules.",
      tradeoffs: "Insurers argue prior authorization deters low-value or unnecessary procedures; price transparency alone moves prices slowly for emergency care where patients cannot shop around."
    },
    {
      id: "hlt-drug-pbm",
      code: "H-03",
      title: "Expand Drug Price Negotiation & Ban PBM Spread Pricing",
      cluster: "health",
      tier: 1,
      annualFiscalB: 28,
      gdpBoostPct: 0.05,
      wellbeing: ["healthspan", "security"],
      impactLabel: "$20–35B/yr federal",
      sources: "CBO; KFF; FTC PBM Reports",
      mechanism: "Expand Medicare's negotiation authority to cover more high-spend brand drugs earlier, apply negotiated prices to commercial plans, and ban Pharmacy Benefit Managers from pocketing hidden rebate spreads.",
      evidence: "CBO confirms federal drug negotiation lowers both Medicare outlays and patient copays. CMS (2026) identifies prescription drug prices as a leading near-term driver pushing U.S. health spending to $6.0T (18.7% of GDP).",
      tradeoffs: "Pharmaceutical groups and CBO analyses note that lower monopoly drug revenues modestly reduce R&D returns—CBO estimates roughly 1–2% fewer new drug approvals over coming decades."
    },
    {
      id: "hlt-lead-air",
      code: "H-04",
      title: "Preventative Infrastructure: Lead Pipe Removal & Clean Indoor Air",
      cluster: "health",
      tier: 1,
      annualFiscalB: -6,
      gdpBoostPct: 0.25,
      wellbeing: ["healthspan", "stability", "mobility"],
      impactLabel: "-$6B/yr upfront · 3:1–10:1 health ROI",
      sources: "CDC; EPA; NBER; OECD",
      mechanism: "Complete nationwide replacement of lead water service lines, upgrade HVAC/HEPA ventilation in public schools and transit, and tighten fine-particle (PM2.5) pollution enforcement.",
      evidence: "Public health economics (CDC/NBER) consistently finds eliminating childhood lead exposure and lowering ambient PM2.5 yields among the highest societal returns in policy—preventing lifelong cognitive loss, asthma hospitalizations, and cardiovascular disease.",
      tradeoffs: "Requires upfront federal/municipal capital outlays now while Medicare/Medicaid savings and higher lifetime earnings accrue 5–20 years downstream; tighter emissions rules raise near-term industrial compliance costs."
    },
    {
      id: "hlt-primary-workforce",
      code: "H-05",
      title: "Expand Primary Care Workforce, Residency Slots & NP Scope",
      cluster: "health",
      tier: 2,
      annualFiscalB: 8,
      gdpBoostPct: 0.15,
      wellbeing: ["healthspan", "security"],
      impactLabel: "$5–10B/yr net savings + faster access",
      sources: "CBO; Commonwealth Fund; Brookings",
      mechanism: "Lift the 1997 cap on Medicare-funded medical residency slots (prioritizing primary care, geriatrics, and psychiatry), grant full practice authority to nurse practitioners/PAs nationwide, and streamline licensure for qualified foreign-trained physicians.",
      evidence: "The U.S. faces acute primary-care and mental-health shortages that push patients into expensive emergency rooms and delay early chronic-disease management. Increasing clinician supply is also essential to prevent wait times under any coverage expansion.",
      tradeoffs: "Upfront graduate medical education funding is required before supply increases; physician groups (AMA) raise concerns over training-standard differences when expanding non-physician scope of practice."
    },
    {
      id: "hlt-nutrition-sugar",
      code: "H-06",
      title: "Preventative Nutrition: Tiered Sugar Levy & Farm Subsidy Shift",
      cluster: "health",
      tier: 2,
      annualFiscalB: 14,
      gdpBoostPct: 0.12,
      wellbeing: ["healthspan"],
      impactLabel: "+$10–15B/yr revenue + lower chronic disease",
      sources: "CDC; OECD; UK Soft Drinks Levy Evaluations",
      mechanism: "Enact a tiered manufacturer levy on high-sugar drinks (incentivizing formula reformulation like the UK levy), clear front-of-pack nutrition labels, and shift agricultural subsidies toward fruits, vegetables, and legumes.",
      evidence: "The UK's tiered Soft Drinks Industry Levy cut sugar content in soft drinks by over 30% as manufacturers reformulated to avoid higher tax brackets, while funding school sports and nutrition.",
      tradeoffs: "Excise taxes are regressive on lower-income households unless paired with fresh-produce subsidies/rebates; faces fierce lobbying from beverage and ultra-processed food industries."
    },
    {
      id: "hlt-capitated-prevention",
      code: "H-07",
      title: "Capitated Primary Care, Early Mental Health & Bulk-Negotiated GLP-1s",
      cluster: "health",
      tier: 2,
      annualFiscalB: 12,
      gdpBoostPct: 0.20,
      wellbeing: ["healthspan", "security"],
      impactLabel: "Budget-neutral to $15B/yr long-run savings",
      sources: "Health Affairs; USPSTF; CDC Diabetes Prevention Program",
      mechanism: "Replace rushed 15-minute fee-for-service primary visits with risk-adjusted monthly per-patient payments that reward blood-pressure control, embedded behavioral/mental healthcare, lifestyle coaching, and bulk-negotiated obesity/metabolic medications.",
      evidence: "Fee-for-service rewards surgical procedures over keeping people healthy. Prospective primary-care payments let clinics hire dietitians, care coordinators, and therapists to catch diabetes, hypertension, and depression years earlier.",
      tradeoffs: "Without strict risk adjustment and quality auditing, capitated models can tempt clinics to under-treat complex patients or cherry-pick healthy enrollees. High-cost metabolic drugs (GLP-1s) can raise near-term budgets unless unit prices are aggressively negotiated."
    },
    {
      id: "hlt-antitrust-caps",
      code: "H-08",
      title: "Hospital Antitrust Enforcement & Monopoly Price Caps",
      cluster: "health",
      tier: 2,
      annualFiscalB: 35,
      gdpBoostPct: 0.15,
      wellbeing: ["security", "stability"],
      impactLabel: "$25–50B/yr federal (via lower premiums)",
      sources: "CBO (Dec 2026); Brookings; FTC",
      mechanism: "Aggressively block horizontal hospital mergers and vertical buyouts of physician groups; cap commercial prices in concentrated markets (and out-of-network billing) at 150–175% of Medicare rates.",
      evidence: "CBO (Dec 2026) reports hospitals charge commercial plans 182% of Medicare for inpatient and 240% for outpatient care, accounting for >40¢ of every premium dollar. Lower commercial premiums shrink both ACA subsidies and the tax-excluded employer health subsidy.",
      tradeoffs: "Large hospital systems argue consolidation achieves clinical scale and funds capital upgrades; sharp price caps could force marginal community facilities to shrink services unless phased in."
    },
    {
      id: "hlt-decouple-employer",
      code: "H-09",
      title: "Decouple Health Insurance From Employment (End Job Lock)",
      cluster: "health",
      tier: 3,
      annualFiscalB: 95,
      gdpBoostPct: 0.45,
      wellbeing: ["mobility", "security"],
      impactLabel: "+$80–140B/yr fiscal capacity + job mobility",
      sources: "CBO Tax Expenditure Reports; Brookings; Heritage",
      mechanism: "Gradually cap and phase out the ~$350B+/yr federal tax exclusion for employer-sponsored insurance, converting it into portable, age/income-adjusted health credits or universal baseline coverage tied to the person—not the job.",
      evidence: "Economists across left and right agree tying health insurance to employers is a WWII-era accident that traps workers in mismatched jobs ('job lock'), penalizes startups/freelancers, and hides true healthcare prices from families.",
      tradeoffs: "Politically daunting: over 150 million Americans get insurance through work and fear disruption or higher out-of-pocket costs during a transition, even if employer wages rise to compensate."
    },
    {
      id: "hlt-all-payer",
      code: "H-10",
      title: "All-Payer Rate Setting & Global Hospital Budgets",
      cluster: "health",
      tier: 3,
      annualFiscalB: 80,
      gdpBoostPct: 0.30,
      wellbeing: ["healthspan", "security", "stability"],
      impactLabel: "$60–110B/yr federal ($150B+ national)",
      sources: "Health Affairs; AMA Journal of Ethics; Maryland HSCRC",
      mechanism: "Preserve multiple public and private insurers (like Germany, Switzerland, or Japan), but establish one uniform regulated fee schedule and annual global hospital budgets across all payers, paired with auto-enrollment.",
      evidence: "Maryland's all-payer hospital system and peer European multi-payer countries demonstrate that uniform price negotiation slashes both administrative billing overhead and monopoly hospital markups without abolishing private insurance.",
      tradeoffs: "Requires strong, insulated rate-setting commissions to resist industry capture; hospitals lose pricing autonomy and may slow expansion of lucrative elective facilities."
    },
    {
      id: "hlt-single-payer-hybrid",
      code: "H-11",
      title: "Universal Public Baseline / Single-Payer Redesign",
      cluster: "health",
      tier: 3,
      annualFiscalB: 45,
      gdpBoostPct: 0.25,
      wellbeing: ["healthspan", "security", "mobility"],
      impactLabel: "Lower total NHE (up to -$0.7T/yr); net fiscal depends on tax swap",
      sources: "CBO (2020/2022 Single-Payer Reports); PNHP; CRFB; Manhattan Institute",
      mechanism: "Consolidate core coverage into a universal federal payer (Medicare-based fee schedule) eliminating deductibles/medical bankruptcy, financed by replacing private premiums with dedicated payroll/income taxes (modeled here as net fiscal gain after matching replacement tax).",
      evidence: "CBO's analysis of five single-payer designs found total national health spending (public + private) could fall—by up to $0.7T/yr by 2030 in lower-rate designs—by cutting insurer overhead to ~1.5–1.6% and lowering provider rates.",
      tradeoffs: "CBO also projects sharply higher federal outlays requiring large broad-based taxes (CRFB/Manhattan Institute emphasize major tax-design hurdles), greater demand-driven wait times/congestion where provider supply lags, and job displacement in private health insurance."
    },

    // ---------------- 3. HOUSING DENSITY & JOB MOBILITY (10) ----------------
    {
      id: "hsg-parking-minimums",
      code: "M-01",
      title: "Abolish Off-Street Parking Minimums Nationwide",
      cluster: "housing",
      tier: 1,
      annualFiscalB: 5,
      gdpBoostPct: 0.20,
      wellbeing: ["security", "connection", "stability"],
      impactLabel: "-10–15% build cost · denser walkable blocks",
      sources: "Donald Shoup; Sightline Institute; Pew",
      mechanism: "Condition federal highway/transit grants on states and cities eliminating mandatory off-street parking quotas for new housing and small businesses, letting developers build only the parking residents actually want.",
      evidence: "Structured garage parking adds $25k–$75k per space to apartment costs and forces buildings apart—destroying walkability. Cities from Minneapolis and Austin to Buffalo and San Jose saw immediate infill housing gains after repealing mandates.",
      tradeoffs: "Spillover curbside parking pressure in neighborhoods that keep street parking free; works best when paired with residential parking permits or market-priced meters."
    },
    {
      id: "hsg-single-stair",
      code: "M-02",
      title: "Legalize Single-Stair Apartment Buildings (Up to 6 Stories)",
      cluster: "housing",
      tier: 1,
      annualFiscalB: 4,
      gdpBoostPct: 0.18,
      wellbeing: ["security", "connection"],
      impactLabel: "-6–13% build cost · unlocks family-sized flats",
      sources: "Pew Charitable Trusts (Feb & Nov 2025); Niskanen; Sightline",
      mechanism: "Update state building codes (mirroring Seattle, Honolulu, and European standards) to allow sprinklered, fire-hardened apartment buildings up to 6 stories with one central stairwell instead of two.",
      evidence: "Pew's Feb 2025 safety audit found modern sprinklered single-stair buildings up to 6 stories have fire-safety records comparable to other modern apartments while cutting construction costs 6–13% and enabling bright, cross-ventilated 2- and 3-bedroom apartments on small urban lots.",
      tradeoffs: "Some firefighter unions remain skeptical and demand strict compliance with full sprinkler coverage, pressurized stair shafts, and fire-department ladder access."
    },
    {
      id: "mob-licensing",
      code: "M-03",
      title: "Interstate Occupational Licensing Reciprocity & De-Licensing",
      cluster: "housing",
      tier: 1,
      annualFiscalB: 10,
      gdpBoostPct: 0.35,
      wellbeing: ["mobility", "security"],
      impactLabel: "+0.35% GDP · unlocks cross-state careers",
      sources: "Brookings; The Hamilton Project (Kleiner); FTC",
      mechanism: "Enact universal interstate compacts recognizing state licenses across borders (nurses, teachers, electricians, counselors) and convert unnecessary low-risk occupational licenses into voluntary certifications.",
      evidence: "Hamilton Project research documents that licensed occupations surged from <5% of U.S. workers in the 1950s to ~20–25% today—blocking interstate moves (especially for military spouses and mid-career workers) and inflating service prices without clear quality gains.",
      tradeoffs: "Incumbent licensed guilds resist increased competition and argue state-specific testing protects consumers from fraud or unsafe practice in high-risk trades."
    },
    {
      id: "mob-noncompete",
      code: "M-04",
      title: "Ban Non-Compete Clauses for Non-Executive Workers",
      cluster: "housing",
      tier: 1,
      annualFiscalB: 8,
      gdpBoostPct: 0.25,
      wellbeing: ["mobility"],
      impactLabel: "+0.25% GDP · faster wage & startup growth",
      sources: "FTC; The Hamilton Project; Brookings",
      mechanism: "Enact statutory federal prohibition on employer non-compete agreements for workers below senior executive thresholds, relying instead on targeted NDA and trade-secret law.",
      evidence: "Roughly 1 in 5 U.S. workers are bound by non-competes—even low-wage service staff. California's century-long ban on non-competes is widely cited by economists as a catalyst for Silicon Valley's rapid talent circulation and startup formation.",
      tradeoffs: "Employers argue non-competes protect investments in specialized employee training and client relationships, and may lean more heavily on NDAs or deferred equity vesting."
    },
    {
      id: "hsg-upzone-transit",
      code: "M-05",
      title: "By-Right Transit Upzoning & Ending Single-Family-Only Bans",
      cluster: "housing",
      tier: 2,
      annualFiscalB: 18,
      gdpBoostPct: 1.25,
      wellbeing: ["mobility", "security", "connection", "stability"],
      impactLabel: "+1.0–1.5% GDP (conservative) · major rent relief",
      sources: "Hsieh & Moretti (AEA); Brookings; Pew Minneapolis Study (2024)",
      mechanism: "Tie federal infrastructure grants to state reforms legalizing 4-plexes/townhomes on residential lots and 5–8 story mixed-use apartments by-right within 800m of rail and frequent bus stations.",
      evidence: "Hsieh & Moretti (AEA) showed housing supply restrictions in high-productivity metros trapped millions of workers out of top job markets, depressing U.S. GDP by multiple percentage points. Pew (2024) found Minneapolis's supply reforms held rent growth near ~1% over 5 years while peer cities surged.",
      tradeoffs: "Strong opposition from existing homeowners worried about neighborhood character, traffic, school crowding, or slower home-equity appreciation; requires parallel upgrades to local water, sewer, and transit capacity."
    },
    {
      id: "hsg-active-streets",
      code: "M-06",
      title: "Preventative Urban Design: Protected Bikeways, Shade & Safe Streets",
      cluster: "housing",
      tier: 2,
      annualFiscalB: -5,
      gdpBoostPct: 0.22,
      wellbeing: ["healthspan", "connection", "stability"],
      impactLabel: "-$5B/yr shift · cuts chronic disease & crashes",
      sources: "CDC; WHO; NACTO; USDOT",
      mechanism: "Reallocate a share of urban highway-widening funds into connected protected bike lanes, continuous shaded sidewalks, raised crosswalks, and 20-mph neighborhood speed designs.",
      evidence: "Walkable, bikeable neighborhoods build 30+ minutes of daily movement effortlessly into routines—preventing cardiovascular disease and diabetes while reducing ~40,000 annual U.S. traffic deaths and saving households ~$10k/yr per avoided second car.",
      tradeoffs: "Reclaiming street space from car lanes and free parking triggers political pushback in car-dependent areas unless paired with reliable bus/rail alternatives."
    },
    {
      id: "hsg-transit-permitting",
      code: "M-07",
      title: "Standardized Transit Builds & Permitting Shot-Clocks",
      cluster: "housing",
      tier: 2,
      annualFiscalB: 15,
      gdpBoostPct: 0.40,
      wellbeing: ["security", "mobility", "stability"],
      impactLabel: "-30–50% transit/grid build cost · faster delivery",
      sources: "NYU Transit Costs Project; Brookings; Flyvbjerg",
      mechanism: "Build in-house public engineering capacity, adopt standardized off-the-shelf station designs (Madrid/Paris model), enforce 1–2 year permitting shot-clocks for clean energy, infill housing, and transit, and narrow NEPA litigation delays.",
      evidence: "The NYU Transit Costs Project found U.S. urban rail costs 3–6× more per kilometer than Spain, France, or Italy due to bespoke oversized stations, over-reliance on external consultants, utility relocation fights, and multi-year litigation loops.",
      tradeoffs: "Streamlining environmental review and judicial standing reduces local community groups' leverage to halt or modify projects over localized noise, historic, or ecological objections."
    },
    {
      id: "mob-portable-childcare",
      code: "M-08",
      title: "Portable Worker Benefits & Childcare Supply Reform",
      cluster: "housing",
      tier: 2,
      annualFiscalB: -10,
      gdpBoostPct: 0.45,
      wellbeing: ["security", "mobility"],
      impactLabel: "+0.45% GDP · boosts prime-age labor supply",
      sources: "Brookings; Aspen Institute; CBO Labor Studies",
      mechanism: "Create universal portable benefit accounts (retirement, paid leave) that travel automatically between employers and gig work, paired with zoning/licensing reforms to expand affordable neighborhood childcare supply.",
      evidence: "High childcare costs and employer-tied benefits push hundreds of thousands of skilled parents out of the workforce or into under-employed roles. Expanding labor-force participation directly expands income & payroll tax bases.",
      tradeoffs: "Matching contributions for low-wage workers carry upfront federal costs (~$10B/yr net before growth feedback); childcare deregulation must preserve core child-safety standards."
    },
    {
      id: "hsg-lvt",
      code: "M-09",
      title: "Split-Rate Land Value Taxation (LVT) Incentives",
      cluster: "housing",
      tier: 3,
      annualFiscalB: 6,
      gdpBoostPct: 0.50,
      wellbeing: ["security", "mobility", "stability"],
      impactLabel: "+0.50% GDP · ends vacant-lot speculation",
      sources: "Lincoln Institute of Land Policy; OECD",
      mechanism: "Incentivize states and cities to shift local property taxes off buildings/improvements (which punishes building housing) onto unimproved land value (which makes holding vacant urban lots or surface parking lots expensive).",
      evidence: "Economists since Adam Smith and Henry George note pure land taxes have zero deadweight economic loss because land supply is fixed—rewarding owners who build dense homes near transit and jobs.",
      tradeoffs: "Accurately separating land value from building value requires sophisticated appraisal systems; longtime land-rich, cash-poor homeowners (e.g., retirees) need tax-deferral protections."
    },
    {
      id: "hsg-rail-value-capture",
      code: "M-10",
      title: "Regional Rail + Transit-Oriented Value Capture (Tokyo Model)",
      cluster: "housing",
      tier: 3,
      annualFiscalB: -8,
      gdpBoostPct: 0.65,
      wellbeing: ["mobility", "connection", "stability"],
      impactLabel: "+0.65% GDP · self-financing dense hubs",
      sources: "OECD; World Bank; Transit Costs Project",
      mechanism: "Modernize metro commuter lines into high-frequency electrified regional rail and empower transit agencies to develop and lease dense housing/retail directly over stations and yards, capturing the land-value surge created by rail.",
      evidence: "Tokyo's private railways and Hong Kong's MTR finance world-class transit largely through real-estate value capture above stations—creating car-optional, high-productivity metropolitan labor markets.",
      tradeoffs: "Requires significant upfront capital, high institutional competence, and overcoming fragmented U.S. municipal zoning across dozens of suburban jurisdictions."
    },

    // ---------------- 4. EDUCATION, CHILDHOOD & HUMAN CAPITAL (8) ----------------
    {
      id: "edu-phonics-tutoring",
      code: "E-01",
      title: "Science of Reading (Structured Phonics) & High-Dosage Tutoring",
      cluster: "education",
      tier: 1,
      annualFiscalB: -4,
      gdpBoostPct: 0.28,
      wellbeing: ["mobility", "connection"],
      impactLabel: "-$4B/yr · proven literacy & math leap",
      sources: "NAEP; NBER; Brookings Education Studies",
      mechanism: "Tie federal Title I education grants to evidence-based structured phonics instruction in K–3 and fund targeted small-group high-dosage tutoring (3×/week) for students falling behind in reading or math.",
      evidence: "Mississippi's statewide adoption of structured phonics and early reading coaching lifted its 4th-grade NAEP scores from near the bottom to above the national average. Randomized trials consistently show high-dosage tutoring is one of the highest-impact K–12 interventions.",
      tradeoffs: "Requires retraining teachers and funding trained tutors; school districts often resist federal curriculum guardrails."
    },
    {
      id: "edu-meals-sleep",
      code: "E-02",
      title: "Universal Scratch-Cooked School Meals & Later Teen Start Times",
      cluster: "education",
      tier: 1,
      annualFiscalB: -8,
      gdpBoostPct: 0.14,
      wellbeing: ["healthspan", "security"],
      impactLabel: "-$8B/yr · better teen sleep, focus & health",
      sources: "CDC; American Academy of Pediatrics; Brookings",
      mechanism: "Provide universal nutritious, minimally processed school breakfasts/lunches (ending means-testing paperwork) and incentivize middle and high schools to start at 8:30 AM or later.",
      evidence: "CDC and AAP research shows teens' circadian clocks shift later during puberty; starting high school after 8:30 AM boosts sleep, cuts teen depression and car crashes, and improves attendance. Universal school meals eliminate administrative stigma and boost nutrition.",
      tradeoffs: "Universal meals cost ~$8–10B/yr federally; later high school start times require rescheduling bus tiers and after-school sports/childcare."
    },
    {
      id: "edu-college-accountability",
      code: "E-03",
      title: "Higher-Ed Risk-Sharing & Program Earnings Transparency",
      cluster: "education",
      tier: 1,
      annualFiscalB: 16,
      gdpBoostPct: 0.10,
      wellbeing: ["security", "mobility"],
      impactLabel: "$12–20B/yr saved · curbs predatory debt",
      sources: "CBO Student Loan Analyses; Brookings; AEI",
      mechanism: "Require colleges receiving federal student loans to pay a small share of unpaid balances for degree programs whose graduates persistently fail to out-earn high school grads, and publish clear net-price & earnings dashboards.",
      evidence: "Unlimited federal Grad PLUS and undergraduate lending enabled rapid tuition inflation without tying institutional funding to student outcomes. Risk-sharing aligns university incentives with graduate employability.",
      tradeoffs: "Could discourage colleges from admitting lower-income or higher-risk students unless risk-sharing formulas adjust carefully for incoming student demographics and public-service majors."
    },
    {
      id: "edu-apprenticeships",
      code: "E-04",
      title: "German/Swiss-Style Dual Apprenticeships & Vocational Pathways",
      cluster: "education",
      tier: 2,
      annualFiscalB: -5,
      gdpBoostPct: 0.42,
      wellbeing: ["mobility", "security"],
      impactLabel: "+0.42% GDP · debt-free high-wage careers",
      sources: "OECD; Brookings; Aspen Institute",
      mechanism: "Establish national portable industry credentials and co-funded employer apprenticeships starting in 11th/12th grade and community colleges across nursing/allied health, grid electricians, software, and advanced manufacturing.",
      evidence: "In Switzerland and Germany, ~50–70% of youth enter paid dual-track apprenticeships, producing far lower youth unemployment and strong middle-class wages without four-year student debt.",
      tradeoffs: "Requires sustained employer buy-in (firms worry competitors will poach trained apprentices) and overcoming cultural stigma that views non-college tracks as second-tier."
    },
    {
      id: "edu-early-childhood",
      code: "E-05",
      title: "High-Quality Targeted Early Childhood & Nurse Home-Visiting",
      cluster: "education",
      tier: 2,
      annualFiscalB: -12,
      gdpBoostPct: 0.38,
      wellbeing: ["healthspan", "mobility", "security"],
      impactLabel: "High Heckman ROI (quality-dependent)",
      sources: "James Heckman (NBER); Nurse-Family Partnership; Brookings",
      mechanism: "Scale voluntary Nurse-Family Partnership home visits for low-income first-time parents and fund strictly audited, high-quality early childhood care targeted to disadvantaged families.",
      evidence: "Nobel laureate James Heckman's analyses of Perry Preschool and Abecedarian show high-quality targeted early interventions yield strong long-run returns in adult earnings, health, and lower crime—while studies of Tennessee's pre-K prove under-resourced generic classrooms can fade out, making quality standards non-negotiable.",
      tradeoffs: "Upfront spending hits budgets now while fiscal paybacks arrive 15–25 years later; scaling small demonstration quality nationwide is operationally difficult."
    },
    {
      id: "edu-school-finance",
      code: "E-06",
      title: "Decouple K-12 Funding From Hyper-Local Property Taxes",
      cluster: "education",
      tier: 2,
      annualFiscalB: 0,
      gdpBoostPct: 0.25,
      wellbeing: ["mobility", "connection"],
      impactLabel: "State-level shift · narrows zip-code gaps",
      sources: "Raj Chetty (Opportunity Atlas 2026); Brookings",
      mechanism: "Shift school finance from fragmented local property-tax districts to state-level weighted per-pupil funding (weighted higher for poverty/special needs) paired with open enrollment and Chetty-style housing mobility vouchers.",
      evidence: "Raj Chetty's Opportunity Atlas (40M+ records) proves a child's census tract powerfully shapes adult earnings and health; tying school budgets to affluent enclave property taxes reinforces exclusionary zoning.",
      tradeoffs: "Wealthy suburban districts fiercely oppose pooling local property-tax revenues statewide; funding alone improves outcomes only when paired with strong instructional standards."
    },
    {
      id: "edu-child-allowance",
      code: "E-07",
      title: "Universal Streamlined Child Allowance (Zero Benefit Cliffs)",
      cluster: "education",
      tier: 3,
      annualFiscalB: -35,
      gdpBoostPct: 0.30,
      wellbeing: ["security", "healthspan", "mobility"],
      impactLabel: "-$35B/yr net (after consolidating credits)",
      sources: "National Academies of Sciences; Niskanen Center; CBO",
      mechanism: "Replace overlapping child tax breaks and steep benefit cliffs with a simple, automatic monthly child allowance that phases down smoothly at higher incomes—giving families predictable breathing room.",
      evidence: "The 2021 expanded Child Tax Credit cut U.S. child poverty nearly in half within months; National Academies research links reduced childhood poverty to better brain development, school attainment, and lower future health costs.",
      tradeoffs: "Costs tens of billions annually even after consolidating older credits; critics (e.g., some labor economists) debate whether removing work requirements modestly reduces labor-force participation among some parents."
    },
    {
      id: "edu-skills-accounts",
      code: "E-08",
      title: "Portable Lifetime Skills Accounts for AI & Career Transitions",
      cluster: "education",
      tier: 3,
      annualFiscalB: -8,
      gdpBoostPct: 0.28,
      wellbeing: ["mobility", "security"],
      impactLabel: "-$8B/yr · cushions AI job churn",
      sources: "OECD; The Hamilton Project; Singapore SkillsFuture",
      mechanism: "Provide every adult a portable retraining stipend (modeled on Singapore's SkillsFuture) redeemable strictly at outcomes-audited short credentials, community colleges, and technical bootcamps.",
      evidence: "Traditional 4-year degrees are too slow and rigid for mid-career workers displaced by automation or AI; portable modular skill credits raise career resilience and wage adaptability.",
      tradeoffs: "Without strict placement-rate auditing, training vouchers can be captured by low-quality for-profit providers—requiring rigorous outcome enforcement."
    },

    // ---------------- 5. ENERGY, GRID & CLIMATE RESILIENCE (8) ----------------
    {
      id: "eng-transmission",
      code: "G-01",
      title: "Interregional Transmission Permitting & FERC Order 1920",
      cluster: "energy",
      tier: 1,
      annualFiscalB: 6,
      gdpBoostPct: 0.35,
      wellbeing: ["security", "stability"],
      impactLabel: "+0.35% GDP · cuts power bills & blackouts",
      sources: "FERC Order 1920 (2024–2026); Princeton REPEAT; R Street",
      mechanism: "Grant FERC federal backstop siting authority for high-voltage interstate transmission lines (matching existing federal authority for natural-gas pipelines) and enforce multi-regional cost allocation.",
      evidence: "Over 2,000 GW of cheap solar, wind, and storage sit stuck in U.S. grid interconnection queues. Expanding interregional transmission lowers household electricity bills, stabilizes AI/industrial power demand, and cuts blackout risk during extreme heat/cold.",
      tradeoffs: "State utility commissions and landowners along transmission corridors resist federal eminent domain and cost-sharing across state lines."
    },
    {
      id: "eng-nfip-flood",
      code: "G-02",
      title: "Reform Flood Insurance (NFIP) & End Repeat-Disaster Subsidies",
      cluster: "energy",
      tier: 1,
      annualFiscalB: 14,
      gdpBoostPct: 0.08,
      wellbeing: ["security", "stability"],
      impactLabel: "$10–18B/yr saved · stops repeat flood losses",
      sources: "GAO-27-108012 (Oct 2026); CBO-62839 (Oct 2026)",
      mechanism: "Complete actuarial risk pricing for the National Flood Insurance Program (which owes Treasury ~$22.5B per CRS/GAO Nov 2026), mandate upfront property-level flood/wildfire risk disclosure before sales, and fund one-time voluntary buyouts instead of repeatedly rebuilding flooded homes.",
      evidence: "GAO (Nov 2026) found ~86% of high-risk U.S. properties still lack NFIP coverage, exposing taxpayers to ad-hoc disaster bailouts, while subsidized repeat-loss properties account for a disproportionate share of claims.",
      tradeoffs: "Actuarial premiums raise housing costs sharply for existing working-class homeowners in coastal or river floodplains—requiring means-tested transition vouchers or buyout assistance."
    },
    {
      id: "eng-cooling-noise",
      code: "G-03",
      title: "Urban Tree Canopies, Cool Roofs & Traffic Noise Standards",
      cluster: "energy",
      tier: 1,
      annualFiscalB: -3,
      gdpBoostPct: 0.08,
      wellbeing: ["healthspan", "connection", "stability"],
      impactLabel: "-$3B/yr · cuts heat deaths, AC bills & stress",
      sources: "WHO Environmental Noise Guidelines; EPA; CDC",
      mechanism: "Require reflective/green roofs on large commercial flat roofs, fund urban tree-canopy planting in historically paved low-income heat islands, and enforce acoustic camera/muffler standards on loud urban vehicles.",
      evidence: "Urban heat islands can run 5–10°F hotter than shaded neighborhoods, driving summer heat hospitalizations and power spikes. WHO links chronic road-traffic noise directly to hypertension, sleep disruption, and cardiovascular disease.",
      tradeoffs: "Modest municipal tree-maintenance budgets; acoustic enforcement cameras face privacy and anti-fine pushback from motorists."
    },
    {
      id: "eng-congestion-pricing",
      code: "G-04",
      title: "Downtown Congestion Pricing With Transit Capital Lockbox",
      cluster: "energy",
      tier: 2,
      annualFiscalB: 10,
      gdpBoostPct: 0.18,
      wellbeing: ["healthspan", "security", "connection", "stability"],
      impactLabel: "Faster ambulances (-65s) + self-funded transit",
      sources: "MTA (2026); NBER (Jul 2026); Tax Foundation; Vital City",
      mechanism: "Authorize and incentivize major congested U.S. metros (SF, LA, Boston, DC, Chicago) to adopt variable peak-hour cordon tolls dedicated strictly to bus/rail upgrades.",
      evidence: "NYC's Year-1 Congestion Relief Zone (2025–2026) cut vehicle entries 11% (~67,000 fewer cars/day), raised >$550M for MTA capital upgrades, and a July 2026 NBER paper found it cut EMS ambulance response times by 63–70 seconds (5–6%).",
      tradeoffs: "Politically unpopular with suburban commuters lacking good transit alternatives (Vital City also notes operating overhead trimmed early net margins); requires low-income exemptions and visible bus/rail improvements from Day 1."
    },
    {
      id: "eng-nuclear-geothermal",
      code: "G-05",
      title: "Modernize Nuclear Licensing (NRC) & Fast-Track Geothermal",
      cluster: "energy",
      tier: 2,
      annualFiscalB: 4,
      gdpBoostPct: 0.28,
      wellbeing: ["stability", "healthspan"],
      impactLabel: "+0.28% GDP · clean 24/7 firm power",
      sources: "MIT Energy Initiative; Breakthrough Institute; DOE",
      mechanism: "Shift the Nuclear Regulatory Commission to predictable, risk-informed milestone licensing for standardized reactors (enabling Flyvbjerg-style modular builds) and extend oil/gas permitting categorical exclusions to next-gen enhanced geothermal.",
      evidence: "Clean, firm 24/7 baseload power complements intermittent solar/wind, slashing total decarbonization costs and eliminating coal/gas PM2.5 mortality without overbuilding massive battery banks.",
      tradeoffs: "Nuclear plants still face high upfront capital costs and long-term waste-repository politics; streamlining NRC oversight must strictly preserve radiation safety credibility."
    },
    {
      id: "eng-dynamic-vpp",
      code: "G-06",
      title: "Dynamic Electricity Pricing & Virtual Power Plants (VPPs)",
      cluster: "energy",
      tier: 2,
      annualFiscalB: 3,
      gdpBoostPct: 0.16,
      wellbeing: ["security", "stability"],
      impactLabel: "Saves $10B+/yr in utility peaker costs",
      sources: "DOE VPP Liftoff Report; FERC; RMI",
      mechanism: "Reform state utility rate structures so households with EVs, heat pumps, smart thermostats, and home batteries earn real-time payments for shifting load away from peak summer/winter hours.",
      evidence: "DOE estimates scaling Virtual Power Plants to 80–160 GW by 2030 could meet 10–20% of U.S. peak electricity demand at roughly half the cost of building new fossil peaker plants—lowering utility bills for all ratepayers.",
      tradeoffs: "Incumbent investor-owned utilities often resist VPPs because their regulated profits depend on building capital-intensive grid hardware; low-income households without smart appliances need bill-spike protections."
    },
    {
      id: "eng-clean-standard",
      code: "G-07",
      title: "Tech-Neutral Clean Electricity Standard & Border Carbon Adjustment",
      cluster: "energy",
      tier: 3,
      annualFiscalB: 25,
      gdpBoostPct: 0.12,
      wellbeing: ["healthspan", "stability"],
      impactLabel: "+$20–30B/yr border revenue · cleaner air",
      sources: "Resources for the Future; OECD; CBO",
      mechanism: "Replace volatile, complex clean-energy tax credits with a predictable, technology-neutral emissions performance standard paired with a foreign pollution border fee on carbon-intensive imported steel, cement, and aluminum.",
      evidence: "Predictable standards let markets pick the cheapest clean mix (solar, storage, nuclear, geothermal) while border adjustments prevent carbon leakage and reward cleaner U.S. manufacturing.",
      tradeoffs: "Border fees can trigger trade retaliation from partner countries and raise intermediate industrial input costs (steel, cement) for construction."
    },
    {
      id: "eng-adaptation-bank",
      code: "G-08",
      title: "Proactive Disaster Adaptation & Resilient Building Codes",
      cluster: "energy",
      tier: 3,
      annualFiscalB: 10,
      gdpBoostPct: 0.15,
      wellbeing: ["healthspan", "security", "stability"],
      impactLabel: "Cuts future disaster bailouts & insurance spikes",
      sources: "CBO-62839 (Oct 2026); GAO-26-109045; NIBS",
      mechanism: "Tie federal FEMA disaster eligibility to states adopting modern wildfire-, hurricane-, and flood-resilient building codes, undergrounding high-risk power lines, and pre-investing in nature-based flood buffers.",
      evidence: "CBO (Oct 2026) and NIBS mitigation studies find proactive flood and wildfire hardening significantly reduces both catastrophic property losses and federal disaster-relief outlays over 30-year horizons.",
      tradeoffs: "Hardened building codes add modest upfront construction costs (1–3%), which developers sometimes resist unless paired with zoning/permitting cost savings."
    },

    // ---------------- 6. JUSTICE, STATE CAPACITY & CIVIC TRUST (8) ----------------
    {
      id: "civ-time-tax",
      code: "C-01",
      title: "End the 'Time Tax': Pre-Filled Free Tax Filing & Unified Benefits Portal",
      cluster: "civic",
      tier: 1,
      annualFiscalB: 8,
      gdpBoostPct: 0.18,
      wellbeing: ["security", "connection"],
      impactLabel: "Saves 1B+ household hrs/yr + $8B admin waste",
      sources: "Yale Budget Lab (2024); Tax Policy Center; Estonia MTA; Tax Foundation",
      mechanism: "Provide permanent free, pre-populated federal tax filing for simple W-2/1099 earners (using data the IRS already holds) and connect state/federal eligibility databases so citizens don't re-submit identical paperwork across agencies.",
      evidence: "Americans spend over a billion hours and tens of billions of dollars annually filing routine taxes and navigating benefits paperwork. Estonia and Nordic countries process simple personal returns in minutes online with near-zero friction.",
      tradeoffs: "Tax Foundation cautions that the U.S. tax code's complex family/deduction rules limit how many returns can be 100% automatic without also simplifying deductions; commercial tax-prep firms strongly lobby against public filing."
    },
    {
      id: "civ-immigration",
      code: "C-02",
      title: "Clear Legal Immigration Backlogs & Portable High-Skill Work Visas",
      cluster: "civic",
      tier: 1,
      annualFiscalB: 45,
      gdpBoostPct: 0.85,
      wellbeing: ["mobility", "stability", "security"],
      impactLabel: "+$45B/yr fiscal + 0.85% GDP (counters aging)",
      sources: "CBO (Feb 2026 Outlook & 2024 Analysis); Brookings; AEI; AAF",
      mechanism: "Recapture unused employment green cards, abolish arbitrary per-country caps, staple green cards to U.S. STEM/medical PhDs, and make work visas portable across employers—paired with fast, orderly border asylum adjudication.",
      evidence: "CBO's Feb 2026 Outlook explicitly found that lower immigration added $0.5 trillion to projected 10-year deficits by shrinking the working-age taxpayer base, whereas clearing legal work backlogs boosts GDP, innovation, and Social Security/Medicare payroll taxes.",
      tradeoffs: "Rapid local population inflows can strain tight municipal housing, schools, and clinics unless paired with pro-housing supply reforms; some domestic workers worry about wage competition in specific narrow sectors."
    },
    {
      id: "civ-youth-digital",
      code: "C-03",
      title: "Youth Digital Safety, Phone-Free Schools & Gambling Guardrails",
      cluster: "civic",
      tier: 1,
      annualFiscalB: 2,
      gdpBoostPct: 0.12,
      wellbeing: ["healthspan", "connection"],
      impactLabel: "Targets teen anxiety, sleep & addiction",
      sources: "U.S. Surgeon General; CDC Youth Data; NBER",
      mechanism: "Adopt bell-to-bell smartphone-free K–12 schools, require chronological/non-addictive default feeds and privacy-preserving age checks for minors under 16, and restrict predatory 24/7 mobile sports-betting inducement ads.",
      evidence: "CDC youth mental-health indicators deteriorated sharply alongside 24/7 algorithmic smartphone adoption, while early school-district phone bans report measurable gains in focus, social interaction, and lower cyberbullying; mobile sports-betting legalization has driven rising household financial distress.",
      tradeoffs: "Age-verification mandates raise legitimate First Amendment and user-privacy concerns if implemented poorly (must use device-level/zero-knowledge tokens rather than handing IDs to every website); sportsbooks and platforms strongly lobby against ad/algorithm limits."
    },
    {
      id: "civ-justice-reentry",
      code: "C-04",
      title: "Swift-and-Certain Deterrence, Crisis Diversion & Prison Re-Entry",
      cluster: "civic",
      tier: 2,
      annualFiscalB: 22,
      gdpBoostPct: 0.25,
      wellbeing: ["healthspan", "security", "mobility", "connection"],
      impactLabel: "$15–30B/yr public savings + lower recidivism",
      sources: "Brennan Center for Justice (2026); Prison Policy Initiative (Nov 2026); Brookings",
      mechanism: "Reallocate funding within America's ~$270B/yr criminal justice system away from long, counterproductive sentences for non-violent offenses toward high-clearance community policing (swift, certain accountability for violent crime), 988 mental-health crisis teams, and prison vocational/addiction rehab.",
      evidence: "Brennan Center and Prison Policy Initiative (2026) document >50% 3-year recidivism and ~$500k in lost lifetime earnings per incarcerated person. Criminological evidence shows certainty of apprehension deters violent crime far more effectively than ultra-long prison terms, while prison education cuts re-offending sharply.",
      tradeoffs: "Poorly executed decarceration without genuine mental-health beds, addiction treatment, and swift accountability for repeat violent offenders risks public disorder and erodes civic trust."
    },
    {
      id: "civ-state-tech",
      code: "C-05",
      title: "Rebuild In-House Public Tech & Engineering Capacity",
      cluster: "civic",
      tier: 2,
      annualFiscalB: 14,
      gdpBoostPct: 0.12,
      wellbeing: ["connection", "stability"],
      impactLabel: "$10–18B/yr saved · fewer IT/infra disasters",
      sources: "GAO IT Modernization Reports (2025); NYU Transit Costs Project; Niskanen",
      mechanism: "Create competitive market-rate pay bands for civil-service software engineers, data scientists, procurement officers, and infrastructure engineers so agencies manage complex builds internally instead of outsourcing core competence to consultants.",
      evidence: "GAO (June 2025) found federal IT modernization routinely runs billions over budget because agencies lack technical staff to oversee contractors. Similarly, European transit agencies build rail 3–6× cheaper largely because they maintain deep in-house engineering teams.",
      tradeoffs: "Faces resistance from federal pay-scale rigidity and large government consulting contractors; higher public-sector tech salaries draw short-term political criticism even when they save multiples in avoided overruns."
    },
    {
      id: "civ-broadband-repair",
      code: "C-06",
      title: "Broadband Competition & National Consumer Right-to-Repair",
      cluster: "civic",
      tier: 2,
      annualFiscalB: 2,
      gdpBoostPct: 0.18,
      wellbeing: ["security", "mobility", "stability"],
      impactLabel: "Cuts household internet & replacement bills",
      sources: "FCC; FTC; Brookings",
      mechanism: "Ban exclusive landlord-ISP monopoly contracts in apartment buildings, streamline utility-pole access for competing fiber providers, and pass national consumer right-to-repair laws covering phones, appliances, cars, and farm equipment.",
      evidence: "Americans pay noticeably more for slower home broadband than European/Asian peers due to local ISP monopolies, while locked-down hardware diagnostics force premature replacement of working electronics and tractors.",
      tradeoffs: "Manufacturers argue right-to-repair can complicate cybersecurity, IP protection, and device safety warranties; incumbent ISPs argue pole-access rules reduce their return on rural network builds."
    },
    {
      id: "civ-third-places",
      code: "C-07",
      title: "Civic 'Third Places' & Public Realm Investment (Parks, Libraries, Plazas)",
      cluster: "civic",
      tier: 3,
      annualFiscalB: -6,
      gdpBoostPct: 0.12,
      wellbeing: ["connection", "healthspan", "mobility"],
      impactLabel: "-$6B/yr · directly combats loneliness & builds trust",
      sources: "Raj Chetty (Opportunity Insights); U.S. Surgeon General; OECD",
      mechanism: "Co-fund walkable neighborhood libraries (extended evening/weekend hours), green parks, public pools, and civic plazas—especially in newly upzoned urban neighborhoods.",
      evidence: "Chetty's Opportunity Insights research identified 'economic connectedness'—friendships across income lines built in shared schools, parks, and civic spaces—as the single strongest predictor of upward mobility, while the Surgeon General equates chronic social isolation's mortality risk to smoking.",
      tradeoffs: "Carries ongoing municipal operating and maintenance costs; public spaces succeed only when paired with clean upkeep and visible neighborhood safety."
    },
    {
      id: "civ-sunset-evidence",
      code: "C-08",
      title: "Civil Service Modernization & 10-Year Evidence Sunsets",
      cluster: "civic",
      tier: 3,
      annualFiscalB: 20,
      gdpBoostPct: 0.10,
      wellbeing: ["connection", "stability"],
      impactLabel: "$15–25B/yr saved · retires broken programs",
      sources: "GAO; Volcker Alliance; Brookings",
      mechanism: "Replace slow, rigid federal hiring with streamlined skills-based recruitment, empower accountable agency executives, and attach mandatory 10-year independent GAO/CBO outcome audits to major spending programs and tax breaks so ineffective ones automatically sunset.",
      evidence: "Dozens of outdated federal subsidies and overlapping programs survive indefinitely on legislative autopilot. Structured evidence reviews redirect money toward policies that actually move well-being metrics.",
      tradeoffs: "Creates uncertainty for long-term multi-year grants and researchers if Congress uses sunset reviews as political leverage rather than objective evaluation."
    },

    // ---------------- 7. FISCAL & TAX BASE (7) ----------------
    {
      id: "fis-irs-taxgap",
      code: "F-01",
      title: "IRS Modernization & Closing the High-End Tax Gap",
      cluster: "fiscal",
      tier: 1,
      annualFiscalB: 55,
      gdpBoostPct: 0.0,
      wellbeing: ["connection", "stability"],
      impactLabel: "+$40–70B/yr collected (taxes already owed)",
      sources: "CBO; U.S. Treasury Tax Gap Reports",
      mechanism: "Maintain multi-year funding for modern IRS data systems and specialized auditors targeting complex partnerships, pass-through entities, and offshore avoidance—without raising statutory tax rates.",
      evidence: "The U.S. loses over $600B/yr in unpaid legally owed taxes (Treasury). CBO estimates each $1 invested in targeted high-income enforcement returns $2–$4+ directly, plus deterrence gains.",
      tradeoffs: "Critics raise privacy and overreach concerns for small businesses unless enforcement funding is strictly ring-fenced to complex, high-income returns and paired with simpler free filing for ordinary households."
    },
    {
      id: "fis-loopholes",
      code: "F-02",
      title: "Close Distorting Tax Loopholes (Carried Interest, Step-Up, Carve-Outs)",
      cluster: "fiscal",
      tier: 1,
      annualFiscalB: 80,
      gdpBoostPct: 0.05,
      wellbeing: ["connection", "stability"],
      impactLabel: "+$60–110B/yr revenue",
      sources: "CBO Budget Options (2025–2034); CRFB; Tax Foundation",
      mechanism: "Tax carried interest as ordinary income, reform stepped-up basis on large inherited capital gains (above a generous exemption), and repeal special-interest corporate/fossil-fuel tax carve-outs.",
      evidence: "CBO's deficit-reduction menu shows the federal tax code spends over $1.8T/yr on tax expenditures—many of which distort investment toward tax shelters rather than productive businesses.",
      tradeoffs: "Investor groups argue reforming stepped-up basis complicates estate/family-business valuations and raises the cost of venture capital; requires clean exemptions for family farms and modest estates."
    },
    {
      id: "fis-deduction-caps",
      code: "F-03",
      title: "Cap Itemized Deductions & Phase Down Mortgage-Interest Distortion",
      cluster: "fiscal",
      tier: 2,
      annualFiscalB: 85,
      gdpBoostPct: 0.08,
      wellbeing: ["security", "stability"],
      impactLabel: "+$70–120B/yr + cools housing price inflation",
      sources: "CBO; Brookings; Tax Policy Center",
      mechanism: "Cap the tax value of itemized deductions (e.g., at 28%) and gradually lower the mortgage interest deduction cap—redirecting a fraction to first-time buyer down-payment support only in supply-reforming jurisdictions.",
      evidence: "Economic studies consistently show the mortgage interest deduction primarily inflates home prices in supply-constrained markets and flows overwhelmingly to upper-income households rather than boosting overall homeownership.",
      tradeoffs: "Politically unpopular among affluent homeowners in high-cost coastal states; must be phased in gradually to avoid abrupt drops in local property values."
    },
    {
      id: "fis-carbon-fee",
      code: "F-04",
      title: "Pollution & Carbon Fee With Low-Income Rebate",
      cluster: "fiscal",
      tier: 2,
      annualFiscalB: 95,
      gdpBoostPct: 0.10,
      wellbeing: ["healthspan", "stability"],
      impactLabel: "+$80–130B/yr net + sharp PM2.5 health gains",
      sources: "CBO; Resources for the Future; OECD",
      mechanism: "Levy an economy-wide fee on carbon and air-pollution emissions ($35–$50/ton rising steadily), rebating ~30–40% to lower- and middle-income households and devoting the net remainder to deficit reduction and grid upgrades.",
      evidence: "Economists across the spectrum view Pigouvian pollution pricing as the lowest-cost way to cut emissions while simultaneously reducing respiratory/cardiac illness from fossil-fuel particulate pollution.",
      tradeoffs: "Raises gasoline, heating, and electricity prices immediately; politically fragile because voters notice fuel-pump prices more vividly than quarterly rebates or cleaner air."
    },
    {
      id: "fis-ss-solvency",
      code: "F-05",
      title: "Social Security Solvency Mix (Payroll Cap + Progressive Indexing)",
      cluster: "fiscal",
      tier: 2,
      annualFiscalB: 130,
      gdpBoostPct: 0.0,
      wellbeing: ["security", "stability"],
      impactLabel: "+$110–160B/yr · closes ~70%+ of shortfall",
      sources: "CBO; CRFB (July 2026); SSA Actuaries",
      mechanism: "Raise or apply a secondary payroll tax on earnings above the taxable cap (e.g., >$250k–$400k), modestly slow initial benefit growth for top-quintile earners via progressive indexing, and boost minimum benefits for lifelong low-wage workers.",
      evidence: "CRFB (July 2026) warns Social Security and Medicare trust funds are within ~7 years of insolvency, which would trigger automatic across-the-board cuts. Combining modest revenue and top-end benefit slowing stabilizes the largest federal program ($1.7T/yr).",
      tradeoffs: "Raises marginal tax rates on high earners and weakens the traditional link between payroll taxes paid and benefits received; politically sensitive across both parties."
    },
    {
      id: "fis-vat-prebate",
      code: "F-06",
      title: "Broad 5% Value-Added Tax (VAT) With Automatic Household Prebate",
      cluster: "fiscal",
      tier: 3,
      annualFiscalB: 210,
      gdpBoostPct: 0.0,
      wellbeing: ["stability"],
      impactLabel: "+$180–260B/yr net (after progressive prebate)",
      sources: "OECD; Tax Policy Center; CRFB; CBO",
      mechanism: "Adopt a modest 5% broad-based VAT (far below Europe's 19–22%), paired with an automatic monthly cash 'prebate' covering taxes on basic essentials for lower-income households so the net tax burden remains progressive.",
      evidence: "The U.S. is the only major OECD economy without a VAT; consumption taxes are much harder to evade than income taxes and create less distortion to investment and savings than steep corporate or top income rates.",
      tradeoffs: "Creates a one-time ~3–4% jump in consumer prices; fiscal conservatives worry a VAT could become a 'money machine' enabling future spending hikes unless paired with statutory fiscal caps."
    },
    {
      id: "fis-debt-brake",
      code: "F-07",
      title: "Automatic Fiscal Stabilizer & Swiss-Style Debt Brake",
      cluster: "fiscal",
      tier: 3,
      annualFiscalB: 65,
      gdpBoostPct: 0.15,
      wellbeing: ["stability", "security"],
      impactLabel: "Locks ≤3–4% boom deficit · cuts interest costs",
      sources: "CRFB; Swiss Federal Finance Administration; CBO",
      mechanism: "Enact a statutory rule requiring balanced or ≤3% structural deficits during periods of low unemployment—with automatic 50/50 spending-and-revenue triggers if Congress misses targets—while explicitly allowing counter-cyclical borrowing in recessions.",
      evidence: "With FY 2026 net interest surpassing $1 trillion (3.3% of GDP, Tax Foundation/CBO), credible long-term fiscal rules reduce Treasury risk premia and compound debt-service savings—proven by Switzerland's 2003 debt brake.",
      tradeoffs: "Can be undermined if politicians create off-budget 'emergency' loopholes, or cause harmful pro-cyclical tightening if recession escape clauses are poorly calibrated."
    }
  ],

  // 76 Causal / Synergy Filaments across all 7 clusters
  edges: [
    // Defense internal
    ["def-fixed-price", "def-right-to-repair", "Shared modular standards cut both build & repair overruns"],
    ["def-fixed-price", "def-attritable-modular", "Mature Lego-like subsystems enable fixed-price mass production"],
    ["def-fixed-price", "def-multiyear-capital", "Stable capital budgets let contractors accept fixed-price risk"],
    ["def-audit-inventory", "def-right-to-repair", "Parts accountability exposes monopoly sustainment markups"],
    ["def-audit-inventory", "def-brac-overhead", "Clean books uncover redundant facilities & back-office bloat"],
    ["def-attritable-modular", "def-nuclear-missile-cap", "Asymmetric deterrence lowers pressure for $1.2T shields"],
    ["def-nuclear-missile-cap", "def-allied-restraint", "Focused deterrence aligns with realistic global posture"],
    ["def-brac-overhead", "def-allied-restraint", "Right-sizing posture frees both domestic & overseas bases"],

    // Health internal
    ["hlt-site-neutral", "hlt-antitrust-caps", "Eliminating hospital fee bonuses removes the incentive to buy up doctors"],
    ["hlt-billing-transparency", "hlt-all-payer", "Uniform electronic claims are the backbone of all-payer rate setting"],
    ["hlt-site-neutral", "hlt-all-payer", "Standardized rates across sites simplify multi-payer price schedules"],
    ["hlt-drug-pbm", "hlt-capitated-prevention", "Bulk-negotiated metabolic/chronic drugs make preventative care affordable"],
    ["hlt-lead-air", "hlt-capitated-prevention", "Cleaner air & lead-free water lower lifetime cardiovascular/asthma load"],
    ["hlt-nutrition-sugar", "hlt-capitated-prevention", "Less ultra-processed sugar cuts Type 2 diabetes inflow into clinics"],
    ["hlt-primary-workforce", "hlt-capitated-prevention", "More primary clinicians make proactive wellness visits possible"],
    ["hlt-primary-workforce", "hlt-single-payer-hybrid", "Expanding clinician supply mitigates wait-time congestion under universal care"],
    ["hlt-decouple-employer", "hlt-all-payer", "Portable credits pair seamlessly with regulated multi-payer rates"],
    ["hlt-decouple-employer", "hlt-single-payer-hybrid", "Ending employer tie-in is the prerequisite to universal public coverage"],
    ["hlt-antitrust-caps", "hlt-all-payer", "Curbing hospital monopolies transitions smoothly into all-payer caps"],

    // Housing & Mobility internal
    ["hsg-parking-minimums", "hsg-single-stair", "Both slash infill construction costs on compact urban lots"],
    ["hsg-single-stair", "hsg-upzone-transit", "Single-stair codes make 4–6 story transit-zone apartments viable for families"],
    ["hsg-parking-minimums", "hsg-active-streets", "Less mandatory parking frees urban space for bikeways, trees & sidewalks"],
    ["hsg-upzone-transit", "hsg-transit-permitting", "Faster transit & permitting turn upzoned corridors into real supply"],
    ["hsg-upzone-transit", "hsg-lvt", "Land value taxation forces upzoned land into actual housing instead of speculation"],
    ["hsg-transit-permitting", "hsg-rail-value-capture", "Lower per-km rail costs make station air-rights self-financing"],
    ["mob-licensing", "mob-noncompete", "Removing both state & employer lock-in supercharges career mobility"],
    ["mob-noncompete", "mob-portable-childcare", "Portable benefits let workers actually act on the freedom to switch jobs"],
    ["hsg-upzone-transit", "mob-licensing", "Housing supply in boom cities + license reciprocity unlocks interstate moves"],

    // Education & Human Capital internal
    ["edu-phonics-tutoring", "edu-early-childhood", "Early readiness compounds into 3rd-grade literacy & adult mobility"],
    ["edu-meals-sleep", "edu-phonics-tutoring", "Well-fed, rested students absorb instruction far more effectively"],
    ["edu-college-accountability", "edu-apprenticeships", "Curbing low-ROI degrees elevates paid dual-track apprenticeships"],
    ["edu-apprenticeships", "edu-skills-accounts", "Lifelong modular credentials extend apprenticeship agility to mid-career adults"],
    ["edu-early-childhood", "edu-child-allowance", "Cash stability + quality early care form Heckman's core childhood foundation"],
    ["edu-school-finance", "edu-phonics-tutoring", "Equitable weighted funding finances high-dosage tutoring where needed most"],

    // Energy & Resilience internal
    ["eng-transmission", "eng-nuclear-geothermal", "Interregional lines carry firm nuclear & geothermal power to demand hubs"],
    ["eng-transmission", "eng-dynamic-vpp", "Smart peak-shaving + interstate lines minimize total grid build cost"],
    ["eng-nfip-flood", "eng-adaptation-bank", "Stopping repeat flood subsidies frees funds for proactive resilient levees & codes"],
    ["eng-congestion-pricing", "eng-cooling-noise", "Fewer downtown cars directly slash urban exhaust, heat, and traffic noise"],
    ["eng-nuclear-geothermal", "eng-clean-standard", "Tech-neutral clean standards unlock investment in firm zero-carbon baseload"],

    // Civic & Justice internal
    ["civ-time-tax", "civ-state-tech", "In-house public software engineers make pre-filled filing & unified portals work"],
    ["civ-state-tech", "civ-sunset-evidence", "Modern agency data enables real 10-year outcome auditing"],
    ["civ-youth-digital", "civ-third-places", "Kids put phones away when safe parks, libraries & hangouts actually exist"],
    ["civ-justice-reentry", "civ-third-places", "Strong neighborhood civic fabric and re-entry support reinforce public safety"],
    ["civ-broadband-repair", "civ-time-tax", "Affordable fast broadband lets every household use frictionless digital public services"],

    // Fiscal internal
    ["fis-irs-taxgap", "fis-loopholes", "Simpler, loophole-free rules make high-end tax enforcement far easier"],
    ["fis-loopholes", "fis-deduction-caps", "Broadening the base raises revenue without hiking marginal work rates"],
    ["fis-carbon-fee", "fis-vat-prebate", "Rebate/prebate infrastructure keeps consumption & carbon pricing progressive"],
    ["fis-ss-solvency", "fis-debt-brake", "Stabilizing entitlements makes a 3–4% boom-time debt brake credible"],

    // CROSS-CLUSTER COMPLEXITY BRIDGES
    ["hlt-decouple-employer", "mob-noncompete", "Ending health-insurance job lock + non-competes unleashes labor mobility"],
    ["hlt-decouple-employer", "mob-portable-childcare", "Fully portable health + retirement accounts decouple security from 1 employer"],
    ["hsg-active-streets", "hlt-capitated-prevention", "Walkable, bikeable neighborhoods act as built-in preventative medicine"],
    ["hsg-active-streets", "hlt-lead-air", "Fewer urban car miles cut PM2.5 air pollution & traffic trauma"],
    ["eng-congestion-pricing", "hsg-rail-value-capture", "Congestion tolls finance the high-frequency transit that makes dense hubs thrive"],
    ["eng-congestion-pricing", "hlt-capitated-prevention", "NBER (2026) showed NYC congestion pricing sped up EMS ambulances by 63–70 seconds"],
    ["eng-cooling-noise", "hlt-lead-air", "Urban canopies + quiet streets + clean air form holistic environmental prevention"],
    ["eng-transmission", "hsg-transit-permitting", "Shared permitting shot-clocks unblock both clean power lines and dense transit"],
    ["eng-nfip-flood", "hsg-upzone-transit", "End subsidies for flood-zone sprawl while legalizing safe, dense urban housing"],
    ["fis-carbon-fee", "eng-clean-standard", "Pollution pricing accelerates clean electricity & border industrial standards"],
    ["fis-carbon-fee", "hlt-lead-air", "Carbon/pollution pricing slashes PM2.5 hospitalizations & asthma"],
    ["fis-deduction-caps", "hsg-upzone-transit", "Ending mortgage-interest price inflation complements new housing supply"],
    ["def-fixed-price", "hsg-transit-permitting", "Modularity & 'think slow, act fast' cure both defense AND transit overruns"],
    ["def-multiyear-capital", "civ-state-tech", "In-house technical staff + stable capital budgets cure public megaproject bloat"],
    ["def-right-to-repair", "civ-broadband-repair", "Right-to-repair breaks proprietary lock-in across both military depots and consumer gear"],
    ["edu-meals-sleep", "hlt-nutrition-sugar", "Whole-food school meals + sugar reformulation prevent obesity from childhood"],
    ["edu-meals-sleep", "civ-youth-digital", "Later school start times + phone-free schools directly restore teen sleep & mental health"],
    ["edu-early-childhood", "mob-portable-childcare", "Affordable quality childcare lifts both child development and parent careers"],
    ["edu-early-childhood", "civ-justice-reentry", "Heckman data shows early childhood investment prevents downstream incarceration"],
    ["edu-school-finance", "hsg-upzone-transit", "Decoupling schools from local property taxes removes a key barrier to upzoning"],
    ["edu-apprenticeships", "mob-licensing", "Portable apprenticeships + interstate license recognition build a fluid skilled workforce"],
    ["civ-immigration", "hlt-primary-workforce", "Streamlined medical/STEM visas rapidly ease primary-care & engineering shortages"],
    ["civ-immigration", "hsg-upzone-transit", "Pro-housing supply reforms let cities absorb global talent without rent spikes"],
    ["civ-immigration", "fis-ss-solvency", "Younger legal workers directly strengthen Social Security & Medicare payroll bases"],
    ["civ-time-tax", "fis-irs-taxgap", "Pre-filled filing for simple earners frees IRS bandwidth for complex high-end audits"],
    ["civ-time-tax", "edu-child-allowance", "Unified digital eligibility delivers child allowances with near-zero administrative friction"],
    ["hsg-upzone-transit", "civ-third-places", "Dense neighborhoods thrive when paired with vibrant parks, libraries & plazas"],
    ["hsg-upzone-transit", "fis-debt-brake", "Higher productivity & GDP growth shrink the deficit-to-GDP denominator"]
  ],

  // ==========================================================================
  // PRESET SCENARIOS
  // ==========================================================================
  presets: {
    tier1: {
      name: "Tier 1 Only · Common Sense",
      description: "Activates all 23 Tier 1 ('why aren't we doing this?') reforms across all 7 clusters: acquisition discipline, site-neutral health, phonics/meals, transmission/NFIP, ending the 'time tax,' clearing legal immigration backlogs, and tax-gap closing. Gets you most of the way from 6.2% → ~4.5% of GDP while lifting every well-being pillar.",
      ids: [
        "def-fixed-price", "def-audit-inventory", "def-right-to-repair",
        "hlt-site-neutral", "hlt-billing-transparency", "hlt-drug-pbm", "hlt-lead-air",
        "hsg-parking-minimums", "hsg-single-stair", "mob-licensing", "mob-noncompete",
        "edu-phonics-tutoring", "edu-meals-sleep", "edu-college-accountability",
        "eng-transmission", "eng-nfip-flood", "eng-cooling-noise",
        "civ-time-tax", "civ-immigration", "civ-youth-digital",
        "fis-irs-taxgap", "fis-loopholes"
      ]
    },
    balanced4: {
      name: "Path to ≤4.0% · Balanced Well-Being",
      description: "Combines Tier 1 common sense with targeted Tier 2 structural upgrades across all 7 domains—bringing the FY 2026 deficit cleanly below 4.0% of GDP while simultaneously advancing healthspan, upward mobility, clean energy, and civic trust without a national VAT or single-payer disruption.",
      ids: [
        "def-fixed-price", "def-audit-inventory", "def-right-to-repair",
        "def-brac-overhead", "def-attritable-modular", "def-nuclear-missile-cap",
        "hlt-site-neutral", "hlt-billing-transparency", "hlt-drug-pbm", "hlt-lead-air",
        "hlt-primary-workforce", "hlt-nutrition-sugar", "hlt-capitated-prevention", "hlt-antitrust-caps",
        "hsg-parking-minimums", "hsg-single-stair", "mob-licensing", "mob-noncompete",
        "hsg-upzone-transit", "hsg-active-streets", "hsg-transit-permitting",
        "edu-phonics-tutoring", "edu-meals-sleep", "edu-college-accountability", "edu-apprenticeships", "edu-early-childhood",
        "eng-transmission", "eng-nfip-flood", "eng-cooling-noise", "eng-congestion-pricing", "eng-nuclear-geothermal",
        "civ-time-tax", "civ-immigration", "civ-youth-digital", "civ-justice-reentry", "civ-state-tech",
        "fis-irs-taxgap", "fis-loopholes", "fis-deduction-caps", "fis-ss-solvency", "fis-debt-brake"
      ]
    },
    overhaul: {
      name: "Full Well-Being & Mobility Overhaul",
      description: "Maximizes all 5 well-being pillars—adding decoupled portable healthcare + all-payer rates, universal child allowance, LVT + Tokyo-style rail, civic third places, strategic defense restraint, carbon fee, and a 5% VAT with prebate—driving deficits well under 3.0% of GDP alongside major political trade-offs.",
      ids: [
        "def-fixed-price", "def-audit-inventory", "def-right-to-repair",
        "def-brac-overhead", "def-attritable-modular", "def-nuclear-missile-cap",
        "def-allied-restraint", "def-multiyear-capital",
        "hlt-site-neutral", "hlt-billing-transparency", "hlt-drug-pbm", "hlt-lead-air",
        "hlt-primary-workforce", "hlt-nutrition-sugar", "hlt-capitated-prevention",
        "hlt-decouple-employer", "hlt-all-payer",
        "hsg-parking-minimums", "hsg-single-stair", "mob-licensing", "mob-noncompete",
        "hsg-upzone-transit", "hsg-active-streets", "hsg-transit-permitting",
        "mob-portable-childcare", "hsg-lvt", "hsg-rail-value-capture",
        "edu-phonics-tutoring", "edu-meals-sleep", "edu-college-accountability",
        "edu-apprenticeships", "edu-early-childhood", "edu-school-finance", "edu-child-allowance", "edu-skills-accounts",
        "eng-transmission", "eng-nfip-flood", "eng-cooling-noise",
        "eng-congestion-pricing", "eng-nuclear-geothermal", "eng-dynamic-vpp", "eng-clean-standard", "eng-adaptation-bank",
        "civ-time-tax", "civ-immigration", "civ-youth-digital",
        "civ-justice-reentry", "civ-state-tech", "civ-broadband-repair", "civ-third-places", "civ-sunset-evidence",
        "fis-irs-taxgap", "fis-loopholes", "fis-deduction-caps", "fis-carbon-fee",
        "fis-ss-solvency", "fis-vat-prebate", "fis-debt-brake"
      ]
    }
  },

  // ==========================================================================
  // ANATOMY OF OVERRUNS
  // ==========================================================================
  overruns: {
    ironLawStats: [
      { value: "47.9%", label: "Finish on budget", sub: "Across 16,000+ large projects (Flyvbjerg Oxford DB)" },
      { value: "8.5%",  label: "On budget AND on time", sub: "Fewer than 1 in 11 large projects hit both" },
      { value: "0.5%",  label: "On budget, on time & full benefits", sub: "The 'Iron Law': over budget, over time, under benefits" },
      { value: "~12 yrs", label: "Avg DoD weapon delivery", sub: "GAO-25-107569: 106 MDAPs totaling ~$2.4T" }
    ],
    whyOverruns: [
      {
        title: "Optimism Bias & Strategic Lowballing",
        source: "Bent Flyvbjerg (Oxford / How Big Things Get Done)",
        body: "Project sponsors systematically understate costs and exaggerate benefits to survive budget selection ('survival of the unfittest'). Once billions are sunk, political leaders almost never cancel."
      },
      {
        title: "Concurrency (Building Before Testing Finishes)",
        source: "GAO-25-107569 & GAO-26-108457",
        body: "DoD routinely starts manufacturing ships or jets before R&D matures. When test flights reveal flaws—as happened on the F-35—hundreds of already-built units require expensive retrofits."
      },
      {
        title: "Requirements Creep ('Christmas-Treeing')",
        source: "GAO; CSIS",
        body: "Stakeholders keep bolting new capabilities onto an existing hull or airframe mid-build (e.g., Littoral Combat Ship, Zumwalt destroyer), multiplying software/weight integration complexity exponentially."
      },
      {
        title: "Cost-Plus Contracts & Concentrated Primes",
        source: "GAO-26-109135; POGO",
        body: "Post-Cold War consolidation shrank 51 major defense firms down to 5 primes. Under cost-plus-fee contracts, taxpayers absorb overruns—removing financial penalties for schedule slippage."
      },
      {
        title: "Bespoke 'First-of-a-Kind' Fat-Tail Risk",
        source: "Flyvbjerg Oxford Dataset",
        body: "Custom megaprojects (nuclear reactors, custom subway caverns, novel ICBMs like Sentinel) have 'fat-tailed' distributions—when delays happen, interest, inflation, and redesign costs compound nonlinearly."
      },
      {
        title: "Political Geography & Stop-Start Budgets",
        source: "RAND; NYU Transit Costs Project",
        body: "Defense contractors deliberately spread suppliers across 40+ states to make cancellation politically impossible, while Congressional continuing resolutions disrupt supply chains. In U.S. transit, fragmented municipal agencies and multi-year NEPA litigation loops multiply per-km costs 3–6×."
      }
    ],
    successCases: [
      {
        name: "B-21 Raider Stealth Bomber",
        domain: "Defense · USAF / Northrop",
        verdict: "On schedule, disciplined cost",
        why: "Used digital engineering twins, reused mature off-the-shelf subsystems instead of inventing every component from scratch, froze requirements early, and put early production lots on fixed-price contracts (shifting inflation risk onto the contractor)."
      },
      {
        name: "Virginia-Class Submarines (Blocks I–IV)",
        domain: "Defense · U.S. Navy",
        verdict: "Multi-year learning-curve winner",
        why: "Modular hull construction, multi-year block buys locking in supplier volume, and disciplined design stability cut unit costs across boats. (Honest caveat: post-2022 Block V hit shipyard labor shortages, showing even great designs fail if the industrial workforce atrophies.)"
      },
      {
        name: "Madrid Metro Expansion (1995–2003)",
        domain: "Transit · Spain",
        verdict: "~56 km & 38 stations in 4 yrs",
        why: "Built at roughly one-fifth of New York's per-km cost (NYU Transit Costs Project) by using standardized cut-and-cover station boxes, keeping skilled tunneling crews continuously employed, and relying on strong in-house public engineers."
      },
      {
        name: "Utility-Scale Solar & Grid Batteries",
        domain: "Energy · Global",
        verdict: "~1% mean cost overrun (Flyvbjerg)",
        why: "Flyvbjerg's gold-standard 'Lego brick': millions of tiny, identical factory-tested modules assembled fast. When a single module fails, you swap it—no single-point failure can blow up the whole project."
      },
      {
        name: "Empire State Building (1930–31) & Polaris Missile (1956–60)",
        domain: "Civil & Defense History",
        verdict: "Early & under/on budget",
        why: "Classic 'Think Slow, Act Fast': intense upfront design freezing, standardized repeatable assemblies, ruthless rejection of mid-stream scope creep, and a single empowered leader with direct budget accountability."
      }
    ],
    whyNotEveryProject: [
      {
        title: "1. Frontier Physics Has No 'Lego Brick'",
        body: "When you are inventing first-of-a-kind hypersonic defense, next-generation stealth, or novel fusion reactors, there is no pre-tested off-the-shelf module to copy. Genuine scientific uncertainty guarantees higher variance."
      },
      {
        title: "2. Adversarial Moving Targets",
        body: "A subway tunnel doesn't shoot back. Over a 12-year military build cycle, rival states field new radar, drones, or electronic warfare—forcing painful mid-program sensor and software redesigns."
      },
      {
        title: "3. Zero-Tolerance Safety & Nuclear Reliability",
        body: "Software startups can 'move fast and break things.' Nuclear submarine reactors, commercial aviation, and passenger rail cannot—rigorous verification, redundancy, and testing inherently consume time and money."
      },
      {
        title: "4. Monopsony & Thin Industrial Bases",
        body: "Fixed-price discipline only works if multiple healthy vendors compete. When only two U.S. shipyards can build nuclear submarines, pushing a prime contractor into insolvency isn't a viable threat."
      },
      {
        title: "5. Democratic Accountability vs. Speed",
        body: "Top-down authoritarian builds skip property-rights hearings, environmental review, and local consent. Democracies can—and should—adopt shot-clocks and standardized designs like Spain or France, but legitimate public oversight always carries some friction."
      }
    ]
  }
};
