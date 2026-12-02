import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  extractAnchors,
  slugifyGithubHeading,
  validateProfile,
  validateSvgContent,
} from '../scripts/validate.mjs';

function makeStaticSvg(title, desc, body = '<rect width="100" height="40" fill="#06070a"/>') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40"><title>${title}</title><desc>${desc}</desc>${body}</svg>`;
}

function makeAnimatedSvg(title, desc) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40"><title>${title}</title><desc>${desc}</desc><style>@keyframes p{0%{opacity:1}100%{opacity:.5}}</style><rect width="100" height="40" fill="#06070a"/></svg>`;
}

function createMinimalValidFixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'magalz-validate-'));
  const heroDir = path.join(dir, 'assets', 'profile', 'hero');
  fs.mkdirSync(heroDir, { recursive: true });

  fs.writeFileSync(
    path.join(heroDir, 'hero-en-a1b2c3d4.svg'),
    makeAnimatedSvg('Hero EN', 'Animated EN hero'),
    'utf8',
  );
  fs.writeFileSync(
    path.join(heroDir, 'hero-pt-a1b2c3d4.svg'),
    makeAnimatedSvg('Hero PT', 'Animated PT hero'),
    'utf8',
  );
  fs.writeFileSync(
    path.join(heroDir, 'hero-en-b2c3d4e5-static.svg'),
    makeStaticSvg('Hero EN Static', 'Static EN hero'),
    'utf8',
  );
  fs.writeFileSync(
    path.join(heroDir, 'hero-pt-b2c3d4e5-static.svg'),
    makeStaticSvg('Hero PT Static', 'Static PT hero'),
    'utf8',
  );

  const introWords = Array.from({ length: 52 }, (_, i) => `word${i}`).join(' ');
  const projWords = Array.from({ length: 30 }, (_, i) => `desc${i}`).join(' ');

  const buildDoc = (lang, isStatic) => {
    const heroFile = isStatic
      ? `assets/profile/hero/hero-${lang}-b2c3d4e5-static.svg`
      : `assets/profile/hero/hero-${lang}-a1b2c3d4.svg`;
    const langLinks = isStatic
      ? `<a href="README.static.md">EN</a> <a href="README.pt.static.md">PT</a>`
      : `<a href="README.md">EN</a> <a href="README.pt.md">PT</a>`;
    return [
      `<!-- ignis:languages:start -->`,
      `<p align="right">${langLinks}</p>`,
      `<!-- ignis:languages:end -->`,
      `<p><img src="${heroFile}" alt="Hero banner" /></p>`,
      `<!-- ignis:intro:start -->`,
      introWords,
      `<!-- ignis:intro:end -->`,
      `<p><a href="#projects">Projects</a></p>`,
      `<a id="projects"></a>`,
      `<!-- ignis:project-desc:ignis-swarm:start -->`,
      projWords,
      `<!-- ignis:project-desc:ignis-swarm:end -->`,
      `<!-- ignis:project-desc:borealis:start -->`,
      projWords,
      `<!-- ignis:project-desc:borealis:end -->`,
      `<p><a href="https://github.com/magalz/ignis-swarm">Code</a></p>`,
      `<details><summary>More</summary><p>Details</p></details>`,
    ].join('\n');
  };

  fs.writeFileSync(path.join(dir, 'README.md'), buildDoc('en', false), 'utf8');
  fs.writeFileSync(path.join(dir, 'README.pt.md'), buildDoc('pt', false), 'utf8');
  fs.writeFileSync(path.join(dir, 'README.static.md'), buildDoc('en', true), 'utf8');
  fs.writeFileSync(path.join(dir, 'README.pt.static.md'), buildDoc('pt', true), 'utf8');

  return dir;
}

test('slugifyGithubHeading handles em-dash, slash, spaces, and PT diacritics', () => {
  assert.equal(
    slugifyGithubHeading('Independent Initiatives — IgnisDev'),
    'independent-initiatives--ignisdev',
  );
  assert.equal(
    slugifyGithubHeading('Iniciativas Independentes — IgnisDev'),
    'iniciativas-independentes--ignisdev',
  );
  assert.equal(slugifyGithubHeading('01 / Ignis Swarm'), '01--ignis-swarm');
  assert.equal(slugifyGithubHeading('Projetos Open Source'), 'projetos-open-source');
  assert.equal(slugifyGithubHeading('Stack & Ecossistema'), 'stack--ecossistema');
});

test('extractAnchors supports both Markdown headings and HTML <a id> targets', () => {
  const anchors = extractAnchors([
    '<a id="open-source-projects"></a>',
    '<a name="custom-target"></a>',
    '## Independent Initiatives — IgnisDev',
  ].join('\n'));
  assert.equal(anchors.has('open-source-projects'), true);
  assert.equal(anchors.has('custom-target'), true);
  assert.equal(anchors.has('independent-initiatives--ignisdev'), true);
});

