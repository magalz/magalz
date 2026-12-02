import fs from 'node:fs';
import path from 'node:path';
import { profileData } from './profile-data.mjs';
import {
  renderButton,
  renderFooter,
  renderHeroDesktop,
  renderHeroMobile,
  renderSectionHeader,
  renderShowcaseBanner,
  renderSubgroupHeader,
  renderToolkitTile,
  sanitizeVendoredIcon,
  shortHash,
} from './svg-templates.mjs';

const ROOT_DIR = path.resolve(
  path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')),
  '..',
);
const ASSETS_DIR = path.join(ROOT_DIR, 'assets', 'profile');
const ICONS_DIR = path.join(ASSETS_DIR, 'icons');
const MANIFEST_PATH = path.join(ASSETS_DIR, 'manifest.json');

function cleanupPreviousManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) return;
  try {
    const prev = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    const prevFiles = Array.isArray(prev.files) ? prev.files : [];
    for (const rel of prevFiles) {
      if (typeof rel !== 'string' || !rel.startsWith('assets/profile/')) continue;
      if (rel.startsWith('assets/profile/icons/')) continue;
      const abs = path.join(ROOT_DIR, rel);
      if (fs.existsSync(abs)) {
        fs.unlinkSync(abs);
      }
    }
  } catch {
    return;
  }
}

function createAssetWriter() {
  const written = new Set();
  return {
    write(subdir, slug, svg, isStatic) {
      const hash = shortHash(svg);
      const filename = isStatic ? `${slug}-${hash}-static.svg` : `${slug}-${hash}.svg`;
      const rel = `assets/profile/${subdir}/${filename}`;
      const abs = path.join(ROOT_DIR, rel);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, svg, 'utf8');
      written.add(rel);
      return rel;
    },
    files() {
      return [...written].sort();
    },
  };
}

function loadSanitizedIcon(item) {
  const iconPath = path.join(ICONS_DIR, `${item.id}.svg`);
  if (!fs.existsSync(iconPath)) return null;
  const raw = fs.readFileSync(iconPath, 'utf8');
  return sanitizeVendoredIcon(raw, item.id, {
    tint: item.tint || null,
    replaceDark: item.replaceDark || null,
  });
}

function buildButtonAsset(writer, key, config, isStatic) {
  const { svg, width, height } = renderButton({
    ...config,
    animated: isStatic ? false : Boolean(config.animated),
  });
  const rel = writer.write('links', key, svg, isStatic);
  return { rel, width, height };
}

