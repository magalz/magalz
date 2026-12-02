<!-- ignis:languages:start -->
<p align="right"><a href="README.static.md"><img src="assets/profile/links/lang-en-pt-83ac003b-static.svg" width="131" height="44" alt="Read in English" /></a> <a href="README.pt.static.md"><img src="assets/profile/links/lang-pt-pt-593466f4-static.svg" width="148" height="44" alt="Ler em português brasileiro" /></a>
<!-- ignis:languages:end -->
<!-- ignis:motion:start -->
<a href="README.pt.md"><img src="assets/profile/links/motion-static-pt-1c362daf-static.svg" width="148" height="44" alt="Abrir versão animada em português" /></a></p>
<!-- ignis:motion:end -->

<p align="center"><picture><source media="(max-width: 600px)" srcset="assets/profile/hero/hero-pt-mobile-0dafea61-static.svg" /><img src="assets/profile/hero/hero-pt-bff2ff48-static.svg" width="960" alt="João Pedro Magalhães (@magalz) — Construindo produtos e serviços centrados em pessoas, seguros e auditáveis. Segurança, Arquitetura, Engenharia Web e Agentic AI." /></picture></p>

**Tech Assurance Senior Associate (IT Audit) & Software and Solutions Architect (Innovation) na KPMG · Fundador da IgnisDev**

<!-- ignis:intro:start -->
Construo sistemas auditáveis, ferramentas de engenharia multiagente, clientes nativos e produtos web autorais — unindo segurança, arquitetura e compreensão de fatores humanos.

Com formação em Cyberdefense & Ethical Hacking (FIAP), Psicologia (UNIFOR), Psicobiologia (USP), base em Ciência da Computação e mais de quatro anos em auditoria enterprise de TI e inovação em IA na KPMG Brasil, conduzo a IgnisDev nas frentes IgnisSec, IgnisArt e, em breve, IgnisApps.
<!-- ignis:intro:end -->

<!-- ignis:navigation:start -->
<p><a href="#open-source-projects"><img src="assets/profile/links/nav-0-pt-38c37641-static.svg" width="139" height="44" alt="Open Source" /></a> <a href="#ignisdev"><img src="assets/profile/links/nav-1-pt-a00b156b-static.svg" width="114" height="44" alt="IgnisDev" /></a> <a href="#stack-ecosystem"><img src="assets/profile/links/nav-2-pt-97a2f879-static.svg" width="106" height="44" alt="Stack" /></a> <a href="#current-focus"><img src="assets/profile/links/nav-3-pt-3debadfa-static.svg" width="130" height="44" alt="Foco atual" /></a> <a href="#contact"><img src="assets/profile/links/nav-4-pt-518c4cf7-static.svg" width="106" height="44" alt="Contato" /></a></p>
<!-- ignis:navigation:end -->

<a id="open-source-projects"></a>
<p><img src="assets/profile/sections/sec-open-source-projects-pt-a7378337-static.svg" width="960" alt="01 // Projetos Open Source" /></p>

<p><a href="https://github.com/magalz/ignis-swarm"><img src="assets/profile/projects/ignis-swarm-pt-bece0745-static.svg" width="960" alt="Ignis Swarm — Workflow /plan e /swarm guiado por contratos para Google Antigravity" /></a></p>

<!-- ignis:project-desc:ignis-swarm:start -->
**Ignis Swarm** é um workflow adaptativo de /plan e /swarm para Google Antigravity, estruturado por contratos explícitos, BDD+TDD, trilhas de decisão ADR/BDR, revisão cega por diff e um broker MCP local resiliente.
<!-- ignis:project-desc:ignis-swarm:end -->

- **Recursos:** triagem em 3 arquétipos, isolamento por waves, gates determinísticos em hooks e broker MCP local com auto-reconexão.
- **Engenharia:** zero dependências externas, Node.js >= 22 ESM, CI em Linux, Windows e macOS.

**Estado:** ativo · v1.4.0 · licença MIT.

<p><a href="https://github.com/magalz/ignis-swarm"><img src="assets/profile/links/swarm-code-pt-07152536-static.svg" width="130" height="44" alt="Ver código" /></a> <a href="https://github.com/magalz/ignis-swarm/tree/main/docs"><img src="assets/profile/links/swarm-docs-pt-3b06ed04-static.svg" width="147" height="44" alt="Documentação" /></a></p>

