import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const README_FILES = [
  'README.md',
  'README.pt.md',
  'README.static.md',
  'README.pt.static.md',
];

const STATIC_READMES = new Set(['README.static.md', 'README.pt.static.md']);

const MAX_DISPLAYED_BYTES_PER_README = 500 * 1024;
const MAX_TOTAL_ASSETS_BYTES = 900 * 1024;

const FORBIDDEN_ABSOLUTE_RE =
  /\b(?:never|always|guaranteed|definitely|certainly|jamais|nunca|sempre|garantido|absolut\w*|integralmente|totalmente)\b|100%/i;

const MESSAGING_LEAK_RE = new RegExp(
  'wa\\.me|signal\\.me|whats' + 'app',
  'i',
);

const PHONE_LEAK_RE =
  /(?:\+55[\s\-()]*)?(?:\(?\d{2}\)?[\s\-()]+)9\d{4}[\s\-]\d{4}|\+55\d{10,11}/;

const CREDENTIAL_LEAK_RE = new RegExp(
  'gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9_-]{20,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----',
);

export function slugifyGithubHeading(text) {
  const cleaned = String(text)
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_~]/g, '')
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase();
  return cleaned
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s/g, '-');
}

export function extractAnchors(markdown) {
  const anchors = new Set();
  const counts = new Map();
  let inFence = false;

  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const headingMatch = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (headingMatch) {
      const base = slugifyGithubHeading(headingMatch[1]);
      if (base) {
        const seen = counts.get(base) || 0;
        const slug = seen === 0 ? base : `${base}-${seen}`;
        counts.set(base, seen + 1);
        anchors.add(slug);
      }
    }

    const htmlAnchorRe = /<a\b[^>]*\b(?:id|name)=["']([^"']+)["'][^>]*>/gi;
    let m;
    while ((m = htmlAnchorRe.exec(line)) !== null) {
      const rawId = m[1].trim().replace(/^user-content-/i, '');
      if (rawId) anchors.add(rawId.toLowerCase());
    }
  }

  return anchors;
}

