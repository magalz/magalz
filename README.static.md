<!-- ignis:languages:start -->
<p align="right"><a href="README.static.md"><img src="assets/profile/links/lang-en-en-7b886021-static.svg" width="131" height="44" alt="Read in English" /></a> <a href="README.pt.static.md"><img src="assets/profile/links/lang-pt-en-f60bb26f-static.svg" width="148" height="44" alt="Ler em português brasileiro" /></a>
<!-- ignis:languages:end -->
<!-- ignis:motion:start -->
<a href="README.md"><img src="assets/profile/links/motion-static-en-23093da5-static.svg" width="165" height="44" alt="Open animated English README" /></a></p>
<!-- ignis:motion:end -->

<p align="center"><picture><source media="(max-width: 600px)" srcset="assets/profile/hero/hero-en-mobile-4766d05d-static.svg" /><img src="assets/profile/hero/hero-en-cf394b19-static.svg" width="960" alt="João Pedro Magalhães (@magalz) — Building human-centered products and services that are secure and auditable. Security, Architecture, Web Engineering, and Agentic AI." /></picture></p>

**Tech Assurance Senior Associate (IT Audit) & Software and Solutions Architect (Innovation) @ KPMG · Founder @ IgnisDev**

<!-- ignis:intro:start -->
I build auditable systems, multi-agent engineering workflows, native clients, and bespoke web craft — combining security rigor, architecture, and human-factors insight.

With a background spanning Cyberdefense & Ethical Hacking (FIAP), Psychology (UNIFOR), Psychobiology (USP), Computer Science, and 4+ years in enterprise IT audit and AI innovation at KPMG Brazil, I run IgnisDev across IgnisSec, IgnisArt, and upcoming IgnisApps.
<!-- ignis:intro:end -->

<!-- ignis:navigation:start -->
<p><a href="#open-source-projects"><img src="assets/profile/links/nav-0-en-38c37641-static.svg" width="139" height="44" alt="Open Source" /></a> <a href="#ignisdev"><img src="assets/profile/links/nav-1-en-a00b156b-static.svg" width="114" height="44" alt="IgnisDev" /></a> <a href="#stack-ecosystem"><img src="assets/profile/links/nav-2-en-97a2f879-static.svg" width="106" height="44" alt="Stack" /></a> <a href="#current-focus"><img src="assets/profile/links/nav-3-en-0a8bf071-static.svg" width="106" height="44" alt="Focus" /></a> <a href="#contact"><img src="assets/profile/links/nav-4-en-f83d837d-static.svg" width="106" height="44" alt="Contact" /></a></p>
<!-- ignis:navigation:end -->

<a id="open-source-projects"></a>
<p><img src="assets/profile/sections/sec-open-source-projects-en-85760a1c-static.svg" width="960" alt="01 // Open-Source Projects" /></p>

<p><a href="https://github.com/magalz/ignis-swarm"><img src="assets/profile/projects/ignis-swarm-en-c3c04fd6-static.svg" width="960" alt="Ignis Swarm — Contract-driven /plan and /swarm workflow plugin for Google Antigravity" /></a></p>

<!-- ignis:project-desc:ignis-swarm:start -->
**Ignis Swarm** is an adaptive, contract-driven /plan and /swarm engineering workflow for Google Antigravity, enforcing outer-loop BDD + inner-loop TDD, 1-file ADR/BDR decision trails, blind diff review, and a resilient local MCP broker.
<!-- ignis:project-desc:ignis-swarm:end -->

- **Capabilities:** 3-archetype triage, wave isolation, deterministic lifecycle hooks, and local-first MCP broker with auto-reconnect.
- **Engineering:** zero external dependencies, Node.js >= 22 ESM, tested in CI on Linux, Windows, and macOS.

**Status:** active · v1.4.0 · MIT license.

<p><a href="https://github.com/magalz/ignis-swarm"><img src="assets/profile/links/swarm-code-en-a88d9097-static.svg" width="122" height="44" alt="View code" /></a> <a href="https://github.com/magalz/ignis-swarm/tree/main/docs"><img src="assets/profile/links/swarm-docs-en-062631e9-static.svg" width="139" height="44" alt="Docs & Wiki" /></a></p>

