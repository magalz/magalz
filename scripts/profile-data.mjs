export const profileData = {
  owner: {
    name: 'João Pedro Magalhães',
    handle: '@magalz',
    githubProfile: 'https://github.com/magalz',
    githubRepos: 'https://github.com/magalz?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/magalz',
    email: 'ignisdev@magalz.space',
    ignisSecUrl: 'https://ignisdev.magalz.space/secops/',
    ignisArtUrl: 'https://ignisart.magalz.space/',
  },
  palette: {
    obsidian: '#06070A',
    surface: '#0E1015',
    surfaceAlt: '#0B0E14',
    raised: '#161922',
    border: '#252E3F',
    borderStrong: '#323A4A',
    ivory: '#F2EFE9',
    ash: '#B6C0D0',
    muted: '#7C8596',
    swarmRed: '#D92638',
    swarmRedLight: '#FF5266',
    borealisBlue: '#1E5EFF',
    borealisTeal: '#38BDF8',
    ignisSecRed: '#D92638',
    ignisSecRedBright: '#EB3B4D',
    ignisSecBlue: '#1E5EFF',
    ignisSecBlueBright: '#548CFF',
    ignisArtEmber: '#E06D1F',
    ignisArtEmberBright: '#F4974E',
    ignisArtTeal: '#1F9D8B',
    ignisArtTealBright: '#4FD1BE',
  },
  toolkitGroups: [
    {
      id: 'languages',
      index: '01',
      title: { en: 'Languages & Systems', pt: 'Linguagens & Sistemas' },
      note: {
        en: 'Systems engineering, backends, zero-dependency CLIs, native clients, and lean web interfaces.',
        pt: 'Sistemas, backends, CLIs zero-dependência, clientes nativos e interfaces web enxutas.',
      },
      tags: null,
      items: [
        { id: 'go', label: 'Go', accent: '#38BDF8' },
        { id: 'typescript', label: 'TypeScript', accent: '#548CFF' },
        { id: 'javascript', label: 'JavaScript', accent: '#FACC15' },
        { id: 'nodejs', label: 'Node.js', accent: '#4ADE80' },
        { id: 'python', label: 'Python', accent: '#60A5FA' },
        { id: 'kotlin', label: 'Kotlin', accent: '#A78BFA' },
        { id: 'cplusplus', label: 'C++', accent: '#548CFF' },
        { id: 'rust', label: 'Rust', accent: '#F4974E', tint: '#F4974E' },
      ],
    },
    {
      id: 'agentic',
      index: '02',
      title: { en: 'Agentic AI & Tooling', pt: 'Agentic AI & Tooling' },
      note: null,
      tags: {
        en: 'MCP Security · AI Harnesses · Multi-Agent Workflows · BDD/TDD · Blind Review',
        pt: 'MCP Security · AI Harnesses · Workflows Multiagente · BDD/TDD · Revisão Cega',
      },
      items: [
        { id: 'claude', label: 'Claude', accent: '#FB923C' },
        { id: 'gemini', label: 'Gemini', accent: '#60A5FA' },
        { id: 'openai', label: 'OpenAI', accent: '#E2E8F0', tint: '#F2EFE9' },
        { id: 'git', label: 'Git', accent: '#FF5266' },
        { id: 'github', label: 'GitHub', accent: '#F2EFE9', replaceDark: '#F2EFE9' },
        { id: 'vscode', label: 'VS Code', accent: '#38BDF8' },
      ],
    },
    {
      id: 'security',
      index: '03',
      title: { en: 'Security & DevSecOps', pt: 'Segurança & DevSecOps' },
      note: null,
      tags: {
        en: 'AppSec · Cloud/IAM · Active Directory · CVSS 4.0 · SARIF · ITGC & SoD',
        pt: 'AppSec · Cloud/IAM · Active Directory · CVSS 4.0 · SARIF · ITGC & SoD',
      },
      items: [
        { id: 'linux', label: 'Linux', accent: '#FACC15', tint: '#F2EFE9' },
        { id: 'wireshark', label: 'Wireshark', accent: '#38BDF8', tint: '#38BDF8' },
        { id: 'docker', label: 'Docker', accent: '#548CFF' },
        { id: 'podman', label: 'Podman', accent: '#C084FC' },
        { id: 'githubactions', label: 'GH Actions', accent: '#548CFF' },
      ],
    },
    {
      id: 'cloud',
      index: '04',
      title: { en: 'Cloud & Infrastructure', pt: 'Cloud & Infraestrutura' },
      note: null,
      tags: null,
      items: [
        { id: 'aws', label: 'AWS', accent: '#FB923C', replaceDark: '#F2EFE9' },
        { id: 'gcp', label: 'Google Cloud', accent: '#60A5FA' },
        { id: 'azure', label: 'Azure', accent: '#38BDF8' },
        { id: 'kubernetes', label: 'Kubernetes', accent: '#548CFF' },
        { id: 'terraform', label: 'Terraform', accent: '#A78BFA' },
        { id: 'mongodb', label: 'MongoDB', accent: '#4ADE80' },
      ],
    },
  ],
  initiatives: {
    en: {
      intro:
        '**IgnisDev** brings together my independent technical practices and studio divisions (private services, not public GitHub repositories), sharing one standard of clean ownership, documentation, and verifiable engineering:',
      items: [
        {
          id: 'ignissec',
          name: 'IgnisSec',
          url: 'https://ignisdev.magalz.space/secops/',
          banner: {
            eyebrow: 'IGNISDEV · SECURITY PRACTICE (PRIVATE SERVICE)',
            title: 'IgnisSec',
            sub: 'Controlled Red validation (Tiers 1–3) · Blue architecture, AI/MCP security & controls',
            tag: 'IGNISDEV.MAGALZ.SPACE/SECOPS · PT-BR / EN · INDEPENDENT',
            alt: 'IgnisSec — Controlled Red validation, Blue defensive architecture, AI/MCP security, and controls',
          },
          description:
            '**IgnisSec** is my independent security practice across both sides of the boundary: controlled offensive validation (Tiers 1–3 across Web/API, Multi-Cloud/AD, and Mobile, with dual executive + technical reports and intensive checks on controlled snapshots designed to avoid permanent damage) and Blue defensive architecture (hardening, MCP/AI security against "rogue actions", DevSecOps, and controls).',
          buttons: [
            { id: 'visit-ignissec', label: 'Visit IgnisSec', variant: 'ignissec', href: 'https://ignisdev.magalz.space/secops/' },
            { id: 'email-ignissec', label: 'Send email', variant: 'neutral', href: 'mailto:ignisdev@magalz.space' },
          ],
        },
        {
          id: 'ignisart',
          name: 'IgnisArt',
          url: 'https://ignisart.magalz.space/',
          banner: {
            eyebrow: 'IGNISDEV · WEB ENGINEERING & DESIGN STUDIO (PRIVATE SERVICE)',
            title: 'IgnisArt',
            sub: 'Bespoke websites, headless e-commerce, brand systems & anti-bloat technical audits',
            tag: 'IGNISART.MAGALZ.SPACE · ZERO AI-IMPRINT · 3-GATE PROCESS',
            alt: 'IgnisArt — Bespoke websites, headless e-commerce, design systems, and anti-bloat technical audits',
          },
          description:
            '**IgnisArt** is the division dedicated to bespoke websites, headless e-commerce, design systems, brand identity, and anti-bloat technical audits — built with vanilla craft code, zero AI-imprint design, full repository ownership, WCAG accessibility, and a formal Three-Gate process.',
          buttons: [
            { id: 'visit-ignisart', label: 'Visit IgnisArt', variant: 'ignisart', href: 'https://ignisart.magalz.space/' },
            { id: 'email-ignisart', label: 'Send email', variant: 'ignisart-secondary', href: 'mailto:ignisdev@magalz.space' },
          ],
        },
        {
          id: 'ignisapps',
          name: 'IgnisApps',
          url: null,
          banner: {
            eyebrow: 'IGNISDEV · APPLICATION ENGINEERING (UPCOMING)',
            title: 'IgnisApps',
            sub: 'Dedicated application development division — extensible slot in the IgnisDev ecosystem',
            tag: 'STATUS: IN PLANNING · DEDICATED PALETTE & ART TO FOLLOW',
            alt: 'IgnisApps — Upcoming IgnisDev application engineering division in planning',
          },
          description:
            '**IgnisApps** is the upcoming IgnisDev division in planning, focused on custom application development and digital products built on the same lean, auditable architectural foundation.',
          statusLine: '**Status:** in planning · no public page yet.',
          buttons: [],
        },
      ],
      operationalCopy: [
        'IgnisSec is my independent security practice across both sides of the boundary: controlled offensive validation (Tiers 1–3 across Web/API, Multi-Cloud/AD, and Mobile, with dual executive + technical reports and intensive checks on controlled snapshots designed to avoid permanent damage) and Blue defensive architecture (hardening, MCP/AI security against "rogue actions", DevSecOps, and controls).',
        'IgnisArt is the division dedicated to bespoke websites, headless e-commerce, design systems, brand identity, and anti-bloat technical audits — built with vanilla craft code, zero AI-imprint design, full repository ownership, WCAG accessibility, and a formal Three-Gate process.',
        'IgnisApps is the upcoming IgnisDev division in planning, focused on custom application development and digital products built on the same lean, auditable architectural foundation.',
      ],
      independenceDisclaimer:
        '**Regulatory Independence:** All IgnisDev initiatives (IgnisSec, IgnisArt, and upcoming IgnisApps) operate strictly in a personal, autonomous capacity with no institutional affiliation or endorsement from KPMG. Subject to audit independence rules (SOX, PCAOB, SEC, IESBA, CFC NBC PA 400): no services are provided to KPMG audit clients, service clients, or Restricted Entities.',
    },
    pt: {
      intro:
        'A **IgnisDev** reúne minhas frentes independentes de serviços e estúdio técnico (operações privadas, não repositórios públicos no GitHub), compartilhando o mesmo rigor de documentação, posse limpa e arquitetura verificável:',
      items: [
        {
          id: 'ignissec',
          name: 'IgnisSec',
          url: 'https://ignisdev.magalz.space/secops/',
          banner: {
            eyebrow: 'IGNISDEV · PRÁTICA DE SEGURANÇA (SERVIÇO PRIVADO)',
            title: 'IgnisSec',
            sub: 'Validação ofensiva controlada (Tiers 1–3) · Arquitetura Blue, segurança de IA/MCPs e controles',
            tag: 'IGNISDEV.MAGALZ.SPACE/SECOPS · PT-BR / EN · INDEPENDENTE',
            alt: 'IgnisSec — Validação ofensiva controlada, arquitetura defensiva Blue, segurança de IA/MCPs e controles',
          },
          description:
            '**IgnisSec** é minha prática independente de segurança nos dois lados da fronteira: validação ofensiva controlada (Tiers 1–3 em Web/API, Multi-Cloud/AD e Mobile, com dupla entrega executiva + técnica e testes intensos em snapshots controlados desenhados para evitar danos permanentes) e arquitetura defensiva Blue (hardening, segurança de MCPs/IA contra "rogue actions", DevSecOps e controles).',
          buttons: [
            { id: 'visit-ignissec', label: 'Acessar IgnisSec', variant: 'ignissec', href: 'https://ignisdev.magalz.space/secops/' },
            { id: 'email-ignissec', label: 'Enviar e-mail', variant: 'neutral', href: 'mailto:ignisdev@magalz.space' },
          ],
        },
        {
          id: 'ignisart',
          name: 'IgnisArt',
          url: 'https://ignisart.magalz.space/',
          banner: {
            eyebrow: 'IGNISDEV · ESTÚDIO DE ENGENHARIA WEB & DESIGN (SERVIÇO PRIVADO)',
            title: 'IgnisArt',
            sub: 'Websites autorais, e-commerce headless, sistemas de marca e auditoria técnica anti-bloat',
            tag: 'IGNISART.MAGALZ.SPACE · SEM CARA DE IA · PROCESSO EM 3 GATES',
            alt: 'IgnisArt — Websites autorais, e-commerce headless, design systems e auditoria técnica anti-bloat',
          },
          description:
            '**IgnisArt** é a divisão voltada a websites autorais, e-commerce headless, design systems, design de marca e auditoria técnica anti-bloat — construídos em código autoral limpo, sem cara de IA, com posse completa do repositório, acessibilidade WCAG e processo formal em 3 Gates.',
          buttons: [
            { id: 'visit-ignisart', label: 'Acessar IgnisArt', variant: 'ignisart', href: 'https://ignisart.magalz.space/' },
            { id: 'email-ignisart', label: 'Enviar e-mail', variant: 'ignisart-secondary', href: 'mailto:ignisdev@magalz.space' },
          ],
        },
        {
          id: 'ignisapps',
          name: 'IgnisApps',
          url: null,
          banner: {
            eyebrow: 'IGNISDEV · ENGENHARIA DE APLICAÇÕES (EM BREVE)',
            title: 'IgnisApps',
            sub: 'Frente dedicada ao desenvolvimento de aplicações — espaço pronto no ecossistema IgnisDev',
            tag: 'ESTADO: EM PLANEJAMENTO · PALETA E ARTE PRÓPRIA EM BREVE',
            alt: 'IgnisApps — Próxima frente de engenharia de aplicações da IgnisDev em planejamento',
          },
          description:
            '**IgnisApps** é a próxima divisão da IgnisDev em estruturação, dedicada ao desenvolvimento sob medida de aplicações e produtos digitais sobre a mesma base arquitetural limpa e auditável.',
          statusLine: '**Estado:** em planejamento · sem página pública ainda.',
          buttons: [],
        },
      ],
      operationalCopy: [
        'IgnisSec é minha prática independente de segurança nos dois lados da fronteira: validação ofensiva controlada (Tiers 1–3 em Web/API, Multi-Cloud/AD e Mobile, com dupla entrega executiva + técnica e testes intensos em snapshots controlados desenhados para evitar danos permanentes) e arquitetura defensiva Blue (hardening, segurança de MCPs/IA contra "rogue actions", DevSecOps e controles).',
        'IgnisArt é a divisão voltada a websites autorais, e-commerce headless, design systems, design de marca e auditoria técnica anti-bloat — construídos em código autoral limpo, sem cara de IA, com posse completa do repositório, acessibilidade WCAG e processo formal em 3 Gates.',
        'IgnisApps é a próxima divisão da IgnisDev em estruturação, dedicada ao desenvolvimento sob medida de aplicações e produtos digitais sobre a mesma base arquitetural limpa e auditável.',
      ],
      independenceDisclaimer:
        '**Conformidade & Independência:** Todas as frentes da IgnisDev (IgnisSec, IgnisArt e futura IgnisApps) são conduzidas em caráter estritamente pessoal, autônomo e sem vínculo ou endosso institucional da KPMG. Sujeito às normas regulatórias de independência de auditoria (SOX, PCAOB, SEC, IESBA e NBC PA 400): não são prestados serviços a entidades auditadas, contratantes ou Restricted Entities da rede KPMG.',
    },
  },
  locales: {
    en: {
      lang: 'en',
      hero: {
        eyebrow: 'MAGALZ // SYSTEMS & IGNISDEV',
        mobileEyebrow: 'MAGALZ // IGNISDEV',
        name: 'João Pedro Magalhães',
        taglineLines: [
          'Building human-centered products and services',
          'that are secure and auditable.',
        ],
        mobileTaglineLines: [
          'Building human-centered products and services',
          'that are secure and auditable.',
        ],
        roleLine: 'SECURITY  ·  ARCHITECTURE  ·  WEB ENGINEERING  ·  AGENTIC AI',
        mobileRoleLine: 'SECURITY · ARCHITECTURE · WEB · AGENTIC AI',
        chips: ['FORTALEZA · SÃO PAULO · BR', 'IGNISDEV', 'SECURITY · WEB · APPS'],
        mobileChip: 'FORTALEZA · SÃO PAULO · BR',
        alt: 'João Pedro Magalhães (@magalz) — Building human-centered products and services that are secure and auditable. Security, Architecture, Web Engineering, and Agentic AI.',
      },
      controls: {
        enLabel: 'EN · English',
        ptLabel: 'PT · Português',
        enAlt: 'Read in English',
        ptAlt: 'Ler em português brasileiro',
        toStaticLabel: 'Reduce motion',
        toStaticAlt: 'Open motion-free static English README',
        toAnimatedLabel: 'Animated version',
        toAnimatedAlt: 'Open animated English README',
      },
      roleSubtitle:
        '**Tech Assurance Senior Associate (IT Audit) & Software and Solutions Architect (Innovation) @ KPMG · Founder @ IgnisDev**',
      introParagraphs: [
        'I build auditable systems, multi-agent engineering workflows, native clients, and bespoke web craft — combining security rigor, architecture, and human-factors insight.',
        'With a background spanning Cyberdefense & Ethical Hacking (FIAP), Psychology (UNIFOR), Psychobiology (USP), Computer Science, and 4+ years in enterprise IT audit and AI innovation at KPMG Brazil, I run IgnisDev across IgnisSec, IgnisArt, and upcoming IgnisApps.',
      ],
      sections: [
        { id: 'open-source-projects', index: '01', navLabel: 'Open Source', title: 'Open-Source Projects', tag: 'PUBLIC REPOS' },
        { id: 'ignisdev', index: '02', navLabel: 'IgnisDev', title: 'Independent Initiatives · IgnisDev', tag: 'PRIVATE PRACTICE' },
        { id: 'stack-ecosystem', index: '03', navLabel: 'Stack', title: 'Stack & Ecosystem', tag: '25 PINNED TOOLS' },
        { id: 'current-focus', index: '04', navLabel: 'Focus', title: 'Current Focus', tag: 'ACTIVE TRACK' },
        { id: 'contact', index: '05', navLabel: 'Contact', title: 'Contact', tag: 'DIRECT CHANNELS' },
      ],
      projects: [
        {
          id: 'ignis-swarm',
          bannerKind: 'swarm',
          url: 'https://github.com/magalz/ignis-swarm',
          banner: {
            eyebrow: '01 // OPEN SOURCE · GOOGLE ANTIGRAVITY PLUGIN',
            title: 'Ignis Swarm',
            sub: 'Contract-driven /plan & /swarm workflow, BDD+TDD, blind review & local MCP broker',
            tag: 'v1.4.0 · NODE ESM · ZERO-DEP · MIT',
            alt: 'Ignis Swarm — Contract-driven /plan and /swarm workflow plugin for Google Antigravity',
          },
          description:
            '**Ignis Swarm** is an adaptive, contract-driven /plan and /swarm engineering workflow for Google Antigravity, enforcing outer-loop BDD + inner-loop TDD, 1-file ADR/BDR decision trails, blind diff review, and a resilient local MCP broker.',
          bullets: [
            '**Capabilities:** 3-archetype triage, wave isolation, deterministic lifecycle hooks, and local-first MCP broker with auto-reconnect.',
            '**Engineering:** zero external dependencies, Node.js >= 22 ESM, tested in CI on Linux, Windows, and macOS.',
          ],
          statusLine: '**Status:** active · v1.4.0 · MIT license.',
          buttons: [
            { id: 'swarm-code', label: 'View code', variant: 'swarm-red', href: 'https://github.com/magalz/ignis-swarm' },
            { id: 'swarm-docs', label: 'Docs & Wiki', variant: 'neutral', href: 'https://github.com/magalz/ignis-swarm/tree/main/docs' },
          ],
          detailsTitle: 'View architecture & plugin components',
          detailsBody:
            'Ships **11 skills, 4 agents** (`verifier`, `acceptance-auditor`, `doc-auditor`, `blind-edge-hunter`), **1 rule, 5 lifecycle hooks, and 1 local MCP server** (`ignis-swarm_broker`), validated strictly with `agy plugin validate --strict .`.',
        },
        {
          id: 'borealis',
          bannerKind: 'borealis',
          url: 'https://github.com/magalz/Borealis',
          banner: {
            eyebrow: '02 // OPEN SOURCE · NATIVE GAME STREAMING CLIENT',
            title: 'Borealis',
            sub: 'Moonlight-based streaming client tailored for LuminalShine · Android-first & C++20 core',
            tag: 'KOTLIN · C++20 · ANDROID / TV / HANDHELDS · GPL-3.0',
            alt: 'Borealis — Moonlight-based game streaming client tailored for LuminalShine on Android and C++20 core',
          },
          description:
            '**Borealis** is a game-streaming client built on Moonlight and tailored specifically to the LuminalShine host, targeting Android first (phones, tablets, Android TV / Google TV, Fire TV, and handhelds) atop a shared C++20 core.',
          bullets: [
            '**Architecture:** shared `borealis-core` (C++20) library for LuminalShine host rules + independent Android modules in `apps/android/borealis/`.',
            '**Stack:** Kotlin, C++20, Android, and the Moonlight streaming protocol.',
          ],
          statusLine: '**Status:** early foundation work · GPL-3.0 license.',
          buttons: [
            { id: 'borealis-code', label: 'View code', variant: 'borealis-blue', href: 'https://github.com/magalz/Borealis' },
            { id: 'borealis-adrs', label: 'ADRs & Docs', variant: 'neutral', href: 'https://github.com/magalz/Borealis/tree/main/docs' },
          ],
          detailsTitle: 'View repository layout & ADR 0054 milestone',
          detailsBody:
            '`apps/android/` (independent Android client since ADR 0054), `core/` (`borealis-core` C++20 library), `design/` (tokens, icons, fonts), and `docs/` (ADRs, use cases, and host contract).',
        },
      ],
      credentials: {
        summary: 'Education, certifications & icon attribution',
        items: [
          '**B.Sc. in Cyberdefense & Ethical Hacking** — FIAP',
          '**Undergraduate studies in Computer Science** — systems architecture & engineering foundation',
          '**B.Sc. in Psychology** — UNIFOR (human factors, cognition, UX, and technical interviewing)',
          '**Postgraduate Specialization in Psychobiology** — USP',
          '**Certifications:** Pentesting, Information Security Officer & Foundations of Cybersecurity',
          '**Languages:** Portuguese (native) · C1 Advanced English (EF SET)',
        ],
        iconsLinkLabel: 'Icon credits & licenses (docs/ICONS.md)',
        designLinkLabel: 'Visual architecture & motion policy (docs/PROFILE_DESIGN.md)',
      },
      focus: {
        summary: 'What I am building and refining now',
        tree: [
          'magalz@ignis:~ / focus',
          '├── ignis-swarm  → contract-driven multi-agent workflows & MCP broker hardening',
          '├── Borealis     → C++20 borealis-core & Android/TV streaming foundation',
          '└── IgnisDev',
          '    ├── IgnisSec  → Red/Blue assessments, AI/MCP containment & DevSecOps',
          '    ├── IgnisArt  → zero AI-imprint web craft, design systems & anti-bloat audits',
          '    └── IgnisApps → upcoming application engineering division (in planning)',
        ].join('\n'),
        reposLine:
          'Follow code and contributions across my [public repositories](https://github.com/magalz?tab=repositories).',
      },
      contact: {
        lead: 'To connect on open source, security architecture, web/systems engineering, or IgnisDev initiatives:',
        buttons: [
          { id: 'contact-linkedin', label: 'LinkedIn', variant: 'primary-ivory', href: 'https://www.linkedin.com/in/magalz' },
          { id: 'contact-email', label: 'Send email', variant: 'neutral', href: 'mailto:ignisdev@magalz.space' },
          { id: 'contact-ignissec', label: 'IgnisSec', variant: 'ignissec', href: 'https://ignisdev.magalz.space/secops/' },
          { id: 'contact-ignisart', label: 'IgnisArt', variant: 'ignisart-secondary', href: 'https://ignisart.magalz.space/' },
        ],
        plainTextLine:
          '`ignisdev@magalz.space` · `@magalz` · `ignisdev.magalz.space/secops` · `ignisart.magalz.space`',
      },
      footer: {
        line1: 'JOÃO PEDRO MAGALHÃES · @MAGALZ · IGNISDEV',
        line2: 'Human-centered products & services · Security, Web & Systems · Zero bloat',
        alt: 'João Pedro Magalhães (@magalz) · IgnisDev — Human-centered products and services, secure and auditable',
        staticHeroLabel: 'Static header',
        staticFooterLabel: 'Static footer',
      },
    },
    pt: {
      lang: 'pt',
      hero: {
        eyebrow: 'MAGALZ // SYSTEMS & IGNISDEV',
        mobileEyebrow: 'MAGALZ // IGNISDEV',
        name: 'João Pedro Magalhães',
        taglineLines: [
          'Construindo produtos e serviços centrados em pessoas,',
          'seguros e auditáveis.',
        ],
        mobileTaglineLines: [
          'Construindo produtos e serviços centrados',
          'em pessoas, seguros e auditáveis.',
        ],
        roleLine: 'SEGURANÇA  ·  ARQUITETURA  ·  ENGENHARIA WEB  ·  AGENTIC AI',
        mobileRoleLine: 'SEGURANÇA · ARQUITETURA · WEB · AGENTIC AI',
        chips: ['FORTALEZA · SÃO PAULO · BR', 'IGNISDEV', 'SEGURANÇA · WEB · APPS'],
        mobileChip: 'FORTALEZA · SÃO PAULO · BR',
        alt: 'João Pedro Magalhães (@magalz) — Construindo produtos e serviços centrados em pessoas, seguros e auditáveis. Segurança, Arquitetura, Engenharia Web e Agentic AI.',
      },
      controls: {
        enLabel: 'EN · English',
        ptLabel: 'PT · Português',
        enAlt: 'Read in English',
        ptAlt: 'Ler em português brasileiro',
        toStaticLabel: 'Sem movimento',
        toStaticAlt: 'Abrir versão estática em português sem animações',
        toAnimatedLabel: 'Versão animada',
        toAnimatedAlt: 'Abrir versão animada em português',
      },
      roleSubtitle:
        '**Tech Assurance Senior Associate (IT Audit) & Software and Solutions Architect (Innovation) na KPMG · Fundador da IgnisDev**',
      introParagraphs: [
        'Construo sistemas auditáveis, ferramentas de engenharia multiagente, clientes nativos e produtos web autorais — unindo segurança, arquitetura e compreensão de fatores humanos.',
        'Com formação em Cyberdefense & Ethical Hacking (FIAP), Psicologia (UNIFOR), Psicobiologia (USP), base em Ciência da Computação e mais de quatro anos em auditoria enterprise de TI e inovação em IA na KPMG Brasil, conduzo a IgnisDev nas frentes IgnisSec, IgnisArt e, em breve, IgnisApps.',
      ],
      sections: [
        { id: 'open-source-projects', index: '01', navLabel: 'Open Source', title: 'Projetos Open Source', tag: 'REPOSITÓRIOS PÚBLICOS' },
        { id: 'ignisdev', index: '02', navLabel: 'IgnisDev', title: 'Iniciativas Independentes · IgnisDev', tag: 'PRÁTICA PRIVADA' },
        { id: 'stack-ecosystem', index: '03', navLabel: 'Stack', title: 'Stack & Ecossistema', tag: '25 ÍCONES PINADOS' },
        { id: 'current-focus', index: '04', navLabel: 'Foco atual', title: 'Foco atual', tag: 'EM ANDAMENTO' },
        { id: 'contact', index: '05', navLabel: 'Contato', title: 'Contato', tag: 'CANAIS DIRETOS' },
      ],
      projects: [
        {
          id: 'ignis-swarm',
          bannerKind: 'swarm',
          url: 'https://github.com/magalz/ignis-swarm',
          banner: {
            eyebrow: '01 // OPEN SOURCE · PLUGIN GOOGLE ANTIGRAVITY',
            title: 'Ignis Swarm',
            sub: 'Workflow /plan e /swarm guiado por contratos, BDD+TDD, revisão cega e broker MCP',
            tag: 'v1.4.0 · NODE ESM · ZERO-DEP · MIT',
            alt: 'Ignis Swarm — Workflow /plan e /swarm guiado por contratos para Google Antigravity',
          },
          description:
            '**Ignis Swarm** é um workflow adaptativo de /plan e /swarm para Google Antigravity, estruturado por contratos explícitos, BDD+TDD, trilhas de decisão ADR/BDR, revisão cega por diff e um broker MCP local resiliente.',
          bullets: [
            '**Recursos:** triagem em 3 arquétipos, isolamento por waves, gates determinísticos em hooks e broker MCP local com auto-reconexão.',
            '**Engenharia:** zero dependências externas, Node.js >= 22 ESM, CI em Linux, Windows e macOS.',
          ],
          statusLine: '**Estado:** ativo · v1.4.0 · licença MIT.',
          buttons: [
            { id: 'swarm-code', label: 'Ver código', variant: 'swarm-red', href: 'https://github.com/magalz/ignis-swarm' },
            { id: 'swarm-docs', label: 'Documentação', variant: 'neutral', href: 'https://github.com/magalz/ignis-swarm/tree/main/docs' },
          ],
          detailsTitle: 'Ver arquitetura e componentes do plugin',
          detailsBody:
            'O plugin empacota **11 skills, 4 agentes** (`verifier`, `acceptance-auditor`, `doc-auditor` e `blind-edge-hunter`), **1 regra, 5 hooks de ciclo de vida e 1 servidor MCP local** (`ignis-swarm_broker`), com validação estrita via `agy plugin validate --strict .`.',
        },
        {
          id: 'borealis',
          bannerKind: 'borealis',
          url: 'https://github.com/magalz/Borealis',
          banner: {
            eyebrow: '02 // OPEN SOURCE · CLIENTE NATIVO DE GAME STREAMING',
            title: 'Borealis',
            sub: 'Cliente baseado em Moonlight otimizado para o host LuminalShine · Android-first e C++20',
            tag: 'KOTLIN · C++20 · ANDROID / TV / PORTÁTEIS · GPL-3.0',
            alt: 'Borealis — Cliente de game streaming baseado em Moonlight para o host LuminalShine em Android e C++20',
          },
          description:
            '**Borealis** é um cliente de game streaming baseado em Moonlight e moldado especificamente para o host LuminalShine, voltado inicialmente para Android (celulares, tablets, Android TV / Google TV, Fire TV e portáteis) sobre um núcleo compartilhado em C++20.',
          bullets: [
            '**Arquitetura:** biblioteca compartilhada `borealis-core` (C++20) para regras do host LuminalShine + módulos Android independentes em `apps/android/borealis/`.',
            '**Stack:** Kotlin, C++20, Android e protocolo Moonlight.',
          ],
          statusLine: '**Estado:** fundação inicial em construção · licença GPL-3.0.',
          buttons: [
            { id: 'borealis-code', label: 'Ver código', variant: 'borealis-blue', href: 'https://github.com/magalz/Borealis' },
            { id: 'borealis-adrs', label: 'ADRs & Docs', variant: 'neutral', href: 'https://github.com/magalz/Borealis/tree/main/docs' },
          ],
          detailsTitle: 'Ver estrutura do repositório e marco ADR 0054',
          detailsBody:
            '`apps/android/` (cliente Android independente desde a ADR 0054), `core/` (`borealis-core` em C++20), `design/` (tokens, ícones e tipografia) e `docs/` (ADRs, casos de uso e contrato do host).',
        },
      ],
      credentials: {
        summary: 'Formação acadêmica, certificações & créditos dos ícones',
        items: [
          '**Bacharelado em Cyberdefense & Ethical Hacking** — FIAP',
          '**Estudos em Ciência da Computação** — base em arquitetura de sistemas e engenharia',
          '**Bacharelado em Psicologia** — UNIFOR (fatores humanos, cognição, UX e entrevista técnica)',
          '**Aperfeiçoamento em Psicobiologia** — USP',
          '**Certificações:** Pentesting, Information Security Officer & Foundations of Cybersecurity',
          '**Idiomas:** Português (nativo) · Inglês Avançado C1 (EF SET)',
        ],
        iconsLinkLabel: 'Créditos dos ícones e licenças (docs/ICONS.md)',
        designLinkLabel: 'Arquitetura visual e política de movimento (docs/PROFILE_DESIGN.md)',
      },
      focus: {
        summary: 'O que estou construindo e refinando agora',
        tree: [
          'magalz@ignis:~ / focus',
          '├── ignis-swarm  → workflows multiagente por contrato & hardening do broker MCP',
          '├── Borealis     → núcleo C++20 borealis-core & fundação Android/TV',
          '└── IgnisDev',
          '    ├── IgnisSec  → diagnósticos Red/Blue, contenção de IA/MCPs & DevSecOps',
          '    ├── IgnisArt  → engenharia web autoral, design systems & auditoria anti-bloat',
          '    └── IgnisApps → próxima frente de desenvolvimento de aplicações (em planejamento)',
        ].join('\n'),
        reposLine:
          'Acompanhe código e contribuições nos [repositórios públicos](https://github.com/magalz?tab=repositories).',
      },
      contact: {
        lead: 'Para conversar sobre open source, arquitetura de segurança, engenharia web/sistemas ou frentes da IgnisDev:',
        buttons: [
          { id: 'contact-linkedin', label: 'LinkedIn', variant: 'primary-ivory', href: 'https://www.linkedin.com/in/magalz' },
          { id: 'contact-email', label: 'Enviar e-mail', variant: 'neutral', href: 'mailto:ignisdev@magalz.space' },
          { id: 'contact-ignissec', label: 'IgnisSec', variant: 'ignissec', href: 'https://ignisdev.magalz.space/secops/' },
          { id: 'contact-ignisart', label: 'IgnisArt', variant: 'ignisart-secondary', href: 'https://ignisart.magalz.space/' },
        ],
        plainTextLine:
          '`ignisdev@magalz.space` · `@magalz` · `ignisdev.magalz.space/secops` · `ignisart.magalz.space`',
      },
      footer: {
        line1: 'JOÃO PEDRO MAGALHÃES · @MAGALZ · IGNISDEV',
        line2: 'Produtos e serviços centrados em pessoas · Segurança, Web & Sistemas · Zero bloat',
        alt: 'João Pedro Magalhães (@magalz) · IgnisDev — Produtos e serviços centrados em pessoas, seguros e auditáveis',
        staticHeroLabel: 'Cabeçalho sem animação',
        staticFooterLabel: 'Rodapé sem animação',
      },
    },
  },
};

export default profileData;
