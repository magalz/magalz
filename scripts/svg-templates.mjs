import crypto from 'node:crypto';

const FONT_MONO = "'Cascadia Code','JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace";
const FONT_SANS = "'Segoe UI','Inter',system-ui,-apple-system,sans-serif";

export function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function shortHash(content) {
  return crypto.createHash('sha256').update(content, 'utf8').digest('hex').slice(0, 8);
}

export function sanitizeVendoredIcon(rawSvg, iconId, options = {}) {
  const { tint = null, replaceDark = null } = options;
  const cleaned = rawSvg
    .replace(/^\uFEFF/, '')
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<!DOCTYPE[^>]*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject\b[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<title\b[\s\S]*?<\/title>/gi, '')
    .replace(/<desc\b[\s\S]*?<\/desc>/gi, '')
    .replace(/\bon[a-z]+\s*=\s*["'][^"']*["']/gi, '')
    .trim();

  const openTagMatch = cleaned.match(/<svg\b([^>]*)>/i);
  if (!openTagMatch) {
    throw new Error(`Vendored icon "${iconId}" is missing root <svg> element.`);
  }
  const openAttrs = openTagMatch[1];
  const viewBox =
    openAttrs.match(/\bviewBox\s*=\s*["']([^"']+)["']/i)?.[1] || '0 0 128 128';

  const closeIdx = cleaned.lastIndexOf('</svg>');
  let inner = cleaned
    .slice(openTagMatch.index + openTagMatch[0].length, closeIdx === -1 ? undefined : closeIdx)
    .trim();

  const prefix = `ic-${iconId}-`;
  const declaredIds = new Set();
  inner.replace(/\bid\s*=\s*["']([^"']+)["']/gi, (_, idVal) => {
    declaredIds.add(idVal);
    return _;
  });

  for (const oldId of declaredIds) {
    const escapedOld = oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const newId = `${prefix}${oldId}`;
    inner = inner
      .replace(new RegExp(`\\bid=(["'])${escapedOld}\\1`, 'g'), `id="${newId}"`)
      .replace(new RegExp(`url\\(#${escapedOld}\\)`, 'g'), `url(#${newId})`)
      .replace(new RegExp(`href=(["'])#${escapedOld}\\1`, 'g'), `href="#${newId}"`);
  }

  if (replaceDark) {
    inner = inner
      .replace(/fill=["'](?:#181616|#252f3e|#000000|#000)["']/gi, `fill="${replaceDark}"`);
  }

  if (tint) {
    inner = inner
      .replace(/fill=["']currentColor["']/gi, `fill="${tint}"`)
      .replace(/stroke=["']currentColor["']/gi, `stroke="${tint}"`);
    inner = `<g fill="${tint}">${inner}</g>`;
  }

  inner = inner.replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');

  return { viewBox, inner };
}

function renderUmbrellaMark(x, y, scale, animated) {
  return [
    `<g transform="translate(${x}, ${y}) scale(${scale})">`,
    `<polygon points="16,2 30,16 16,30 2,16" fill="rgba(242,239,233,0.04)" stroke="#475166" stroke-width="1" stroke-linejoin="miter"/>`,
    `<polygon points="8,24 16,6 15,17" fill="rgba(242,239,233,0.16)" stroke="#F2EFE9" stroke-width="1.25" stroke-linejoin="miter"/>`,
    `<polygon points="24,8 16,26 17,15" fill="rgba(165,173,188,0.12)" stroke="#A5ADBC" stroke-width="1.25" stroke-linejoin="miter"/>`,
    `<line x1="16" y1="5" x2="16" y2="27" stroke="#F2EFE9" stroke-width="0.9" stroke-opacity="0.85"/>`,
    animated
      ? `<polygon class="anim-trace-a" points="8,24 16,6 15,17" fill="none" stroke="#F2EFE9" stroke-width="1.75" stroke-linejoin="miter"/>` +
        `<polygon class="anim-trace-b" points="24,8 16,26 17,15" fill="none" stroke="#F2EFE9" stroke-width="1.75" stroke-linejoin="miter"/>`
      : '',
    `</g>`,
  ].join('');
}

function renderIgnisSwarmMark(x, y, scale) {
  return [
    `<g transform="translate(${x}, ${y}) scale(${scale})" fill="none">`,
    `<rect x="52" y="52" width="408" height="408" rx="88" stroke="#FF2A3D" stroke-width="16"/>`,
    `<path d="M244 402 L198 380 L176 348 L170 296 L198 250 L204 226 L218 250 L214 274 L242 238 L252 198 L244 176 L284 218 L288 258 L278 286 L300 274 L314 246 L318 278 L336 312 L330 354 L302 384 L268 402 L292 346 L278 310 L256 326 L252 296 L222 336 L220 364 Z" stroke="#FF2A3D" stroke-width="14" stroke-linejoin="miter" stroke-miterlimit="6"/>`,
    `<polygon points="212,158 224,172 212,186 200,172" stroke="#FF2A3D" stroke-width="9" stroke-linejoin="miter"/>`,
    `<polygon points="248,144 256,162 238,158" stroke="#FF2A3D" stroke-width="9" stroke-linejoin="miter"/>`,
    `<polygon points="268,128 278,138 268,150" stroke="#FF2A3D" stroke-width="9" stroke-linejoin="miter"/>`,
    `<polygon points="292,166 302,182 292,198 282,182" stroke="#FF2A3D" stroke-width="9" stroke-linejoin="miter"/>`,
    `<circle cx="256" cy="108" r="10" fill="#FF2A3D"/>`,
    `</g>`,
  ].join('');
}

function renderIgnisSecMark(x, y, scale, animated) {
  return [
    `<g transform="translate(${x}, ${y}) scale(${scale})">`,
    `<polygon points="3,27 17,3 14.5,18" fill="rgba(217,38,56,0.34)" stroke="#EB3B4D" stroke-width="1.3" stroke-linejoin="miter"/>`,
    `<polygon points="29,5 15,29 17.5,14" fill="rgba(30,94,255,0.34)" stroke="#548CFF" stroke-width="1.3" stroke-linejoin="miter"/>`,
    `<line x1="17" y1="3" x2="15" y2="29" stroke="#F2EFE9" stroke-width="0.95" stroke-opacity="0.85"/>`,
    animated
      ? `<polygon class="anim-trace-b" points="3,27 17,3 14.5,18" fill="none" stroke="#68A0FF" stroke-width="1.85" stroke-linejoin="miter"/>` +
        `<polygon class="anim-trace-a" points="29,5 15,29 17.5,14" fill="none" stroke="#FF4D61" stroke-width="1.85" stroke-linejoin="miter"/>`
      : '',
    `</g>`,
  ].join('');
}

function renderIgnisArtMark(x, y, scale, animated) {
  return [
    `<g transform="translate(${x}, ${y}) scale(${scale})">`,
    `<polygon points="4.5,27 15.2,4 15.2,13 10.2,27" fill="rgba(224,109,31,0.34)" stroke="#F4974E" stroke-width="1.35" stroke-linejoin="miter"/>`,
    `<polygon points="27.5,27 17.4,6.4 17.4,15.4 21.8,27" fill="rgba(31,157,139,0.34)" stroke="#4FD1BE" stroke-width="1.35" stroke-linejoin="miter"/>`,
    `<line x1="9.0" y1="22.0" x2="25.0" y2="17.2" stroke="#F2EFE9" stroke-width="1.25" stroke-opacity="0.90"/>`,
    animated
      ? `<polygon class="anim-trace-a" points="4.5,27 15.2,4 15.2,13 10.2,27" fill="none" stroke="#4FD1BE" stroke-width="1.85" stroke-linejoin="miter"/>` +
        `<polygon class="anim-trace-b" points="27.5,27 17.4,6.4 17.4,15.4 21.8,27" fill="none" stroke="#F4974E" stroke-width="1.85" stroke-linejoin="miter"/>`
      : '',
    `</g>`,
  ].join('');
}

const TRACE_MOTION_CSS = [
  `<style>`,
  `@keyframes ignisTrace{0%{stroke-dashoffset:110;opacity:0}12%{opacity:.95}55%{stroke-dashoffset:0;opacity:.95}82%{stroke-dashoffset:-110;opacity:0}100%{stroke-dashoffset:-110;opacity:0}}`,
  `@keyframes ignisBlink{0%,100%{opacity:1}50%{opacity:.22}}`,
  `@keyframes ignisScan{0%,100%{opacity:.14}50%{opacity:.62}}`,
  `.anim-trace-a{stroke-dasharray:26 84;animation:ignisTrace 6.4s ease-in-out infinite}`,
  `.anim-trace-b{stroke-dasharray:26 84;animation:ignisTrace 6.4s ease-in-out -3.2s infinite}`,
  `.anim-blink{animation:ignisBlink 4.2s ease-in-out infinite}`,
  `.anim-scan{animation:ignisScan 6s ease-in-out infinite}`,
  `@media (prefers-reduced-motion: reduce){.anim-trace-a,.anim-trace-b,.anim-blink,.anim-scan{animation:none !important;opacity:.25}}`,
  `</style>`,
].join('');

export function renderHeroDesktop(hero, animated) {
  let gridLines = '';
  for (let gx = 48; gx < 960; gx += 48) {
    gridLines += `<line x1="${gx}" y1="0" x2="${gx}" y2="248" stroke="#F2EFE9" stroke-opacity="0.035" stroke-width="1"/>`;
  }
  for (let gy = 48; gy < 248; gy += 48) {
    gridLines += `<line x1="0" y1="${gy}" x2="960" y2="${gy}" stroke="#F2EFE9" stroke-opacity="0.035" stroke-width="1"/>`;
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 248" width="960" height="248" role="img">`,
    `<title>${escapeXml(hero.name)} — ${escapeXml(hero.eyebrow)}</title>`,
    `<desc>${escapeXml(hero.alt)}</desc>`,
    animated ? TRACE_MOTION_CSS : '',
    `<defs>`,
    `<radialGradient id="heroSoftGlow" cx="82%" cy="50%" r="48%">`,
    `<stop offset="0%" stop-color="#F2EFE9" stop-opacity="0.09"/>`,
    `<stop offset="100%" stop-color="#06070A" stop-opacity="0"/>`,
    `</radialGradient>`,
    `<clipPath id="heroChamfer"><polygon points="0,0 942,0 960,18 960,248 18,248 0,230"/></clipPath>`,
    `</defs>`,
    `<g clip-path="url(#heroChamfer)">`,
    `<rect width="960" height="248" fill="#06070A"/>`,
    `<rect width="960" height="248" fill="url(#heroSoftGlow)"/>`,
    gridLines,
    `<line x1="674" y1="0" x2="612" y2="248" stroke="#F2EFE9" stroke-opacity="0.08" stroke-width="1"/>`,
    `<path d="M16 42 V16 H52" fill="none" stroke="#F2EFE9" stroke-opacity="0.72" stroke-width="1.8"/>`,
    `<path d="M908 16 H944 V42" fill="none" stroke="#A5ADBC" stroke-opacity="0.55" stroke-width="1.8"/>`,
    `<path d="M16 206 V232 H52" fill="none" stroke="#A5ADBC" stroke-opacity="0.35" stroke-width="1.4"/>`,
    `<path d="M908 232 H944 V206" fill="none" stroke="#F2EFE9" stroke-opacity="0.5" stroke-width="1.4"/>`,
    `<circle cx="48" cy="44" r="3.8" fill="#F2EFE9"${animated ? ' class="anim-blink"' : ''}/>`,
    `<text x="62" y="48.5" font-family="${FONT_MONO}" font-size="12.5" font-weight="600" fill="#A5ADBC" letter-spacing="0.14em">${escapeXml(hero.eyebrow)}</text>`,
    `<text x="44" y="96" font-family="${FONT_SANS}" font-size="39" font-weight="700" fill="#F2EFE9" letter-spacing="-0.025em">${escapeXml(hero.name)}</text>`,
    `<text x="46" y="127" font-family="${FONT_SANS}" font-size="16.5" font-weight="400" fill="#D5DBE5">${escapeXml(hero.taglineLines[0])}</text>`,
    `<text x="46" y="149" font-family="${FONT_SANS}" font-size="16.5" font-weight="400" fill="#D5DBE5">${escapeXml(hero.taglineLines[1])}</text>`,
    `<text x="46" y="177" font-family="${FONT_MONO}" font-size="11.5" font-weight="500" fill="#7C8596" letter-spacing="0.09em">${escapeXml(hero.roleLine)}</text>`,
    `<g transform="translate(46, 195)">`,
    `<rect x="0" y="0" width="212" height="28" fill="#0E1015" stroke="#252D3D" stroke-width="1"/>`,
    `<rect x="0" y="0" width="3" height="28" fill="#F2EFE9"/>`,
    `<text x="14" y="18.5" font-family="${FONT_MONO}" font-size="11.5" fill="#C7D0DE">${escapeXml(hero.chips[0])}</text>`,
    `<rect x="224" y="0" width="100" height="28" fill="#0E1015" stroke="#252D3D" stroke-width="1"/>`,
    `<rect x="224" y="0" width="3" height="28" fill="#A5ADBC"/>`,
    `<text x="238" y="18.5" font-family="${FONT_MONO}" font-size="11.5" fill="#C7D0DE">${escapeXml(hero.chips[1])}</text>`,
    `<rect x="336" y="0" width="204" height="28" fill="#0E1015" stroke="#252D3D" stroke-width="1"/>`,
    `<rect x="336" y="0" width="3" height="28" fill="#7C8596"/>`,
    `<text x="350" y="18.5" font-family="${FONT_MONO}" font-size="11.5" fill="#C7D0DE">${escapeXml(hero.chips[2])}</text>`,
    `</g>`,
    `<g transform="translate(706, 34)">`,
    `<polygon points="18,0 212,0 212,162 194,180 0,180 0,18" fill="#0E1015" fill-opacity="0.92" stroke="#232B3A" stroke-width="1.2"/>`,
    `<line x1="20" y1="12" x2="192" y2="12" stroke="#F2EFE9" stroke-opacity="0.16" stroke-width="1"/>`,
    `<line x1="20" y1="168" x2="192" y2="168" stroke="#F2EFE9" stroke-opacity="0.16" stroke-width="1"/>`,
    renderUmbrellaMark(40, 24, 4.1, animated),
    `</g>`,
    `</g>`,
    `<polygon points="0.75,0.75 941.5,0.75 959.25,18.5 959.25,247.25 18.5,247.25 0.75,229.5" fill="none" stroke="#262F40" stroke-width="1.5"/>`,
    `</svg>`,
  ].join('');
}

export function renderHeroMobile(hero, animated) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 336" width="600" height="336" role="img">`,
    `<title>${escapeXml(hero.name)} — ${escapeXml(hero.mobileEyebrow)}</title>`,
    `<desc>${escapeXml(hero.alt)}</desc>`,
    animated ? TRACE_MOTION_CSS : '',
    `<defs>`,
    `<radialGradient id="mGlow" cx="50%" cy="26%" r="55%">`,
    `<stop offset="0%" stop-color="#F2EFE9" stop-opacity="0.09"/>`,
    `<stop offset="100%" stop-color="#06070A" stop-opacity="0"/>`,
    `</radialGradient>`,
    `<clipPath id="mClip"><polygon points="0,0 584,0 600,16 600,336 16,336 0,320"/></clipPath>`,
    `</defs>`,
    `<g clip-path="url(#mClip)">`,
    `<rect width="600" height="336" fill="#06070A"/>`,
    `<rect width="600" height="336" fill="url(#mGlow)"/>`,
    `<path d="M16 42 V16 H50" fill="none" stroke="#F2EFE9" stroke-opacity="0.7" stroke-width="1.8"/>`,
    `<path d="M550 16 H584 V42" fill="none" stroke="#A5ADBC" stroke-opacity="0.55" stroke-width="1.8"/>`,
    renderUmbrellaMark(252, 22, 3.0, animated),
    `<text x="300" y="142" text-anchor="middle" font-family="${FONT_MONO}" font-size="13" font-weight="600" fill="#A5ADBC" letter-spacing="0.14em">${escapeXml(hero.mobileEyebrow)}</text>`,
    `<text x="300" y="182" text-anchor="middle" font-family="${FONT_SANS}" font-size="33" font-weight="700" fill="#F2EFE9" letter-spacing="-0.02em">${escapeXml(hero.name)}</text>`,
    `<text x="300" y="214" text-anchor="middle" font-family="${FONT_SANS}" font-size="16" fill="#D5DBE5">${escapeXml(hero.mobileTaglineLines[0])}</text>`,
    `<text x="300" y="236" text-anchor="middle" font-family="${FONT_SANS}" font-size="16" fill="#D5DBE5">${escapeXml(hero.mobileTaglineLines[1])}</text>`,
    `<text x="300" y="268" text-anchor="middle" font-family="${FONT_MONO}" font-size="11.5" fill="#7C8596" letter-spacing="0.07em">${escapeXml(hero.mobileRoleLine)}</text>`,
    `<rect x="148" y="286" width="304" height="28" fill="#0E1015" stroke="#252D3D" stroke-width="1"/>`,
    `<rect x="148" y="286" width="3" height="28" fill="#F2EFE9"/>`,
    `<rect x="449" y="286" width="3" height="28" fill="#A5ADBC"/>`,
    `<text x="300" y="304.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="12" fill="#C7D0DE">${escapeXml(hero.mobileChip)}</text>`,
    `</g>`,
    `<polygon points="0.75,0.75 583.5,0.75 599.25,16.5 599.25,335.25 16.5,335.25 0.75,319.5" fill="none" stroke="#262F40" stroke-width="1.5"/>`,
    `</svg>`,
  ].join('');
}

export function renderSectionHeader({ id, index, title, tag, animated }) {
  const upperTitle = title.toUpperCase();
  const upperTag = tag.toUpperCase();
  const lineX1 = Math.min(620, Math.max(240, Math.ceil(98 + upperTitle.length * 10.6 + 22)));
  const lineX2 = Math.max(lineX1 + 24, Math.floor(936 - upperTag.length * 8.2 - 18));
  const styleBlock = animated
    ? `<style>@keyframes secScan{0%,100%{opacity:.12}50%{opacity:.46}}.sec-scan{animation:secScan 6.5s ease-in-out infinite}@media (prefers-reduced-motion: reduce){.sec-scan{animation:none !important;opacity:.2}}</style>`
    : '';

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 48" width="960" height="48" role="img">`,
    `<title>${escapeXml(`${index} // ${title}`)}</title>`,
    `<desc>${escapeXml(`Section header: ${title} (${tag})`)}</desc>`,
    styleBlock,
    `<defs><clipPath id="secClip-${escapeXml(id)}"><polygon points="0,0 948,0 960,12 960,48 12,48 0,36"/></clipPath></defs>`,
    `<g clip-path="url(#secClip-${escapeXml(id)})">`,
    `<rect width="960" height="48" fill="#0B0E14"/>`,
    `<rect x="0" y="0" width="4" height="48" fill="#F2EFE9" fill-opacity="0.82"/>`,
    animated
      ? `<line class="sec-scan" x1="20" y1="1.2" x2="940" y2="1.2" stroke="#F2EFE9" stroke-width="1.2" opacity="0.28"/>`
      : '',
    `<polygon points="22,24 27,19 32,24 27,29" fill="none" stroke="#F2EFE9" stroke-opacity="0.7" stroke-width="1.2"/>`,
    `<circle cx="27" cy="24" r="1.5" fill="#F2EFE9"/>`,
    `<text x="44" y="28.5" font-family="${FONT_MONO}" font-size="12" font-weight="600" fill="#8D96A6" letter-spacing="0.1em">${escapeXml(index)} //</text>`,
    `<text x="98" y="29" font-family="${FONT_SANS}" font-size="15.5" font-weight="700" fill="#F2EFE9" letter-spacing="0.06em">${escapeXml(upperTitle)}</text>`,
    lineX2 > lineX1 + 20
      ? `<line x1="${lineX1}" y1="24" x2="${lineX2}" y2="24" stroke="#252E3F" stroke-width="1" stroke-dasharray="3 4"/>`
      : '',
    `<text x="936" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="#7C8596" letter-spacing="0.11em">${escapeXml(upperTag)}</text>`,
    `</g>`,
    `<polygon points="0.6,0.6 947.5,0.6 959.4,12.5 959.4,47.4 12.5,47.4 0.6,35.5" fill="none" stroke="#252E3F" stroke-width="1.15"/>`,
    `</svg>`,
  ].join('');
}

export function renderSubgroupHeader({ index, title }) {
  const text = `${index} · ${title.toUpperCase()}`;
  const pillW = Math.max(198, Math.ceil(text.length * 7.8 + 36));
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 28" width="960" height="28" role="img">`,
    `<title>${escapeXml(title)}</title>`,
    `<desc>${escapeXml(`Stack subgroup header: ${title}`)}</desc>`,
    `<polygon points="0,0 ${pillW - 8},0 ${pillW},8 ${pillW},28 8,28 0,20" fill="#0E1015" stroke="#252E3F" stroke-width="1"/>`,
    `<rect x="0" y="0" width="3" height="20" fill="#A5ADBC"/>`,
    `<text x="14" y="18" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="#D5DBE6" letter-spacing="0.09em">${escapeXml(text)}</text>`,
    `<line x1="${pillW + 10}" y1="14" x2="948" y2="14" stroke="#252E3F" stroke-width="1"/>`,
    `<polygon points="952,14 956,10 960,14 956,18" fill="#3B4559"/>`,
    `</svg>`,
  ].join('');
}

export function renderShowcaseBanner(kind, data, animated) {
  const configs = {
    swarm: {
      leftBar: '#D92638',
      rightBar: null,
      scan: '#FF4757',
      eyebrowColor: '#FF5266',
      icon: `<g transform="translate(30, 22)"><rect x="0" y="0" width="90" height="90" rx="14" fill="#13080B" stroke="#D92638" stroke-opacity="0.55" stroke-width="1.2"/>${renderIgnisSwarmMark(9, 9, 0.1406)}</g>`,
    },
    borealis: {
      leftBar: '#1E5EFF',
      rightBar: '#38BDF8',
      scan: '#38BDF8',
      eyebrowColor: '#60A5FA',
      icon: `<g transform="translate(30, 22)"><rect x="0" y="0" width="90" height="90" rx="14" fill="#081020" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.2"/><path d="M16 62 C26 24, 42 54, 52 26 C60 44, 68 32, 74 58" fill="none" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round"/><path d="M16 70 C30 40, 44 64, 58 38 C64 50, 70 46, 74 66" fill="none" stroke="#548CFF" stroke-width="1.7" stroke-opacity="0.8" stroke-linecap="round"/><circle cx="52" cy="26" r="3" fill="#F2EFE9"/></g>`,
    },
    ignissec: {
      leftBar: '#D92638',
      rightBar: '#1E5EFF',
      scan: '#548CFF',
      eyebrowColor: '#EB3B4D',
      icon: `<g transform="translate(30, 22)"><polygon points="10,0 90,0 90,80 80,90 0,90 0,10" fill="#0E1015" stroke="#2B3447" stroke-width="1.2"/>${renderIgnisSecMark(13, 13, 2.0, animated)}</g>`,
    },
    ignisart: {
      leftBar: '#E06D1F',
      rightBar: '#1F9D8B',
      scan: '#4FD1BE',
      eyebrowColor: '#F4974E',
      icon: `<g transform="translate(30, 22)"><polygon points="10,0 90,0 90,80 80,90 0,90 0,10" fill="#100D0B" stroke="#383028" stroke-width="1.2"/>${renderIgnisArtMark(13, 13, 2.0, animated)}</g>`,
    },
    ignisapps: {
      leftBar: '#64748B',
      rightBar: null,
      scan: '#94A3B8',
      eyebrowColor: '#94A3B8',
      icon: `<g transform="translate(30, 22)"><polygon points="10,0 90,0 90,80 80,90 0,90 0,10" fill="#0E1015" stroke="#2D3648" stroke-width="1.2" stroke-dasharray="4 3"/><rect x="24" y="24" width="18" height="18" rx="3" fill="none" stroke="#A5ADBC" stroke-width="1.4"/><rect x="48" y="24" width="18" height="18" rx="3" fill="none" stroke="#64748B" stroke-width="1.4"/><rect x="24" y="48" width="18" height="18" rx="3" fill="none" stroke="#64748B" stroke-width="1.4"/><rect x="48" y="48" width="18" height="18" rx="3" fill="rgba(242,239,233,0.12)" stroke="#F2EFE9" stroke-width="1.4"/></g>`,
    },
  }[kind];

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 136" width="960" height="136" role="img">`,
    `<title>${escapeXml(data.title)} — ${escapeXml(data.eyebrow)}</title>`,
    `<desc>${escapeXml(data.alt)}</desc>`,
    animated ? TRACE_MOTION_CSS : '',
    `<defs><clipPath id="clip-${escapeXml(kind)}"><polygon points="0,0 946,0 960,14 960,136 14,136 0,122"/></clipPath></defs>`,
    `<g clip-path="url(#clip-${escapeXml(kind)})">`,
    `<rect width="960" height="136" fill="#06070A"/>`,
    `<rect x="0" y="0" width="5" height="136" fill="${configs.leftBar}"/>`,
    configs.rightBar ? `<rect x="955" y="0" width="5" height="136" fill="${configs.rightBar}"/>` : '',
    `<line${animated ? ' class="anim-scan"' : ''} x1="28" y1="1.5" x2="932" y2="1.5" stroke="${configs.scan}" stroke-width="1.8" opacity="0.48"/>`,
    configs.icon,
    `<text x="142" y="38" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" fill="${configs.eyebrowColor}" letter-spacing="0.1em">${escapeXml(data.eyebrow)}</text>`,
    `<text x="142" y="72" font-family="${FONT_SANS}" font-size="27" font-weight="700" fill="#F2EFE9" letter-spacing="-0.02em">${escapeXml(data.title)}</text>`,
    `<text x="142" y="96" font-family="${FONT_SANS}" font-size="14" fill="#B6C0D0">${escapeXml(data.sub)}</text>`,
    `<text x="142" y="119" font-family="${FONT_MONO}" font-size="11" fill="#7C8596" letter-spacing="0.08em">${escapeXml(data.tag)}</text>`,
    `</g>`,
    `<polygon points="0.75,0.75 945.5,0.75 959.25,14.5 959.25,135.25 14.5,135.25 0.75,121.5" fill="none" stroke="#252E3F" stroke-width="1.3"/>`,
    `</svg>`,
  ].join('');
}

export function renderButton({ label, variant = 'neutral', animated = true, arrow = true, delay = 0 }) {
  const width = Math.max(106, Math.ceil(label.length * 8.4 + (arrow ? 46 : 30)));
  const styles = {
    'primary-ivory': { bg: '#F2EFE9', stroke: '#7C8596', fg: '#06070A', accent: '#06070A', notch: null },
    neutral: { bg: '#0E1015', stroke: '#323A4A', fg: '#F2EFE9', accent: '#F2EFE9', notch: '#F2EFE9' },
    'swarm-red': { bg: '#D92638', stroke: '#FF5266', fg: '#F2EFE9', accent: '#F2EFE9', notch: null },
    'borealis-blue': { bg: '#1E5EFF', stroke: '#548CFF', fg: '#F2EFE9', accent: '#F2EFE9', notch: null },
    ignissec: { bg: '#0E1015', stroke: '#EB3B4D', fg: '#F2EFE9', accent: '#548CFF', notch: '#EB3B4D' },
    ignisart: { bg: '#E06D1F', stroke: '#F4974E', fg: '#06070A', accent: '#06070A', notch: null },
    'ignisart-secondary': { bg: '#0E1015', stroke: '#4FD1BE', fg: '#F2EFE9', accent: '#4FD1BE', notch: '#4FD1BE' },
  }[variant];

  const cut = 7;
  const poly = `${cut},6 ${width - 1},6 ${width - 1},${38 - cut} ${width - 1 - cut},38 1,38 1,${6 + cut}`;
  const textX = arrow ? (width - 14) / 2 : width / 2;

  const styleBlock = animated
    ? `<style>@keyframes btnArrow{0%,72%,100%{transform:translateX(0)}84%{transform:translateX(3px)}}@keyframes btnScan{0%,100%{opacity:.14}50%{opacity:.58}}.btn-arrow{animation:btnArrow 8s ease-in-out ${delay}s infinite}.btn-scan{animation:btnScan 6s ease-in-out ${delay}s infinite}@media (prefers-reduced-motion: reduce){.btn-arrow,.btn-scan{animation:none !important;transform:none !important}}</style>`
    : '';

  const arrowMarkup = arrow
    ? `<g${animated ? ' class="btn-arrow"' : ''}><path d="M${width - 22} 18 L${width - 17} 22 L${width - 22} 26 M${width - 26} 22 H${width - 17}" fill="none" stroke="${styles.fg}" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"/></g>`
    : '';

  const scanMarkup = animated
    ? `<line class="btn-scan" x1="${cut + 8}" y1="6.5" x2="${width - 14}" y2="6.5" stroke="${styles.accent}" stroke-width="1.4" opacity="0.38"/>`
    : '';

  const notch = styles.notch
    ? `<polygon points="1,${6 + cut} ${cut},6 ${cut},${6 + cut}" fill="${styles.notch}" opacity="0.85"/>`
    : '';

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 44" width="${width}" height="44" role="img">`,
    `<title>${escapeXml(label)}</title>`,
    `<desc>${escapeXml(`Navigation button: ${label}`)}</desc>`,
    styleBlock,
    `<polygon points="${poly}" fill="${styles.bg}" stroke="${styles.stroke}" stroke-width="1.15"/>`,
    notch,
    scanMarkup,
    `<text x="${textX}" y="26" text-anchor="middle" font-family="${FONT_MONO}" font-size="12.5" font-weight="600" fill="${styles.fg}" letter-spacing="0.02em">${escapeXml(label)}</text>`,
    arrowMarkup,
    `</svg>`,
  ].join('');

  return { svg, width, height: 44 };
}

