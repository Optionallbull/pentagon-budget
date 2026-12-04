// ============================================================================
// Fiscal & Policy Complexity Atlas — Verified Data & Fact-Checked Policy Graph
// Sources: CBO (Nov 2026 Monthly Budget Review & Feb 2026 Outlook), GAO-25-107569,
// GAO-26-108457, GAO-26-109135, GAO-27-108713, SIPRI (Apr 2026), CMS (Jun 2026),
// CRFB (2026), Bent Flyvbjerg Oxford Database (16,000+ projects), Pew Charitable
// Trusts (2024–2025), Brookings / Hamilton Project, KFF, Health Affairs, CSIS,
// Quincy Institute, AEI, Heritage Foundation, NYU Transit Costs Project, OECD.
// ============================================================================

window.ATLAS_DATA = {
  baseline: {
    year: "FY 2026",
    gdpT: 32.0,          // ~$32.0T nominal US GDP (CBO FY 2026)
    outlaysT: 7.40,      // $7.4T federal outlays (CBO Nov 2026)
    revenuesT: 5.42,     // $5.4T federal revenues (CBO Nov 2026)
    deficitT: 1.98,      // ~$1.98T / 6.2% of GDP (CBO Nov 2026 Monthly Budget Review)
    deficitPctGdp: 6.2,
    targetPctGdp: 4.0,
    debtPctGdp: 100.0,   // Federal debt held by public hit 100% of GDP in FY 2026 (CBO)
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

  clusters: {
    defense: {
      id: "defense",
      name: "Defense & Acquisition",
      short: "Defense",
      color: "#f59e0b",
      center: [-1.75, 0.55, 0.35],
      summary: "Fixing acquisition overruns, curbing cost-plus lock-in, and aligning global posture with fiscal reality."
    },
    health: {
      id: "health",
      name: "Healthcare & Prevention",
      short: "Health & Prevention",
      color: "#14b8a6",
      center: [0.15, 0.85, -0.75],
      summary: "Lowering commercial/hospital price distortion, slashing billing waste, and investing upstream in preventative well-being."
    },
    housing: {
      id: "housing",
      name: "Housing Density & Job Mobility",
      short: "Housing & Mobility",
      color: "#38bdf8",
      center: [1.75, -0.15, 0.45],
      summary: "Legalizing denser homes near jobs and transit, removing career bottlenecks, and growing the GDP denominator."
    },
    fiscal: {
      id: "fiscal",
      name: "Tax Base & Fiscal Rules",
      short: "Fiscal & Tax Base",
      color: "#f97316",
      center: [-0.25, -1.25, 0.55],
      summary: "Closing the tax gap, trimming distorting loopholes, stabilizing entitlements, and enforcing boom-time debt brakes."
    }
  },

  tiers: {
    1: {
      id: 1,
      name: "Tier 1 · Common Sense",
      subtitle: "“Why aren't we doing this already?” High-evidence, lower-friction reforms.",
      short: "T1 Common Sense"
    },
    2: {
      id: 2,
      name: "Tier 2 · Structural Upgrades",
      subtitle: "High-leverage reforms that confront entrenched lobbies and broken incentives.",
      short: "T2 Structural"
    },
    3: {
      id: 3,
      name: "Tier 3 · System Redesigns",
      subtitle: "“Just better stuff.” Deep institutional overhauls with big upside and real trade-offs.",
      short: "T3 Redesign"
    }
  },

  // ==========================================================================
  // 36 FACT-CHECKED POLICIES
  // annualFiscalB: Estimated steady-state annual federal deficit reduction ($B/yr)
  //                (conservative mid-point of CBO/CRFB/GAO/think-tank estimates;
  //                negative = upfront investment that pays back via health/GDP).
  // gdpBoostPct:   Estimated 10-year cumulative real GDP level boost (%) from
  //                productivity/labor-mobility/health gains (conservative range).
  //                In the simulator, +1% GDP raises federal revenues by ~$60B/yr
  //                and enlarges the GDP denominator.
  // ==========================================================================
  policies: [
    // ---------------- CLUSTER 1: DEFENSE & ACQUISITION (8) ----------------
    {
      id: "def-fixed-price",
      code: "D-01",
      title: "Ban Production Concurrency & Enforce Fixed-Price Lots",
      cluster: "defense",
      tier: 1,
      annualFiscalB: 20,
      gdpBoostPct: 0.0,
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
      impactLabel: "$8–15B/yr saved",
      sources: "RAND; GAO; CSIS",
      mechanism: "Replace erratic annual continuing resolutions with stable 3-to-5-year capital revolving accounts for vetted modular programs so shipyards and sub-tier suppliers can lock in bulk materials and steady workforces.",
      evidence: "Virginia-class submarines (Blocks I–IV) achieved major unit-cost reductions specifically through multi-year block procurement; stop-start Congressional funding forces suppliers to charge delay premiums.",
      tradeoffs: "Reduces Congress's year-by-year appropriations leverage and makes it harder to abruptly reallocate funds if geopolitical priorities change mid-cycle."
    },

    // ---------------- CLUSTER 2: HEALTHCARE & PREVENTION (11) ----------------
    {
      id: "hlt-site-neutral",
      code: "H-01",
      title: "Universal Site-Neutral Payments (Medicare + Commercial)",
      cluster: "health",
      tier: 1,
      annualFiscalB: 22,
      gdpBoostPct: 0.08,
      impactLabel: "$15–25B/yr federal ($40B+ total)",
      sources: "CBO (2026); CRFB (May 2026); KFF; PMC (Oct 2026)",
      mechanism: "Pay the exact same fee for routine outpatient visits, imaging, and drug infusions whether performed at an independent doctor's office or a hospital-owned clinic.",
      evidence: "CBO (Dec 2026) found hospitals charge commercial insurers 240% of Medicare rates for outpatient services. Following CMS's 2025–2026 off-campus rules, an Oct 2026 PMC study found Medicare outpatient site-neutrality saves ~$6.5B/yr alone, while CRFB projects hundreds of billions over a decade if extended to commercial markets—also reducing hospitals' incentive to buy up independent doctors.",
      tradeoffs: "Hospital associations (reported by KFF Health News) oppose cuts, arguing higher outpatient facility fees cross-subsidize 24/7 emergency rooms and uncompensated care. Requires a targeted stabilization fund for genuinely vulnerable rural/safety-net hospitals."
    },
    {
      id: "hlt-billing-transparency",
      code: "H-02",
      title: "Uniform Electronic Billing & Enforced Price Transparency",
      cluster: "health",
      tier: 1,
      annualFiscalB: 12,
      gdpBoostPct: 0.12,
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
      impactLabel: "$20–35B/yr federal",
      sources: "CBO; KFF; FTC PBM Reports",
      mechanism: "Expand Medicare's Inflation Reduction Act negotiation authority to cover more high-spend brand drugs earlier, apply negotiated prices to commercial plans, and ban Pharmacy Benefit Managers from pocketing hidden rebate spreads.",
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
      impactLabel: "+$10–15B/yr revenue + lower chronic disease",
      sources: "CDC; OECD; UK Soft Drinks Levy Evaluations",
      mechanism: "Enact a tiered manufacturer levy on high-sugar drinks (incentivizing formula reformulation like the UK levy), clear front-of-pack nutrition labels, scratch-cooked school lunches, and shift agricultural subsidies toward fruits, vegetables, and legumes.",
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
      impactLabel: "Lower total NHE (up to -$0.7T/yr); net fiscal depends on tax swap",
      sources: "CBO (2020/2022 Single-Payer Reports); PNHP; CRFB; Manhattan Institute",
      mechanism: "Consolidate core coverage into a universal federal payer (Medicare-based fee schedule) eliminating deductibles/medical bankruptcy, financed by replacing private premiums with dedicated payroll/income taxes (modeled here as net fiscal gain after matching replacement tax).",
      evidence: "CBO's analysis of five single-payer designs found total national health spending (public + private) could fall—by up to $0.7T/yr by 2030 in lower-rate designs—by cutting insurer overhead to ~1.5–1.6% and lowering provider rates.",
      tradeoffs: "CBO also projects sharply higher federal outlays requiring large broad-based taxes (CRFB/Manhattan Institute emphasize major tax-design hurdles), greater demand-driven wait times/congestion where provider supply lags, and job displacement in private health insurance."
    },

    // ---------------- CLUSTER 3: HOUSING DENSITY & JOB MOBILITY (10) ----------------
    {
      id: "hsg-parking-minimums",
      code: "M-01",
      title: "Abolish Off-Street Parking Minimums Nationwide",
      cluster: "housing",
      tier: 1,
      annualFiscalB: 5,
      gdpBoostPct: 0.20,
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
      impactLabel: "+1.0–1.5% GDP (conservative) · major rent relief",
      sources: "Hsieh & Moretti (AEA); Brookings; Pew Minneapolis Study (2024)",
      mechanism: "Tie federal infrastructure grants to state reforms legalizing 4-plexes/townhomes on residential lots and 5–8 story mixed-use apartments by-right within 800m of rail and frequent bus stations.",
      evidence: "Hsieh & Moretti (American Economic Review / Macroeconomics) showed housing supply restrictions in high-productivity metros trapped millions of workers out of top job markets, depressing U.S. GDP by multiple percentage points. Pew (2024) found Minneapolis's supply reforms held rent growth near ~1% over 5 years while peer cities surged.",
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
      impactLabel: "+0.65% GDP · self-financing dense hubs",
      sources: "OECD; World Bank; Transit Costs Project",
      mechanism: "Modernize metro commuter lines into high-frequency electrified regional rail and empower transit agencies to develop and lease dense housing/retail directly over stations and yards, capturing the land-value surge created by rail.",
      evidence: "Tokyo's private railways and Hong Kong's MTR finance world-class transit largely through real-estate value capture above stations—creating car-optional, high-productivity metropolitan labor markets.",
      tradeoffs: "Requires significant upfront capital, high institutional competence, and overcoming fragmented U.S. municipal zoning across dozens of suburban jurisdictions."
    },

    // ---------------- CLUSTER 4: FISCAL & TAX BASE (7) ----------------
    {
      id: "fis-irs-taxgap",
      code: "F-01",
      title: "IRS Modernization & Closing the High-End Tax Gap",
      cluster: "fiscal",
      tier: 1,
      annualFiscalB: 55,
      gdpBoostPct: 0.0,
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
      impactLabel: "Locks ≤3–4% boom deficit · cuts interest costs",
      sources: "CRFB; Swiss Federal Finance Administration; CBO",
      mechanism: "Enact a statutory rule requiring balanced or ≤3% structural deficits during periods of low unemployment—with automatic 50/50 spending-and-revenue triggers if Congress misses targets—while explicitly allowing counter-cyclical borrowing in recessions.",
      evidence: "With FY 2026 net interest surpassing $1 trillion (3.3% of GDP, Tax Foundation/CBO), credible long-term fiscal rules reduce Treasury risk premia and compound debt-service savings—proven by Switzerland's 2003 debt brake.",
      tradeoffs: "Can be undermined if politicians create off-budget 'emergency' loopholes, or cause harmful pro-cyclical tightening if recession escape clauses are poorly calibrated."
    }
  ],

  // Causal / Synergy edges connecting complementary policies in 3D Product Space
  edges: [
    // Defense internal cluster
    ["def-fixed-price", "def-right-to-repair", "Shared modular standards cut both build & repair overruns"],
    ["def-fixed-price", "def-attritable-modular", "Mature Lego-like subsystems enable fixed-price mass production"],
    ["def-fixed-price", "def-multiyear-capital", "Stable capital budgets let contractors accept fixed-price risk"],
    ["def-audit-inventory", "def-right-to-repair", "Parts accountability exposes monopoly sustainment markups"],
    ["def-audit-inventory", "def-brac-overhead", "Clean books uncover redundant facilities & back-office bloat"],
    ["def-attritable-modular", "def-nuclear-missile-cap", "Asymmetric deterrence lowers pressure for $1.2T shields"],
    ["def-nuclear-missile-cap", "def-allied-restraint", "Focused deterrence aligns with realistic global posture"],
    ["def-brac-overhead", "def-allied-restraint", "Right-sizing posture frees both domestic & overseas bases"],

    // Healthcare & Prevention internal cluster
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

    // Housing, Transit & Job Mobility internal cluster
    ["hsg-parking-minimums", "hsg-single-stair", "Both slash infill construction costs on compact urban lots"],
    ["hsg-single-stair", "hsg-upzone-transit", "Single-stair codes make 4–6 story transit-zone apartments viable for families"],
    ["hsg-parking-minimums", "hsg-active-streets", "Less mandatory parking frees urban space for bikeways, trees & sidewalks"],
    ["hsg-upzone-transit", "hsg-transit-permitting", "Faster transit & permitting turn upzoned corridors into real supply"],
    ["hsg-upzone-transit", "hsg-lvt", "Land value taxation forces upzoned land into actual housing instead of speculation"],
    ["hsg-transit-permitting", "hsg-rail-value-capture", "Lower per-km rail costs make station air-rights self-financing"],
    ["mob-licensing", "mob-noncompete", "Removing both state & employer lock-in supercharges career mobility"],
    ["mob-noncompete", "mob-portable-childcare", "Portable benefits let workers actually act on the freedom to switch jobs"],
    ["hsg-upzone-transit", "mob-licensing", "Housing supply in boom cities + license reciprocity unlocks interstate moves"],

    // Fiscal internal cluster
    ["fis-irs-taxgap", "fis-loopholes", "Simpler, loophole-free rules make high-end tax enforcement far easier"],
    ["fis-loopholes", "fis-deduction-caps", "Broadening the base raises revenue without hiking marginal work rates"],
    ["fis-carbon-fee", "fis-vat-prebate", "Rebate/prebate infrastructure keeps consumption & carbon pricing progressive"],
    ["fis-ss-solvency", "fis-debt-brake", "Stabilizing entitlements makes a 3–4% boom-time debt brake credible"],

    // CROSS-CLUSTER SYNERGIES (The "Economic Complexity" bridges!)
    ["hlt-decouple-employer", "mob-noncompete", "Ending health-insurance job lock + non-competes unleashes labor mobility"],
    ["hlt-decouple-employer", "mob-portable-childcare", "Fully portable health + retirement accounts decouple security from 1 employer"],
    ["hsg-active-streets", "hlt-capitated-prevention", "Walkable, bikeable neighborhoods act as built-in preventative medicine"],
    ["hsg-active-streets", "hlt-lead-air", "Fewer urban car miles cut PM2.5 air pollution & traffic trauma"],
    ["fis-carbon-fee", "hlt-lead-air", "Carbon/pollution pricing slashes PM2.5 hospitalizations & asthma"],
    ["fis-deduction-caps", "hsg-upzone-transit", "Ending mortgage-interest price inflation complements new housing supply"],
    ["def-fixed-price", "hsg-transit-permitting", "Modularity & 'think slow, act fast' cure both defense AND transit overruns"],
    ["def-multiyear-capital", "hsg-transit-permitting", "Multi-year capital discipline prevents stop-start cost blowups across sectors"],
    ["hsg-upzone-transit", "fis-debt-brake", "Higher productivity & GDP growth shrink the deficit-to-GDP denominator"],
    ["hlt-all-payer", "fis-debt-brake", "Curbing Medicare/health inflation is essential to stabilize long-term debt"]
  ],

  // ==========================================================================
  // PRESET SCENARIOS (Non-prescriptive, letting users compare trade-offs)
  // ==========================================================================
  presets: {
    tier1: {
      name: "Tier 1 Only · Common Sense",
      description: "Activates every Tier 1 ('why aren't we doing this?') reform across all four clusters. Shows how far pure common sense gets you (~1.0–1.2% of GDP), and why hitting ≤4.0% also takes structural choices.",
      ids: [
        "def-fixed-price", "def-audit-inventory", "def-right-to-repair",
        "hlt-site-neutral", "hlt-billing-transparency", "hlt-drug-pbm", "hlt-lead-air",
        "hsg-parking-minimums", "hsg-single-stair", "mob-licensing", "mob-noncompete",
        "fis-irs-taxgap", "fis-loopholes"
      ]
    },
    balanced4: {
      name: "Path to ≤4.0% · Growth + Restraint",
      description: "Combines acquisition discipline, hospital/drug price reforms, preventative health, transit upzoning & job mobility, loophole closing, and Social Security solvency—bringing the FY 2026 deficit below 4.0% of GDP without a single-payer overhaul or national VAT.",
      ids: [
        "def-fixed-price", "def-audit-inventory", "def-right-to-repair",
        "def-brac-overhead", "def-attritable-modular", "def-nuclear-missile-cap",
        "hlt-site-neutral", "hlt-billing-transparency", "hlt-drug-pbm", "hlt-lead-air",
        "hlt-primary-workforce", "hlt-nutrition-sugar", "hlt-capitated-prevention", "hlt-antitrust-caps",
        "hsg-parking-minimums", "hsg-single-stair", "mob-licensing", "mob-noncompete",
        "hsg-upzone-transit", "hsg-active-streets", "hsg-transit-permitting",
        "fis-irs-taxgap", "fis-loopholes", "fis-deduction-caps", "fis-ss-solvency", "fis-debt-brake"
      ]
    },
    overhaul: {
      name: "Full Prevention & Mobility Redesign",
      description: "Full structural ambition: decoupled portable healthcare + all-payer rate setting, dense LVT + regional rail, strategic defense restraint, carbon fee, and a progressive VAT with prebate—pushing deficits near 2.5% of GDP with maximum long-run growth, alongside steep political trade-offs.",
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
        "fis-irs-taxgap", "fis-loopholes", "fis-deduction-caps", "fis-carbon-fee",
        "fis-ss-solvency", "fis-vat-prebate", "fis-debt-brake"
      ]
    }
  },

  // ==========================================================================
  // SECTION 2: ANATOMY OF OVERRUNS (FACT-CHECKED RESEARCH)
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