<details>
<summary>Ver arquitetura e componentes do plugin</summary>

O plugin empacota **11 skills, 4 agentes** (`verifier`, `acceptance-auditor`, `doc-auditor` e `blind-edge-hunter`), **1 regra, 5 hooks de ciclo de vida e 1 servidor MCP local** (`ignis-swarm_broker`), com validação estrita via `agy plugin validate --strict .`.

</details>

<p><a href="https://github.com/magalz/Borealis"><img src="assets/profile/projects/borealis-pt-a9178bcd-static.svg" width="960" alt="Borealis — Cliente de game streaming baseado em Moonlight para o host LuminalShine em Android e C++20" /></a></p>

<!-- ignis:project-desc:borealis:start -->
**Borealis** é um cliente de game streaming baseado em Moonlight e moldado especificamente para o host LuminalShine, voltado inicialmente para Android (celulares, tablets, Android TV / Google TV, Fire TV e portáteis) sobre um núcleo compartilhado em C++20.
<!-- ignis:project-desc:borealis:end -->

- **Arquitetura:** biblioteca compartilhada `borealis-core` (C++20) para regras do host LuminalShine + módulos Android independentes em `apps/android/borealis/`.
- **Stack:** Kotlin, C++20, Android e protocolo Moonlight.

**Estado:** fundação inicial em construção · licença GPL-3.0.

<p><a href="https://github.com/magalz/Borealis"><img src="assets/profile/links/borealis-code-pt-4fec7277-static.svg" width="130" height="44" alt="Ver código" /></a> <a href="https://github.com/magalz/Borealis/tree/main/docs"><img src="assets/profile/links/borealis-adrs-pt-e3454976-static.svg" width="139" height="44" alt="ADRs & Docs" /></a></p>

<details>
<summary>Ver estrutura do repositório e marco ADR 0054</summary>

`apps/android/` (cliente Android independente desde a ADR 0054), `core/` (`borealis-core` em C++20), `design/` (tokens, ícones e tipografia) e `docs/` (ADRs, casos de uso e contrato do host).

</details>

<a id="ignisdev"></a>
<p><img src="assets/profile/sections/sec-ignisdev-pt-5d617ec0-static.svg" width="960" alt="02 // Iniciativas Independentes · IgnisDev" /></p>

A **IgnisDev** reúne minhas frentes independentes de serviços e estúdio técnico (operações privadas, não repositórios públicos no GitHub), compartilhando o mesmo rigor de documentação, posse limpa e arquitetura verificável:

<p><a href="https://ignisdev.magalz.space/secops/"><img src="assets/profile/projects/ignissec-pt-ce7ba7ed-static.svg" width="960" alt="IgnisSec — Validação ofensiva controlada, arquitetura defensiva Blue, segurança de IA/MCPs e controles" /></a></p>

**IgnisSec** é minha prática independente de segurança nos dois lados da fronteira: validação ofensiva controlada (Tiers 1–3 em Web/API, Multi-Cloud/AD e Mobile, com dupla entrega executiva + técnica e testes intensos em snapshots controlados desenhados para evitar danos permanentes) e arquitetura defensiva Blue (hardening, segurança de MCPs/IA contra "rogue actions", DevSecOps e controles).

<p><a href="https://ignisdev.magalz.space/secops/"><img src="assets/profile/links/visit-ignissec-pt-d754a9ca-static.svg" width="181" height="44" alt="Acessar IgnisSec" /></a> <a href="mailto:ignisdev@magalz.space"><img src="assets/profile/links/email-ignissec-pt-cfd36e62-static.svg" width="156" height="44" alt="Enviar e-mail" /></a></p>

<p><a href="https://ignisart.magalz.space/"><img src="assets/profile/projects/ignisart-pt-4ce703a2-static.svg" width="960" alt="IgnisArt — Websites autorais, e-commerce headless, design systems e auditoria técnica anti-bloat" /></a></p>

**IgnisArt** é a divisão voltada a websites autorais, e-commerce headless, design systems, design de marca e auditoria técnica anti-bloat — construídos em código autoral limpo, sem cara de IA, com posse completa do repositório, acessibilidade WCAG e processo formal em 3 Gates.

<p><a href="https://ignisart.magalz.space/"><img src="assets/profile/links/visit-ignisart-pt-4acf992e-static.svg" width="181" height="44" alt="Acessar IgnisArt" /></a> <a href="mailto:ignisdev@magalz.space"><img src="assets/profile/links/email-ignisart-pt-1bf91853-static.svg" width="156" height="44" alt="Enviar e-mail" /></a></p>