function imgTag(src, alt, attrs = '') {
  const safeAlt = String(alt).replace(/"/g, '&quot;');
  return `<img src="${src}"${attrs ? ` ${attrs}` : ''} alt="${safeAlt}" />`;
}

function buttonLink(href, btnAsset, alt) {
  return `<a href="${href}">${imgTag(btnAsset.rel, alt, `width="${btnAsset.width}" height="${btnAsset.height}"`)}</a>`;
}

function buildReadme(lang, isStatic, assets) {
  const loc = profileData.locales[lang];
  const initData = profileData.initiatives[lang];
  const modeKey = isStatic ? 'static' : 'animated';
  const a = assets[lang][modeKey];

  const enTarget = isStatic ? 'README.static.md' : 'README.md';
  const ptTarget = isStatic ? 'README.pt.static.md' : 'README.pt.md';
  const motionTarget = isStatic
    ? lang === 'en'
      ? 'README.md'
      : 'README.pt.md'
    : lang === 'en'
      ? 'README.static.md'
      : 'README.pt.static.md';
  const motionAlt = isStatic ? loc.controls.toAnimatedAlt : loc.controls.toStaticAlt;

  const lines = [];

  lines.push('<!-- ignis:languages:start -->');
  lines.push(
    `<p align="right">${buttonLink(enTarget, a.controls.en, loc.controls.enAlt)} ${buttonLink(ptTarget, a.controls.pt, loc.controls.ptAlt)}`,
  );
  lines.push('<!-- ignis:languages:end -->');
  lines.push('<!-- ignis:motion:start -->');
  lines.push(`${buttonLink(motionTarget, a.controls.motion, motionAlt)}</p>`);
  lines.push('<!-- ignis:motion:end -->');
  lines.push('');

  lines.push(
    `<p align="center"><picture><source media="(max-width: 600px)" srcset="${a.heroMobile}" />${imgTag(a.heroDesktop, loc.hero.alt, 'width="960"')}</picture></p>`,
  );
  lines.push('');

  lines.push(loc.roleSubtitle);
  lines.push('');
  lines.push('<!-- ignis:intro:start -->');
  lines.push(loc.introParagraphs[0]);
  lines.push('');
  lines.push(loc.introParagraphs[1]);
  lines.push('<!-- ignis:intro:end -->');
  lines.push('');

  lines.push('<!-- ignis:navigation:start -->');
  lines.push(
    `<p>${loc.sections
      .map((sec, i) => buttonLink(`#${sec.id}`, a.navButtons[i], sec.navLabel))
      .join(' ')}</p>`,
  );
  lines.push('<!-- ignis:navigation:end -->');
  lines.push('');

  const [secProjects, secIgnisDev, secStack, secFocus, secContact] = loc.sections;

  lines.push(`<a id="${secProjects.id}"></a>`);
  lines.push(
    `<p>${imgTag(a.sectionHeaders[secProjects.id], `${secProjects.index} // ${secProjects.title}`, 'width="960"')}</p>`,
  );
  lines.push('');

  for (const proj of loc.projects) {
    const pAssets = a.projects[proj.id];
    lines.push(
      `<p><a href="${proj.url}">${imgTag(pAssets.banner, proj.banner.alt, 'width="960"')}</a></p>`,
    );
    lines.push('');
    lines.push(`<!-- ignis:project-desc:${proj.id}:start -->`);
    lines.push(proj.description);
    lines.push(`<!-- ignis:project-desc:${proj.id}:end -->`);
    lines.push('');
    for (const bullet of proj.bullets) {
      lines.push(`- ${bullet}`);
    }
    lines.push('');
    lines.push(proj.statusLine);
    lines.push('');
    lines.push(
      `<p>${proj.buttons
        .map((btn, idx) => buttonLink(btn.href, pAssets.buttons[idx], btn.label))
        .join(' ')}</p>`,
    );
    lines.push('');
    lines.push(`<details>`);
    lines.push(`<summary>${proj.detailsTitle}</summary>`);
    lines.push('');
    lines.push(proj.detailsBody);
    lines.push('');
    lines.push(`</details>`);
    lines.push('');
  }

  lines.push(`<a id="${secIgnisDev.id}"></a>`);
  lines.push(
    `<p>${imgTag(a.sectionHeaders[secIgnisDev.id], `${secIgnisDev.index} // ${secIgnisDev.title}`, 'width="960"')}</p>`,
  );
  lines.push('');
  lines.push(initData.intro);
  lines.push('');

  for (const item of initData.items) {
    const iAssets = a.initiatives[item.id];
    const bannerImg = imgTag(iAssets.banner, item.banner.alt, 'width="960"');
    lines.push(item.url ? `<p><a href="${item.url}">${bannerImg}</a></p>` : `<p>${bannerImg}</p>`);
    lines.push('');
    lines.push(item.description);
    lines.push('');
    if (item.statusLine) {
      lines.push(item.statusLine);
      lines.push('');
    }
    if (item.buttons.length > 0) {
      lines.push(
        `<p>${item.buttons
          .map((btn, idx) => buttonLink(btn.href, iAssets.buttons[idx], btn.label))
          .join(' ')}</p>`,
      );
      lines.push('');
    }
  }

  lines.push(`> ${initData.independenceDisclaimer}`);
  lines.push('');

  lines.push(`<a id="${secStack.id}"></a>`);
  lines.push(
    `<p>${imgTag(a.sectionHeaders[secStack.id], `${secStack.index} // ${secStack.title}`, 'width="960"')}</p>`,
  );
  lines.push('');

  for (const group of profileData.toolkitGroups) {
    lines.push(
      `<p>${imgTag(a.subgroupHeaders[group.id], `${group.index} · ${group.title[lang]}`, 'width="960"')}</p>`,
    );
    lines.push(
      `<p>${group.items
        .map((item) => {
          const tile = assets.toolkit[item.id];
          return imgTag(tile.rel, item.label, `width="${tile.width}" height="${tile.height}"`);
        })
        .join(' ')}</p>`,
    );
    if (group.note) {
      lines.push('');
      lines.push(`*${group.note[lang]}*`);
    }
    if (group.tags) {
      lines.push('');
      lines.push(`**${group.tags[lang]}**`);
    }
    lines.push('');
  }

  lines.push(`<details open>`);
  lines.push(`<summary>${loc.credentials.summary}</summary>`);
  lines.push('');
  for (const cred of loc.credentials.items) {
    lines.push(`- ${cred}`);
  }
  lines.push('');
  lines.push(
    `[${loc.credentials.iconsLinkLabel}](docs/ICONS.md) · [${loc.credentials.designLinkLabel}](docs/PROFILE_DESIGN.md)`,
  );
  lines.push('');
  lines.push(`</details>`);
  lines.push('');

  lines.push(`<a id="${secFocus.id}"></a>`);
  lines.push(
    `<p>${imgTag(a.sectionHeaders[secFocus.id], `${secFocus.index} // ${secFocus.title}`, 'width="960"')}</p>`,
  );
  lines.push('');
  lines.push(`<details open>`);
  lines.push(`<summary>${loc.focus.summary}</summary>`);
  lines.push('');
  lines.push('```text');
  lines.push(loc.focus.tree);
  lines.push('```');
  lines.push('');
  lines.push(`</details>`);
  lines.push('');
  lines.push(loc.focus.reposLine);
  lines.push('');

  lines.push(`<a id="${secContact.id}"></a>`);
  lines.push(
    `<p>${imgTag(a.sectionHeaders[secContact.id], `${secContact.index} // ${secContact.title}`, 'width="960"')}</p>`,
  );
  lines.push('');
  lines.push(loc.contact.lead);
  lines.push('');
  lines.push(
    `<p>${loc.contact.buttons
      .map((btn, idx) => buttonLink(btn.href, a.contactButtons[idx], btn.label))
      .join(' ')}</p>`,
  );
  lines.push('');
  lines.push(loc.contact.plainTextLine);
  lines.push('');

  lines.push(`<p align="center">${imgTag(a.footer, loc.footer.alt, 'width="960"')}</p>`);
  lines.push(
    `<p align="center"><a href="${assets[lang].static.heroDesktop}">${loc.footer.staticHeroLabel}</a> · <a href="${assets[lang].static.footer}">${loc.footer.staticFooterLabel}</a></p>`,
  );
  lines.push('');

  return lines.join('\n');
}

export function buildAll() {
  cleanupPreviousManifest();
  const writer = createAssetWriter();

  const toolkit = {};
  for (const group of profileData.toolkitGroups) {
    for (const item of group.items) {
      const sanitizedIcon = loadSanitizedIcon(item);
      const tile = renderToolkitTile({
        id: item.id,
        label: item.label,
        accent: item.accent,
        sanitizedIcon,
      });
      const rel = writer.write('toolkit', item.id, tile.svg, true);
      toolkit[item.id] = { rel, width: tile.width, height: tile.height };
    }
  }

  const assets = { toolkit, en: {}, pt: {} };

  for (const lang of ['en', 'pt']) {
    const loc = profileData.locales[lang];
    const initData = profileData.initiatives[lang];

    const subgroupHeaders = {};
    for (const group of profileData.toolkitGroups) {
      const svg = renderSubgroupHeader({ index: group.index, title: group.title[lang] });
      subgroupHeaders[group.id] = writer.write('sections', `sub-${group.id}-${lang}`, svg, true);
    }

    for (const isStatic of [false, true]) {
      const modeKey = isStatic ? 'static' : 'animated';
      const animated = !isStatic;

      const heroDesktop = writer.write(
        'hero',
        `hero-${lang}`,
        renderHeroDesktop(loc.hero, animated),
        isStatic,
      );
      const heroMobile = writer.write(
        'hero',
        `hero-${lang}-mobile`,
        renderHeroMobile(loc.hero, animated),
        isStatic,
      );
      const footer = writer.write(
        'footer',
        `footer-${lang}`,
        renderFooter(loc.footer, animated),
        isStatic,
      );

      const controls = {
        en: buildButtonAsset(
          writer,
          `lang-en-${lang}`,
          {
            label: loc.controls.enLabel,
            variant: lang === 'en' ? 'primary-ivory' : 'neutral',
            animated: false,
            arrow: false,
          },
          true,
        ),
        pt: buildButtonAsset(
          writer,
          `lang-pt-${lang}`,
          {
            label: loc.controls.ptLabel,
            variant: lang === 'pt' ? 'primary-ivory' : 'neutral',
            animated: false,
            arrow: false,
          },
          true,
        ),
        motion: buildButtonAsset(
          writer,
          `motion-${modeKey}-${lang}`,
          {
            label: isStatic ? loc.controls.toAnimatedLabel : loc.controls.toStaticLabel,
            variant: 'neutral',
            animated: false,
            arrow: false,
          },
          true,
        ),
      };

      const sectionHeaders = {};
      const navButtons = [];
      loc.sections.forEach((sec, idx) => {
        const secSvg = renderSectionHeader({
          id: sec.id,
          index: sec.index,
          title: sec.title,
          tag: sec.tag,
          animated,
        });
        sectionHeaders[sec.id] = writer.write('sections', `sec-${sec.id}-${lang}`, secSvg, isStatic);
        navButtons.push(
          buildButtonAsset(
            writer,
            `nav-${idx}-${lang}`,
            {
              label: sec.navLabel,
              variant: 'neutral',
              animated,
              arrow: true,
              delay: Number((-(idx * 1.1)).toFixed(1)),
            },
            isStatic,
          ),
        );
      });

      const projects = {};
      for (const proj of loc.projects) {
        const bannerSvg = renderShowcaseBanner(proj.bannerKind, proj.banner, animated);
        const banner = writer.write('projects', `${proj.id}-${lang}`, bannerSvg, isStatic);
        const buttons = proj.buttons.map((btn, idx) =>
          buildButtonAsset(
            writer,
            `${btn.id}-${lang}`,
            {
              label: btn.label,
              variant: btn.variant,
              animated,
              arrow: true,
              delay: Number((-(0.5 + idx * 1.3)).toFixed(1)),
            },
            isStatic,
          ),
        );
        projects[proj.id] = { banner, buttons };
      }

      const initiatives = {};
      for (const item of initData.items) {
        const bannerSvg = renderShowcaseBanner(item.id, item.banner, animated);
        const banner = writer.write('projects', `${item.id}-${lang}`, bannerSvg, isStatic);
        const buttons = item.buttons.map((btn, idx) =>
          buildButtonAsset(
            writer,
            `${btn.id}-${lang}`,
            {
              label: btn.label,
              variant: btn.variant,
              animated,
              arrow: true,
              delay: Number((-(0.6 + idx * 1.3)).toFixed(1)),
            },
            isStatic,
          ),
        );
        initiatives[item.id] = { banner, buttons };
      }

      const contactButtons = loc.contact.buttons.map((btn, idx) =>
        buildButtonAsset(
          writer,
          `${btn.id}-${lang}`,
          {
            label: btn.label,
            variant: btn.variant,
            animated,
            arrow: true,
            delay: Number((-(0.4 + idx * 1.0)).toFixed(1)),
          },
          isStatic,
        ),
      );

      assets[lang][modeKey] = {
        heroDesktop,
        heroMobile,
        footer,
        controls,
        sectionHeaders,
        subgroupHeaders,
        navButtons,
        projects,
        initiatives,
        contactButtons,
      };
    }
  }

  fs.writeFileSync(path.join(ROOT_DIR, 'README.md'), buildReadme('en', false, assets), 'utf8');
  fs.writeFileSync(path.join(ROOT_DIR, 'README.pt.md'), buildReadme('pt', false, assets), 'utf8');
  fs.writeFileSync(path.join(ROOT_DIR, 'README.static.md'), buildReadme('en', true, assets), 'utf8');
  fs.writeFileSync(
    path.join(ROOT_DIR, 'README.pt.static.md'),
    buildReadme('pt', true, assets),
    'utf8',
  );

  const files = writer.files();
  fs.writeFileSync(
    MANIFEST_PATH,
    JSON.stringify({ generator: 'scripts/build.mjs', count: files.length, files }, null, 2) + '\n',
    'utf8',
  );

  return { generatedAssets: files.length };
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isCli) {
  const res = buildAll();
  console.log(`Built 4 READMEs and ${res.generatedAssets} hashed SVGs.`);
}