<details>
<summary>View architecture & plugin components</summary>

Ships **11 skills, 4 agents** (`verifier`, `acceptance-auditor`, `doc-auditor`, `blind-edge-hunter`), **1 rule, 5 lifecycle hooks, and 1 local MCP server** (`ignis-swarm_broker`), validated strictly with `agy plugin validate --strict .`.

</details>

<p><a href="https://github.com/magalz/Borealis"><img src="assets/profile/projects/borealis-en-3468d832-static.svg" width="960" alt="Borealis — Moonlight-based game streaming client tailored for LuminalShine on Android and C++20 core" /></a></p>

<!-- ignis:project-desc:borealis:start -->
**Borealis** is a game-streaming client built on Moonlight and tailored specifically to the LuminalShine host, targeting Android first (phones, tablets, Android TV / Google TV, Fire TV, and handhelds) atop a shared C++20 core.
<!-- ignis:project-desc:borealis:end -->

- **Architecture:** shared `borealis-core` (C++20) library for LuminalShine host rules + independent Android modules in `apps/android/borealis/`.
- **Stack:** Kotlin, C++20, Android, and the Moonlight streaming protocol.

**Status:** early foundation work · GPL-3.0 license.

<p><a href="https://github.com/magalz/Borealis"><img src="assets/profile/links/borealis-code-en-c732530f-static.svg" width="122" height="44" alt="View code" /></a> <a href="https://github.com/magalz/Borealis/tree/main/docs"><img src="assets/profile/links/borealis-adrs-en-e3454976-static.svg" width="139" height="44" alt="ADRs & Docs" /></a></p>

<details>
<summary>View repository layout & ADR 0054 milestone</summary>

`apps/android/` (independent Android client since ADR 0054), `core/` (`borealis-core` C++20 library), `design/` (tokens, icons, fonts), and `docs/` (ADRs, use cases, and host contract).

</details>

<a id="ignisdev"></a>
<p><img src="assets/profile/sections/sec-ignisdev-en-33f5e15d-static.svg" width="960" alt="02 // Independent Initiatives · IgnisDev" /></p>

**IgnisDev** brings together my independent technical practices and studio divisions (private services, not public GitHub repositories), sharing one standard of clean ownership, documentation, and verifiable engineering:

<p><a href="https://ignisdev.magalz.space/secops/"><img src="assets/profile/projects/ignissec-en-d74e1bac-static.svg" width="960" alt="IgnisSec — Controlled Red validation, Blue defensive architecture, AI/MCP security, and controls" /></a></p>

**IgnisSec** is my independent security practice across both sides of the boundary: controlled offensive validation (Tiers 1–3 across Web/API, Multi-Cloud/AD, and Mobile, with dual executive + technical reports and intensive checks on controlled snapshots designed to avoid permanent damage) and Blue defensive architecture (hardening, MCP/AI security against "rogue actions", DevSecOps, and controls).

<p><a href="https://ignisdev.magalz.space/secops/"><img src="assets/profile/links/visit-ignissec-en-e1a94e7f-static.svg" width="164" height="44" alt="Visit IgnisSec" /></a> <a href="mailto:ignisdev@magalz.space"><img src="assets/profile/links/email-ignissec-en-1c1dd77e-static.svg" width="130" height="44" alt="Send email" /></a></p>

<p><a href="https://ignisart.magalz.space/"><img src="assets/profile/projects/ignisart-en-2e7667f2-static.svg" width="960" alt="IgnisArt — Bespoke websites, headless e-commerce, design systems, and anti-bloat technical audits" /></a></p>

**IgnisArt** is the division dedicated to bespoke websites, headless e-commerce, design systems, brand identity, and anti-bloat technical audits — built with vanilla craft code, zero AI-imprint design, full repository ownership, WCAG accessibility, and a formal Three-Gate process.

<p><a href="https://ignisart.magalz.space/"><img src="assets/profile/links/visit-ignisart-en-965f4f0e-static.svg" width="164" height="44" alt="Visit IgnisArt" /></a> <a href="mailto:ignisdev@magalz.space"><img src="assets/profile/links/email-ignisart-en-0d54d524-static.svg" width="130" height="44" alt="Send email" /></a></p>