export function renderToolkitTile({ id, label, accent, sanitizedIcon }) {
  const width = 148;
  const height = 40;
  const iconBlock = sanitizedIcon
    ? `<svg x="10" y="10" width="20" height="20" viewBox="${escapeXml(sanitizedIcon.viewBox)}">${sanitizedIcon.inner}</svg>`
    : `<text x="20" y="24" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="${accent}">${escapeXml(label.slice(0, 2).toUpperCase())}</text>`;

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">`,
    `<title>${escapeXml(label)}</title>`,
    `<desc>${escapeXml(`Technology badge for ${label}`)}</desc>`,
    `<polygon points="6,1 ${width - 1},1 ${width - 1},34 ${width - 6},39 1,39 1,6" fill="#0E1015" stroke="#252E3F" stroke-width="1"/>`,
    `<rect x="7" y="7" width="26" height="26" rx="5" fill="#151923" stroke="${accent}" stroke-opacity="0.42" stroke-width="1"/>`,
    iconBlock,
    `<text x="41" y="24.5" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#F2EFE9">${escapeXml(label)}</text>`,
    `</svg>`,
  ].join('');

  return { svg, width, height, id };
}

export function renderFooter(footer, animated) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 88" width="960" height="88" role="img">`,
    `<title>${escapeXml(footer.line1)}</title>`,
    `<desc>${escapeXml(footer.alt)}</desc>`,
    animated ? TRACE_MOTION_CSS : '',
    `<defs><clipPath id="footerClip"><polygon points="0,0 948,0 960,12 960,88 12,88 0,76"/></clipPath></defs>`,
    `<g clip-path="url(#footerClip)">`,
    `<rect width="960" height="88" fill="#06070A"/>`,
    `<line x1="0" y1="1.5" x2="210" y2="1.5" stroke="#D92638" stroke-width="2"/>`,
    `<line x1="210" y1="1.5" x2="420" y2="1.5" stroke="#1E5EFF" stroke-width="2"/>`,
    `<line x1="420" y1="1.5" x2="630" y2="1.5" stroke="#E06D1F" stroke-width="2"/>`,
    `<line x1="630" y1="1.5" x2="840" y2="1.5" stroke="#1F9D8B" stroke-width="2"/>`,
    `<line x1="840" y1="1.5" x2="960" y2="1.5" stroke="#F2EFE9" stroke-opacity="0.45" stroke-width="2"/>`,
    renderUmbrellaMark(28, 22, 1.35, animated),
    `<text x="86" y="40" font-family="${FONT_MONO}" font-size="12.5" font-weight="600" fill="#F2EFE9" letter-spacing="0.11em">${escapeXml(footer.line1)}</text>`,
    `<text x="86" y="61" font-family="${FONT_SANS}" font-size="13.5" fill="#9AA5B8">${escapeXml(footer.line2)}</text>`,
    `<text x="928" y="49" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" fill="#7C8596" letter-spacing="0.1em">BR · EN / PT</text>`,
    `</g>`,
    `<polygon points="0.75,0.75 947.5,0.75 959.25,12.5 959.25,87.25 12.5,87.25 0.75,75.5" fill="none" stroke="#252E3F" stroke-width="1.2"/>`,
    `</svg>`,
  ].join('');
}