test('minimal valid fixture passes cleanly', async () => {
  const dir = createMinimalValidFixture();
  try {
    const res = await validateProfile(dir, {
      profileData: {
        initiatives: {
          en: {
            operationalCopy: ['Controlled snapshot testing designed to reduce operational risk.'],
            independenceDisclaimer: 'Never endorsed by KPMG; no services to Restricted Entities.',
          },
          pt: {
            operationalCopy: ['Testes em snapshots controlados desenhados para evitar danos permanentes.'],
            independenceDisclaimer: 'Nunca endossado pela KPMG; sem serviços a Restricted Entities.',
          },
        },
      },
    });
    assert.equal(res.ok, true, res.errors.join('\n'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects broken internal #anchor', async () => {
  const dir = createMinimalValidFixture();
  try {
    const readmePath = path.join(dir, 'README.md');
    fs.appendFileSync(readmePath, '\n<a href="#does-not-exist">Broken</a>\n', 'utf8');
    const res = await validateProfile(dir);
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.includes('Broken internal anchor "#does-not-exist"')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects animated SVG referenced from README.static.md', async () => {
  const dir = createMinimalValidFixture();
  try {
    const staticReadme = path.join(dir, 'README.static.md');
    const updated = fs
      .readFileSync(staticReadme, 'utf8')
      .replace('hero-en-b2c3d4e5-static.svg', 'hero-en-a1b2c3d4.svg');
    fs.writeFileSync(staticReadme, updated, 'utf8');
    const res = await validateProfile(dir);
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.includes('must not contain @keyframes')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects generic phone and messaging privacy leaks', async () => {
  const dir = createMinimalValidFixture();
  try {
    const syntheticNumber = ['+55', ' (11) ', '9', '0000', '-', '0000'].join('');
    const messagingHost = ['https://', 'wa', '.me/5511900000000'].join('');
    fs.appendFileSync(
      path.join(dir, 'README.md'),
      `\nContact: ${syntheticNumber} ${messagingHost}\n`,
      'utf8',
    );
    const res = await validateProfile(dir);
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.includes('phone number pattern')));
    assert.ok(res.errors.some((e) => e.includes('messaging link/handle')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects <img> with missing alt text', async () => {
  const dir = createMinimalValidFixture();
  try {
    const readmePath = path.join(dir, 'README.md');
    const updated = fs
      .readFileSync(readmePath, 'utf8')
      .replace('alt="Hero banner"', 'alt=""');
    fs.writeFileSync(readmePath, updated, 'utf8');
    const res = await validateProfile(dir);
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.includes('missing non-empty alt text')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects <script> and external href in SVG while permitting xmlns and xmlns:xlink', () => {
  const cleanSvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10 10"><title>T</title><desc>D</desc><rect width="10" height="10"/></svg>`;
  assert.deepEqual(
    validateSvgContent(cleanSvg, 'clean.svg', { requireTitleDesc: true }),
    [],
  );

  const badScript = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><title>T</title><desc>D</desc><script>alert(1)</script></svg>`;
  const scriptErrs = validateSvgContent(badScript, 'bad.svg', { requireTitleDesc: true });
  assert.ok(scriptErrs.some((e) => e.includes('Disallowed <script>')));

  const badHref = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><title>T</title><desc>D</desc><a href="https://evil.example"><rect width="10" height="10"/></a></svg>`;
  const hrefErrs = validateSvgContent(badHref, 'href.svg', { requireTitleDesc: true });
  assert.ok(hrefErrs.some((e) => e.includes('Disallowed external http(s) URL')));
});

test('rejects EN/PT parity mismatch', async () => {
  const dir = createMinimalValidFixture();
  try {
    fs.appendFileSync(
      path.join(dir, 'README.md'),
      '\n<a href="https://example.org/only-in-en">Extra</a>\n',
      'utf8',
    );
    const res = await validateProfile(dir);
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.includes('Parity mismatch (README.md vs README.pt.md)')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects forbidden absolute word in IgnisDev operationalCopy while allowing disclaimer exclusions', async () => {
  const dir = createMinimalValidFixture();
  try {
    const res = await validateProfile(dir, {
      profileData: {
        initiatives: {
          en: {
            operationalCopy: ['We always guarantee 100% zero downtime.'],
            independenceDisclaimer: 'Never endorsed by KPMG.',
          },
          pt: {
            operationalCopy: ['Processo desenhado para evitar danos permanentes.'],
            independenceDisclaimer: 'Nunca endossado pela KPMG.',
          },
        },
      },
    });
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.includes('Forbidden absolute operational claim')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('built repository passes validateProfile when generated READMEs exist', async () => {
  const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
  if (!fs.existsSync(path.join(repoRoot, 'README.static.md'))) {
    return;
  }
  const res = await validateProfile(repoRoot);
  assert.equal(res.ok, true, res.errors.join('\n'));
});