<p><img src="assets/profile/projects/ignisapps-en-c0fd5b14-static.svg" width="960" alt="IgnisApps — Upcoming IgnisDev application engineering division in planning" /></p>

**IgnisApps** is the upcoming IgnisDev division in planning, focused on custom application development and digital products built on the same lean, auditable architectural foundation.

**Status:** in planning · no public page yet.

> **Regulatory Independence:** All IgnisDev initiatives (IgnisSec, IgnisArt, and upcoming IgnisApps) operate strictly in a personal, autonomous capacity with no institutional affiliation or endorsement from KPMG. Subject to audit independence rules (SOX, PCAOB, SEC, IESBA, CFC NBC PA 400): no services are provided to KPMG audit clients, service clients, or Restricted Entities.

<a id="stack-ecosystem"></a>
<p><img src="assets/profile/sections/sec-stack-ecosystem-en-5863f83b-static.svg" width="960" alt="03 // Stack & Ecosystem" /></p>

<p><img src="assets/profile/sections/sub-languages-en-136c8187-static.svg" width="960" alt="01 · Languages & Systems" /></p>
<p><img src="assets/profile/toolkit/go-189adb40-static.svg" width="148" height="40" alt="Go" /> <img src="assets/profile/toolkit/typescript-032cb01b-static.svg" width="148" height="40" alt="TypeScript" /> <img src="assets/profile/toolkit/javascript-dcd17fbf-static.svg" width="148" height="40" alt="JavaScript" /> <img src="assets/profile/toolkit/nodejs-5922b66d-static.svg" width="148" height="40" alt="Node.js" /> <img src="assets/profile/toolkit/python-0971c340-static.svg" width="148" height="40" alt="Python" /> <img src="assets/profile/toolkit/kotlin-7de181c2-static.svg" width="148" height="40" alt="Kotlin" /> <img src="assets/profile/toolkit/cplusplus-bae9ab69-static.svg" width="148" height="40" alt="C++" /> <img src="assets/profile/toolkit/rust-255af9f0-static.svg" width="148" height="40" alt="Rust" /></p>

*Systems engineering, backends, zero-dependency CLIs, native clients, and lean web interfaces.*

<p><img src="assets/profile/sections/sub-agentic-en-25fc78e3-static.svg" width="960" alt="02 · Agentic AI & Tooling" /></p>
<p><img src="assets/profile/toolkit/claude-2e94dac8-static.svg" width="148" height="40" alt="Claude" /> <img src="assets/profile/toolkit/gemini-2b559a6c-static.svg" width="148" height="40" alt="Gemini" /> <img src="assets/profile/toolkit/openai-25c71149-static.svg" width="148" height="40" alt="OpenAI" /> <img src="assets/profile/toolkit/git-ed287c7a-static.svg" width="148" height="40" alt="Git" /> <img src="assets/profile/toolkit/github-dbd66579-static.svg" width="148" height="40" alt="GitHub" /> <img src="assets/profile/toolkit/vscode-29fdfde0-static.svg" width="148" height="40" alt="VS Code" /></p>

**MCP Security · AI Harnesses · Multi-Agent Workflows · BDD/TDD · Blind Review**

<p><img src="assets/profile/sections/sub-security-en-c24f9b53-static.svg" width="960" alt="03 · Security & DevSecOps" /></p>
<p><img src="assets/profile/toolkit/linux-18ce5395-static.svg" width="148" height="40" alt="Linux" /> <img src="assets/profile/toolkit/wireshark-7285008a-static.svg" width="148" height="40" alt="Wireshark" /> <img src="assets/profile/toolkit/docker-e49c7918-static.svg" width="148" height="40" alt="Docker" /> <img src="assets/profile/toolkit/podman-c6465e82-static.svg" width="148" height="40" alt="Podman" /> <img src="assets/profile/toolkit/githubactions-3e0273f8-static.svg" width="148" height="40" alt="GH Actions" /></p>

