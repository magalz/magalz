# Profile Visual Architecture & Maintenance Guide

This repository generates the GitHub profile of **João Pedro Magalhães (`@magalz`)** in four synchronized variants:

| File | Language | Motion | Role |
| :--- | :--- | :--- | :--- |
| `README.md` | English (`en`) | Animated (`prefers-reduced-motion` aware) | Primary GitHub profile |
| `README.pt.md` | Portuguese (`pt`) | Animated (`prefers-reduced-motion` aware) | Full PT-BR mirror |
| `README.static.md` | English (`en`) | Zero motion (`-static.svg` only) | Motion-free English profile |
| `README.pt.static.md` | Portuguese (`pt`) | Zero motion (`-static.svg` only) | Motion-free PT-BR profile |

## 1. Umbrella + Division Palette System

The outer shell uses a neutral **IgnisDev Umbrella** architectural grammar (**Obsidian `#06070A`**, **Surface `#0E1015` / `#0B0E14`**, **Border `#252E3F`**, **Ivory `#F2EFE9`**, **Ash `#B6C0D0`**, **Muted `#7C8596`**, chamfered polygons, hairline grids, and geometric prism emblem) so the profile represents the entire ecosystem rather than locking into a single division's colors.

Each featured project or IgnisDev division renders its own native art and palette inside its showcase banner and action pills:

| Surface | Palette | Visual Mark |
| :--- | :--- | :--- |
| **Umbrella Shell** (`@magalz` / Hero / Section Bars / Footer) | Obsidian `#06070A` · Ivory `#F2EFE9` · Slate `#A5ADBC` | Neutral chamfered prism (zero text inside/below emblem) |
| **Ignis Swarm** (Open Source) | Crimson `#D92638` / `#FF2A3D` | Geometric flame vector from `magalz/ignis-swarm` |
| **Borealis** (Open Source) | Cobalt `#1E5EFF` · Aurora Teal `#38BDF8` | Dual-wave northern lights mark |
| **IgnisSec** (IgnisDev — Private Service) | Crimson `#D92638` / `#EB3B4D` × Cobalt `#1E5EFF` / `#548CFF` | Dual-blade Red/Blue emblem |
| **IgnisArt** (IgnisDev — Private Service) | Ember `#E06D1F` / `#F4974E` × Jade Teal `#1F9D8B` / `#4FD1BE` | Twin-polygon + Ivory slash emblem |
| **IgnisApps** (IgnisDev — Upcoming) | Neutral Slate `#64748B` / Ivory `#F2EFE9` | Dashed modular grid placeholder |

### Four-Tier Visual Hierarchy

1. **Umbrella Hero:** `960×248` desktop / `600×336` mobile via `<picture><source media="(max-width: 600px)" ... />`.
2. **Showcase Banners:** `960×136` per open-source project and IgnisDev division.
3. **Section Header Bars:** `960×48` chamfered bars (`01 //` through `05 //`) paired with GitHub-compatible `<a id="..."></a>` anchor targets.
4. **Stack Subgroup Eyebrow Strips:** `960×28` static divider strips (`01 ·` through `04 ·`) grouping the `148×40` local toolkit tiles.

## 2. Adding IgnisApps (or a New Division) Later

1. Add the division's palette tokens in `scripts/profile-data.mjs` under `palette` and update the `ignisapps` record under `initiatives.en.items` and `initiatives.pt.items` (URL, banner subtitle/tag, description, action buttons, and `operationalCopy`).
2. Add the division's SVG emblem renderer and `ignisapps` banner/button styles in `scripts/svg-templates.mjs`.
3. Run the offline rebuild and validation pipeline:

```bash
node scripts/build.mjs
node scripts/validate.mjs
node --test tests/validate.test.mjs
```

`scripts/build.mjs` reads the previous `assets/profile/manifest.json`, removes only obsolete generated SVGs tracked there (never touching vendored icons in `assets/profile/icons/`), emits fresh 8-char SHA-256 content-hashed SVGs for GitHub `camo` cache busting, and regenerates all four README files deterministically.

## 3. Motion & Accessibility Contract

- Every generated animated SVG includes `@media (prefers-reduced-motion: reduce)` CSS disabling animations automatically.
- Every animated asset also emits a motion-free `*-static.svg` counterpart with zero `@keyframes`, `<animate>`, or `<animateTransform>`.
- Language switcher and motion toggle controls stay static; switching languages inside `README.static.md` / `README.pt.static.md` preserves static mode.
- Every `<img>` carries descriptive `alt` text, and every generated SVG declares `<title>` and `<desc>`.
- All SVGs are 100% self-contained XML using system font stacks (no `<script>`, `foreignObject`, `@import`, event handlers, or external `http(s):` URLs).

## 4. Editorial, Privacy & Independence Guardrails

- **No third-party runtime stats widgets:** Zero live external SVG counters or network dependencies at render time.
- **Privacy boundary:** Zero phone numbers or personal instant-messaging links/handles appear anywhere in the repository; `scripts/validate.mjs` enforces generic E.164/BR phone, instant-messaging, and credential leak scans across `.md`, `.mjs`, `.svg`, and `.json` files.
- **KPMG Independence:** IgnisDev divisions (IgnisSec, IgnisArt, and upcoming IgnisApps) are strictly personal, autonomous initiatives with no institutional endorsement from KPMG and exclude KPMG audit clients, service clients, and Restricted Entities under SOX, PCAOB, SEC, IESBA, and CFC NBC PA 400.
- **Operational Claims Hygiene:** `scripts/validate.mjs` verifies `initiatives.{en,pt}.operationalCopy` against forbidden absolute operational promises while keeping regulatory exclusion wording in `independenceDisclaimer` clearly separated.