<p><img src="assets/profile/projects/ignisapps-pt-0df43625-static.svg" width="960" alt="IgnisApps — Próxima frente de engenharia de aplicações da IgnisDev em planejamento" /></p>

**IgnisApps** é a próxima divisão da IgnisDev em estruturação, dedicada ao desenvolvimento sob medida de aplicações e produtos digitais sobre a mesma base arquitetural limpa e auditável.

**Estado:** em planejamento · sem página pública ainda.

> **Conformidade & Independência:** Todas as frentes da IgnisDev (IgnisSec, IgnisArt e futura IgnisApps) são conduzidas em caráter estritamente pessoal, autônomo e sem vínculo ou endosso institucional da KPMG. Sujeito às normas regulatórias de independência de auditoria (SOX, PCAOB, SEC, IESBA e NBC PA 400): não são prestados serviços a entidades auditadas, contratantes ou Restricted Entities da rede KPMG.

<a id="stack-ecosystem"></a>
<p><img src="assets/profile/sections/sec-stack-ecosystem-pt-651704c7-static.svg" width="960" alt="03 // Stack & Ecossistema" /></p>

<p><img src="assets/profile/sections/sub-languages-pt-92fe6091-static.svg" width="960" alt="01 · Linguagens & Sistemas" /></p>
<p><img src="assets/profile/toolkit/go-189adb40-static.svg" width="148" height="40" alt="Go" /> <img src="assets/profile/toolkit/typescript-032cb01b-static.svg" width="148" height="40" alt="TypeScript" /> <img src="assets/profile/toolkit/javascript-dcd17fbf-static.svg" width="148" height="40" alt="JavaScript" /> <img src="assets/profile/toolkit/nodejs-5922b66d-static.svg" width="148" height="40" alt="Node.js" /> <img src="assets/profile/toolkit/python-0971c340-static.svg" width="148" height="40" alt="Python" /> <img src="assets/profile/toolkit/kotlin-7de181c2-static.svg" width="148" height="40" alt="Kotlin" /> <img src="assets/profile/toolkit/cplusplus-bae9ab69-static.svg" width="148" height="40" alt="C++" /> <img src="assets/profile/toolkit/rust-255af9f0-static.svg" width="148" height="40" alt="Rust" /></p>

*Sistemas, backends, CLIs zero-dependência, clientes nativos e interfaces web enxutas.*

<p><img src="assets/profile/sections/sub-agentic-pt-25fc78e3-static.svg" width="960" alt="02 · Agentic AI & Tooling" /></p>
<p><img src="assets/profile/toolkit/claude-2e94dac8-static.svg" width="148" height="40" alt="Claude" /> <img src="assets/profile/toolkit/gemini-2b559a6c-static.svg" width="148" height="40" alt="Gemini" /> <img src="assets/profile/toolkit/openai-25c71149-static.svg" width="148" height="40" alt="OpenAI" /> <img src="assets/profile/toolkit/git-ed287c7a-static.svg" width="148" height="40" alt="Git" /> <img src="assets/profile/toolkit/github-dbd66579-static.svg" width="148" height="40" alt="GitHub" /> <img src="assets/profile/toolkit/vscode-29fdfde0-static.svg" width="148" height="40" alt="VS Code" /></p>

**MCP Security · AI Harnesses · Workflows Multiagente · BDD/TDD · Revisão Cega**

<p><img src="assets/profile/sections/sub-security-pt-0fa4102b-static.svg" width="960" alt="03 · Segurança & DevSecOps" /></p>
<p><img src="assets/profile/toolkit/linux-18ce5395-static.svg" width="148" height="40" alt="Linux" /> <img src="assets/profile/toolkit/wireshark-7285008a-static.svg" width="148" height="40" alt="Wireshark" /> <img src="assets/profile/toolkit/docker-e49c7918-static.svg" width="148" height="40" alt="Docker" /> <img src="assets/profile/toolkit/podman-c6465e82-static.svg" width="148" height="40" alt="Podman" /> <img src="assets/profile/toolkit/githubactions-3e0273f8-static.svg" width="148" height="40" alt="GH Actions" /></p>

**AppSec · Cloud/IAM · Active Directory · CVSS 4.0 · SARIF · ITGC & SoD**