**AppSec · Cloud/IAM · Active Directory · CVSS 4.0 · SARIF · ITGC & SoD**

<p><img src="assets/profile/sections/sub-cloud-en-5b8044e9-static.svg" width="960" alt="04 · Cloud & Infrastructure" /></p>
<p><img src="assets/profile/toolkit/aws-cc1e10bc-static.svg" width="148" height="40" alt="AWS" /> <img src="assets/profile/toolkit/gcp-aa2caa4e-static.svg" width="148" height="40" alt="Google Cloud" /> <img src="assets/profile/toolkit/azure-993ab3b7-static.svg" width="148" height="40" alt="Azure" /> <img src="assets/profile/toolkit/kubernetes-731150e7-static.svg" width="148" height="40" alt="Kubernetes" /> <img src="assets/profile/toolkit/terraform-6ff24c5a-static.svg" width="148" height="40" alt="Terraform" /> <img src="assets/profile/toolkit/mongodb-fee41a62-static.svg" width="148" height="40" alt="MongoDB" /></p>

<details open>
<summary>Education, certifications & icon attribution</summary>

- **B.Sc. in Cyberdefense & Ethical Hacking** — FIAP
- **Undergraduate studies in Computer Science** — systems architecture & engineering foundation
- **B.Sc. in Psychology** — UNIFOR (human factors, cognition, UX, and technical interviewing)
- **Postgraduate Specialization in Psychobiology** — USP
- **Certifications:** Pentesting, Information Security Officer & Foundations of Cybersecurity
- **Languages:** Portuguese (native) · C1 Advanced English (EF SET)

[Icon credits & licenses (docs/ICONS.md)](docs/ICONS.md) · [Visual architecture & motion policy (docs/PROFILE_DESIGN.md)](docs/PROFILE_DESIGN.md)

</details>

<a id="current-focus"></a>
<p><img src="assets/profile/sections/sec-current-focus-en-f5ef40d1-static.svg" width="960" alt="04 // Current Focus" /></p>

<details open>
<summary>What I am building and refining now</summary>

```text
magalz@ignis:~ / focus
├── ignis-swarm  → contract-driven multi-agent workflows & MCP broker hardening
├── Borealis     → C++20 borealis-core & Android/TV streaming foundation
└── IgnisDev
    ├── IgnisSec  → Red/Blue assessments, AI/MCP containment & DevSecOps
    ├── IgnisArt  → zero AI-imprint web craft, design systems & anti-bloat audits
    └── IgnisApps → upcoming application engineering division (in planning)
```

</details>

Follow code and contributions across my [public repositories](https://github.com/magalz?tab=repositories).

<a id="contact"></a>
<p><img src="assets/profile/sections/sec-contact-en-4bd0e596-static.svg" width="960" alt="05 // Contact" /></p>

To connect on open source, security architecture, web/systems engineering, or IgnisDev initiatives:

<p><a href="https://www.linkedin.com/in/magalz"><img src="assets/profile/links/contact-linkedin-en-216e74e6-static.svg" width="114" height="44" alt="LinkedIn" /></a> <a href="mailto:ignisdev@magalz.space"><img src="assets/profile/links/contact-email-en-1c1dd77e-static.svg" width="130" height="44" alt="Send email" /></a> <a href="https://ignisdev.magalz.space/secops/"><img src="assets/profile/links/contact-ignissec-en-83df6c6e-static.svg" width="114" height="44" alt="IgnisSec" /></a> <a href="https://ignisart.magalz.space/"><img src="assets/profile/links/contact-ignisart-en-95f70d9c-static.svg" width="114" height="44" alt="IgnisArt" /></a></p>

`ignisdev@magalz.space` · `@magalz` · `ignisdev.magalz.space/secops` · `ignisart.magalz.space`

<p align="center"><img src="assets/profile/footer/footer-en-9481597f-static.svg" width="960" alt="João Pedro Magalhães (@magalz) · IgnisDev — Human-centered products and services, secure and auditable" /></p>
<p align="center"><a href="assets/profile/hero/hero-en-cf394b19-static.svg">Static header</a> · <a href="assets/profile/footer/footer-en-9481597f-static.svg">Static footer</a></p>
