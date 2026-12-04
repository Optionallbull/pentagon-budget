# The Fiscal & Policy Complexity Atlas (Path to a ≤4% Deficit)

An interactive 3D Policy Space & Federal Budget Atlas inspired by Harvard CID's *Globe of Economic Complexity* (`productspace3D`).

## What's Inside
- **3D Interactive Policy Constellation & Confetti Budget Globe (`dist/space3d.js`)**: Morph smoothly between a 3D interconnected policy network, a 740-particle federal budget globe (`1 dot = $10B`), and a 3-tier reform matrix.
- **Live ≤4% Deficit-to-GDP Simulator**: Start from CBO's FY 2026 baseline (`6.2%` of GDP / `~$1.98T` deficit) and toggle 36 fact-checked policies across Defense & Acquisition, Healthcare & Prevention, Denser Housing & Job Mobility, and Fiscal Modernization.
- **Anatomy of Megaproject Overruns**: Fact-checked breakdown of Bent Flyvbjerg's Oxford dataset (`16,000+` projects), GAO's 2025–2026 Weapon Systems Assessments, real success case studies (B-21 Raider, Virginia-class Blocks I–IV, Madrid Metro, Modular Solar), and the honest structural limits on why not every project can replicate them.
- **36-Policy Fact-Checked Catalog**: Organized from *Tier 1 (Common Sense)* → *Tier 2 (High-Leverage Structural)* → *Tier 3 (System Redesigns)*, with explicit source citations and balanced trade-offs for every policy.

## Local Preview
Serve the static `./dist` directory with any static HTTP server:
```bash
python3 -m http.server 8080 --directory dist
```