<p><img src="assets/profile/sections/sub-cloud-pt-7efce85f-static.svg" width="960" alt="04 · Cloud & Infraestrutura" /></p>
<p><img src="assets/profile/toolkit/aws-cc1e10bc-static.svg" width="148" height="40" alt="AWS" /> <img src="assets/profile/toolkit/gcp-aa2caa4e-static.svg" width="148" height="40" alt="Google Cloud" /> <img src="assets/profile/toolkit/azure-993ab3b7-static.svg" width="148" height="40" alt="Azure" /> <img src="assets/profile/toolkit/kubernetes-731150e7-static.svg" width="148" height="40" alt="Kubernetes" /> <img src="assets/profile/toolkit/terraform-6ff24c5a-static.svg" width="148" height="40" alt="Terraform" /> <img src="assets/profile/toolkit/mongodb-fee41a62-static.svg" width="148" height="40" alt="MongoDB" /></p>

<details open>
<summary>Formação acadêmica, certificações & créditos dos ícones</summary>

- **Bacharelado em Cyberdefense & Ethical Hacking** — FIAP
- **Estudos em Ciência da Computação** — base em arquitetura de sistemas e engenharia
- **Bacharelado em Psicologia** — UNIFOR (fatores humanos, cognição, UX e entrevista técnica)
- **Aperfeiçoamento em Psicobiologia** — USP
- **Certificações:** Pentesting, Information Security Officer & Foundations of Cybersecurity
- **Idiomas:** Português (nativo) · Inglês Avançado C1 (EF SET)

[Créditos dos ícones e licenças (docs/ICONS.md)](docs/ICONS.md) · [Arquitetura visual e política de movimento (docs/PROFILE_DESIGN.md)](docs/PROFILE_DESIGN.md)

</details>

<a id="current-focus"></a>
<p><img src="assets/profile/sections/sec-current-focus-pt-e5c9a86a-static.svg" width="960" alt="04 // Foco atual" /></p>

<details open>
<summary>O que estou construindo e refinando agora</summary>

```text
magalz@ignis:~ / focus
├── ignis-swarm  → workflows multiagente por contrato & hardening do broker MCP
├── Borealis     → núcleo C++20 borealis-core & fundação Android/TV
└── IgnisDev
    ├── IgnisSec  → diagnósticos Red/Blue, contenção de IA/MCPs & DevSecOps
    ├── IgnisArt  → engenharia web autoral, design systems & auditoria anti-bloat
    └── IgnisApps → próxima frente de desenvolvimento de aplicações (em planejamento)
```

</details>

Acompanhe código e contribuições nos [repositórios públicos](https://github.com/magalz?tab=repositories).

<a id="contact"></a>
<p><img src="assets/profile/sections/sec-contact-pt-68e4f540-static.svg" width="960" alt="05 // Contato" /></p>

Para conversar sobre open source, arquitetura de segurança, engenharia web/sistemas ou frentes da IgnisDev:

<p><a href="https://www.linkedin.com/in/magalz"><img src="assets/profile/links/contact-linkedin-pt-216e74e6-static.svg" width="114" height="44" alt="LinkedIn" /></a> <a href="mailto:ignisdev@magalz.space"><img src="assets/profile/links/contact-email-pt-cfd36e62-static.svg" width="156" height="44" alt="Enviar e-mail" /></a> <a href="https://ignisdev.magalz.space/secops/"><img src="assets/profile/links/contact-ignissec-pt-83df6c6e-static.svg" width="114" height="44" alt="IgnisSec" /></a> <a href="https://ignisart.magalz.space/"><img src="assets/profile/links/contact-ignisart-pt-95f70d9c-static.svg" width="114" height="44" alt="IgnisArt" /></a></p>

`ignisdev@magalz.space` · `@magalz` · `ignisdev.magalz.space/secops` · `ignisart.magalz.space`

<p align="center"><img src="assets/profile/footer/footer-pt-103f2a4b-static.svg" width="960" alt="João Pedro Magalhães (@magalz) · IgnisDev — Produtos e serviços centrados em pessoas, seguros e auditáveis" /></p>
<p align="center"><a href="assets/profile/hero/hero-pt-bff2ff48-static.svg">Cabeçalho sem animação</a> · <a href="assets/profile/footer/footer-pt-103f2a4b-static.svg">Rodapé sem animação</a></p>