function stripMarkdownForWordCount(segment) {
  return segment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function countWords(text) {
  const normalized = stripMarkdownForWordCount(text);
  if (!normalized) return 0;
  return normalized.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

function extractMarkedSegment(markdown, markerName) {
  const startToken = `<!-- ignis:${markerName}:start -->`;
  const endToken = `<!-- ignis:${markerName}:end -->`;
  const startIdx = markdown.indexOf(startToken);
  if (startIdx === -1) return null;
  const endIdx = markdown.indexOf(endToken, startIdx + startToken.length);
  if (endIdx === -1) return null;
  return markdown.slice(startIdx + startToken.length, endIdx);
}

function countTagBalance(xml, tagName) {
  const openRe = new RegExp(`<${tagName}(?:\\s[^>]*)?>`, 'gi');
  const selfClosingRe = new RegExp(`<${tagName}(?:\\s[^>]*)?/>`, 'gi');
  const closeRe = new RegExp(`</${tagName}\\s*>`, 'gi');
  const opens = (xml.match(openRe) || []).length - (xml.match(selfClosingRe) || []).length;
  const closes = (xml.match(closeRe) || []).length;
  return { opens, closes };
}

export function validateSvgContent(svg, fileLabel, options = {}) {
  const { requireTitleDesc = false, forbidMotion = false } = options;
  const errors = [];

  const withoutProlog = svg
    .replace(/^\uFEFF/, '')
    .replace(/^(?:\s*(?:<\?xml[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>))*\s*/i, '')
    .trim();

  if (!withoutProlog.startsWith('<svg') || !withoutProlog.endsWith('</svg>')) {
    errors.push(`${fileLabel}: SVG must start with <svg> and end with </svg>.`);
  }

  if (!/\bviewBox\s*=\s*["'][^"']+["']/i.test(withoutProlog)) {
    errors.push(`${fileLabel}: SVG is missing a viewBox attribute.`);
  }

  for (const tag of ['svg', 'g', 'defs', 'style']) {
    const { opens, closes } = countTagBalance(withoutProlog, tag);
    if (opens !== closes) {
      errors.push(`${fileLabel}: Unbalanced <${tag}> tags (open=${opens}, close=${closes}).`);
    }
  }

  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(withoutProlog)) {
    errors.push(`${fileLabel}: Contains unescaped raw ampersand (&).`);
  }

  if (/<script\b/i.test(withoutProlog)) {
    errors.push(`${fileLabel}: Disallowed <script> element in SVG.`);
  }
  if (/<foreignObject\b/i.test(withoutProlog)) {
    errors.push(`${fileLabel}: Disallowed <foreignObject> element in SVG.`);
  }
  if (/@import\b/i.test(withoutProlog)) {
    errors.push(`${fileLabel}: Disallowed CSS @import in SVG.`);
  }
  if (/\bon[a-z]+\s*=/i.test(withoutProlog)) {
    errors.push(`${fileLabel}: Disallowed inline event handler in SVG.`);
  }

  const externalAttrRe = /\b(?:href|xlink:href|src)\s*=\s*["']\s*https?:\/\//i;
  if (externalAttrRe.test(withoutProlog)) {
    errors.push(`${fileLabel}: Disallowed external http(s) URL in href/src attribute.`);
  }
  if (/url\(\s*['"]?\s*https?:\/\//i.test(withoutProlog)) {
    errors.push(`${fileLabel}: Disallowed external http(s) URL in CSS url(...).`);
  }

  if (requireTitleDesc) {
    const hasTitle = /<title\b[^>]*>[^<]+<\/title>/i.test(withoutProlog);
    const hasDesc = /<desc\b[^>]*>[^<]+<\/desc>/i.test(withoutProlog);
    if (!hasTitle || !hasDesc) {
      errors.push(`${fileLabel}: Generated SVG must include non-empty <title> and <desc>.`);
    }
  }

  if (forbidMotion) {
    if (/@keyframes\b|<animate\b|<animateTransform\b/i.test(withoutProlog)) {
      errors.push(`${fileLabel}: Static SVG must not contain @keyframes, <animate>, or <animateTransform>.`);
    }
  }

  return errors;
}

function normalizeImageForParity(imgPath) {
  return imgPath
    .replace(/-(?:en|pt)(?=(?:-mobile)?-[0-9a-f]{8}(?:-static)?\.svg$)/i, '-LANG')
    .replace(/-[0-9a-f]{8}(?=(?:-static)?\.svg$)/i, '-HASH');
}

function collectFilesRecursive(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFilesRecursive(full, predicate, out);
    } else if (predicate(full, entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function extractImageTags(markdown) {
  const results = [];
  const re = /<img\b[^>]*>/gi;
  let m;
  while ((m = re.exec(markdown)) !== null) {
    const tag = m[0];
    const src = tag.match(/\bsrc=["']([^"']+)["']/i)?.[1] || '';
    const alt = tag.match(/\balt=["']([^"']*)["']/i)?.[1];
    results.push({ tag, src, alt });
  }
  return results;
}

function extractSrcsetPaths(markdown) {
  const paths = [];
  const re = /\bsrcset=["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(markdown)) !== null) {
    for (const part of m[1].split(',')) {
      const candidate = part.trim().split(/\s+/)[0];
      if (candidate) paths.push(candidate);
    }
  }
  return paths;
}

function extractHrefs(markdown) {
  const hrefs = [];
  const htmlRe = /\bhref=["']([^"']+)["']/gi;
  let m;
  while ((m = htmlRe.exec(markdown)) !== null) {
    hrefs.push(m[1]);
  }
  const mdRe = /(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  while ((m = mdRe.exec(markdown)) !== null) {
    hrefs.push(m[1]);
  }
  return hrefs;
}

function isLocalTarget(target) {
  return (
    target &&
    !target.startsWith('#') &&
    !/^(?:https?:|mailto:|tel:|data:)/i.test(target)
  );
}

export async function validateProfile(rootDir, options = {}) {
  const errors = [];
  const stats = {
    readmesChecked: 0,
    svgsChecked: 0,
    totalAssetsBytes: 0,
    displayedBytesByReadme: {},
  };

  const parsedReadmes = new Map();

  for (const fname of README_FILES) {
    const full = path.join(rootDir, fname);
    if (!fs.existsSync(full)) {
      errors.push(`Missing required file: ${fname}`);
      continue;
    }
    const content = fs.readFileSync(full, 'utf8');
    stats.readmesChecked += 1;
    const isStatic = STATIC_READMES.has(fname);

    const fenceCount = (content.match(/^\s*```/gm) || []).length;
    if (fenceCount % 2 !== 0) {
      errors.push(`${fname}: Unbalanced code fences (count=${fenceCount}).`);
    }

    const detailsBalance = countTagBalance(content, 'details');
    if (detailsBalance.opens !== detailsBalance.closes) {
      errors.push(
        `${fname}: Unbalanced <details> tags (open=${detailsBalance.opens}, close=${detailsBalance.closes}).`,
      );
    }

    if (/<(?:script|style|iframe)\b|\bon[a-z]+\s*=/i.test(content)) {
      errors.push(`${fname}: Disallowed executable HTML (<script>, <style>, <iframe>, or on*=).`);
    }

    const anchors = extractAnchors(content);
    const imgTags = extractImageTags(content);
    const srcsetPaths = extractSrcsetPaths(content);
    const hrefs = extractHrefs(content);

    const referencedAssets = new Set();
    const normalizedImages = [];

    for (const img of imgTags) {
      if (img.alt === undefined || img.alt.trim().length === 0) {
        errors.push(`${fname}: <img> missing non-empty alt text (${img.src || img.tag}).`);
      }
      if (isLocalTarget(img.src)) {
        const cleanPath = img.src.split(/[?#]/)[0];
        const targetAbs = path.join(rootDir, cleanPath);
        if (!fs.existsSync(targetAbs)) {
          errors.push(`${fname}: Broken local image path "${img.src}".`);
        } else {
          referencedAssets.add(cleanPath);
          if (isStatic && cleanPath.endsWith('.svg')) {
            const svgTxt = fs.readFileSync(targetAbs, 'utf8');
            const staticErrs = validateSvgContent(svgTxt, `${fname} -> ${cleanPath}`, {
              requireTitleDesc: false,
              forbidMotion: true,
            });
            errors.push(...staticErrs);
          }
        }
        normalizedImages.push(normalizeImageForParity(cleanPath));
      }
    }

    for (const sp of srcsetPaths) {
      if (!isLocalTarget(sp)) continue;
      const cleanPath = sp.split(/[?#]/)[0];
      const targetAbs = path.join(rootDir, cleanPath);
      if (!fs.existsSync(targetAbs)) {
        errors.push(`${fname}: Broken local srcset path "${sp}".`);
      } else {
        referencedAssets.add(cleanPath);
        if (isStatic && cleanPath.endsWith('.svg')) {
          const svgTxt = fs.readFileSync(targetAbs, 'utf8');
          errors.push(
            ...validateSvgContent(svgTxt, `${fname} -> ${cleanPath}`, {
              requireTitleDesc: false,
              forbidMotion: true,
            }),
          );
        }
      }
      normalizedImages.push(normalizeImageForParity(cleanPath));
    }

    const externalUrls = new Set();
    for (const href of hrefs) {
      if (href.startsWith('#')) {
        const targetId = href.slice(1).toLowerCase();
        if (!anchors.has(targetId)) {
          errors.push(`${fname}: Broken internal anchor "${href}".`);
        }
      } else if (/^(?:https?:|mailto:)/i.test(href)) {
        externalUrls.add(href);
      } else if (isLocalTarget(href)) {
        const cleanPath = href.split(/[?#]/)[0];
        const targetAbs = path.join(rootDir, cleanPath);
        if (!fs.existsSync(targetAbs)) {
          errors.push(`${fname}: Broken local link target "${href}".`);
        }
      }
    }

    if (isStatic) {
      const langSegment = extractMarkedSegment(content, 'languages');
      if (langSegment) {
        const langHrefs = extractHrefs(langSegment);
        const expected = new Set(['README.static.md', 'README.pt.static.md']);
        for (const lh of langHrefs) {
          if (!expected.has(lh)) {
            errors.push(`${fname}: Static language switcher must stay in static mode (found "${lh}").`);
          }
        }
      }
    }

    let displayedBytes = 0;
    for (const rel of referencedAssets) {
      const abs = path.join(rootDir, rel);
      if (fs.existsSync(abs)) {
        displayedBytes += fs.statSync(abs).size;
      }
    }
    stats.displayedBytesByReadme[fname] = displayedBytes;
    if (displayedBytes >= MAX_DISPLAYED_BYTES_PER_README) {
      errors.push(
        `${fname}: Displayed image budget exceeded (${displayedBytes} >= ${MAX_DISPLAYED_BYTES_PER_README} bytes).`,
      );
    }

    const introSeg = extractMarkedSegment(content, 'intro');
    if (introSeg !== null) {
      const words = countWords(introSeg);
      if (words < 45 || words > 75) {
        errors.push(`${fname}: Intro word count out of range (got ${words}, expected 45-75).`);
      }
    }

    for (const projId of ['ignis-swarm', 'borealis']) {
      const projSeg = extractMarkedSegment(content, `project-desc:${projId}`);
      if (projSeg !== null) {
        const words = countWords(projSeg);
        if (words < 25 || words > 45) {
          errors.push(
            `${fname}: Project description "${projId}" word count out of range (got ${words}, expected 25-45).`,
          );
        }
      }
    }

    parsedReadmes.set(fname, { normalizedImages, externalUrls });
  }

  const parityPairs = [
    ['README.md', 'README.pt.md'],
    ['README.static.md', 'README.pt.static.md'],
  ];
  for (const [a, b] of parityPairs) {
    const pa = parsedReadmes.get(a);
    const pb = parsedReadmes.get(b);
    if (!pa || !pb) continue;

    const extA = [...pa.externalUrls].sort();
    const extB = [...pb.externalUrls].sort();
    if (JSON.stringify(extA) !== JSON.stringify(extB)) {
      errors.push(`Parity mismatch (${a} vs ${b}): external URLs differ.`);
    }

    const imgsA = pa.normalizedImages;
    const imgsB = pb.normalizedImages;
    if (JSON.stringify(imgsA) !== JSON.stringify(imgsB)) {
      errors.push(`Parity mismatch (${a} vs ${b}): normalized image lists differ.`);
    }
  }

  const assetsRoot = path.join(rootDir, 'assets', 'profile');
  if (fs.existsSync(assetsRoot)) {
    const allAssetFiles = collectFilesRecursive(assetsRoot, () => true);
    for (const abs of allAssetFiles) {
      const rel = path.relative(rootDir, abs).replace(/\\/g, '/');
      stats.totalAssetsBytes += fs.statSync(abs).size;

      if (!rel.endsWith('.svg')) continue;
      stats.svgsChecked += 1;

      const isVendoredIcon = rel.startsWith('assets/profile/icons/');
      const isStaticSvg = rel.endsWith('-static.svg');
      const svgContent = fs.readFileSync(abs, 'utf8');

      errors.push(
        ...validateSvgContent(svgContent, rel, {
          requireTitleDesc: !isVendoredIcon,
          forbidMotion: isVendoredIcon || isStaticSvg,
        }),
      );

      if (!isVendoredIcon && !/-[0-9a-f]{8}(?:-static)?\.svg$/.test(rel)) {
        errors.push(`${rel}: Generated SVG filename must carry an 8-char content hash.`);
      }
    }

    if (stats.totalAssetsBytes >= MAX_TOTAL_ASSETS_BYTES) {
      errors.push(
        `Total asset budget exceeded (${stats.totalAssetsBytes} >= ${MAX_TOTAL_ASSETS_BYTES} bytes).`,
      );
    }
  }

  let profileData = options.profileData || null;
  const profileDataPath = path.join(rootDir, 'scripts', 'profile-data.mjs');
  if (!profileData && fs.existsSync(profileDataPath)) {
    const mod = await import(`${pathToFileURL(profileDataPath).href}?t=${Date.now()}`);
    profileData = mod.profileData || mod.default || null;
  }

  if (profileData?.initiatives) {
    for (const lang of ['en', 'pt']) {
      const block = profileData.initiatives[lang];
      const texts = Array.isArray(block?.operationalCopy)
        ? block.operationalCopy
        : typeof block?.operationalCopy === 'string'
          ? [block.operationalCopy]
          : [];
      for (const copyText of texts) {
        const match = copyText.match(FORBIDDEN_ABSOLUTE_RE);
        if (match) {
          errors.push(
            `profile-data.mjs: Forbidden absolute operational claim "${match[0]}" in initiatives.${lang}.operationalCopy.`,
          );
        }
      }
    }
  }

  const scanExtensions = new Set(['.md', '.mjs', '.svg', '.json']);
  const scannedFiles = collectFilesRecursive(rootDir, (full) =>
    scanExtensions.has(path.extname(full).toLowerCase()),
  );

  for (const abs of scannedFiles) {
    const rel = path.relative(rootDir, abs).replace(/\\/g, '/');
    const content = fs.readFileSync(abs, 'utf8');
    if (MESSAGING_LEAK_RE.test(content)) {
      errors.push(`${rel}: Privacy leak detected (disallowed messaging link/handle).`);
    }
    if (PHONE_LEAK_RE.test(content)) {
      errors.push(`${rel}: Privacy leak detected (phone number pattern).`);
    }
    if (CREDENTIAL_LEAK_RE.test(content)) {
      errors.push(`${rel}: Potential secret or credential pattern detected.`);
    }
  }

  return { ok: errors.length === 0, errors, stats };
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isCli) {
  const rootDir = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
  const result = await validateProfile(rootDir);
  if (result.ok) {
    console.log(
      `PASS: ${result.stats.readmesChecked} READMEs, ${result.stats.svgsChecked} SVGs, ${Math.round(result.stats.totalAssetsBytes / 1024)} KB total assets.`,
    );
    process.exit(0);
  } else {
    console.error(`FAIL (${result.errors.length} issues):`);
    for (const err of result.errors) {
      console.error(`- ${err}`);
    }
    process.exit(1);
  }
}
