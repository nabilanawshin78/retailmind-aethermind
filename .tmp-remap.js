const fs = require('fs');
const path = 'index.html';
let src = fs.readFileSync(path, 'utf8');

/* explicit remap: old literal -> new brand literal -------------------------- */
const D = {
  '#ffffff': '#ffffff', '#fff': '#ffffff', '#000': '#000', '#000000': '#000',

  /* primary brand */
  '#6e7ab5': '#138a83', '#5a669f': '#0e6f6a', '#7d88bc': '#1fa096',
  '#8e9ad0': '#28a77d', '#9aa4d2': '#2aa79e', '#5e689c': '#0e6f6a',
  '#c9d1ff': '#8fd6ce', '#e8e9ff': '#dcf1ee', '#e3e7fb': '#cfede9',
  '#dce4ff': '#cfede8', '#b9ddf5': '#a8e3d8', '#8dafd8': '#2e9e94',
  '#7fa6cc': '#3fa9a0', '#c3c9f2': '#a9f0e5', '#cfd7ff': '#c6f5ee',
  '#b9c2f2': '#7fe3d6', '#a6b0e8': '#5fd6c9', '#b7c2f0': '#63d2c3',
  '#a8b4ec': '#63d2c3', '#dce3ff': '#cfede8', '#58618f': '#0e6f6a',

  /* darks / navy surfaces */
  '#2a3047': '#142c38', '#232942': '#0f2430', '#1b2033': '#08222a',
  '#171a29': '#0c1821', '#1d2133': '#12232e', '#22263a': '#1a303c',
  '#252a40': '#213b47', '#2e344c': '#294752', '#272c42': '#203946',
  '#20243a': '#18303b', '#30364d': '#26404b', '#353b53': '#304954',
  '#404764': '#3c5a66', '#2f3550': '#1c3a44', '#11131f': '#08151d',
  '#2c3350': '#142c38', '#343a55': '#1b3a46', '#3a4160': '#1b3a46',
  '#333a56': '#16323d', '#262b42': '#102733', '#272d45': '#0e2531',
  '#332840': '#113039', '#5f6a96': '#2e7c7a', '#261d2e': '#16323d',
  '#201824': '#122a34', '#1b1f30': '#0a1b24', '#1a1e2f': '#0b1f29',
  '#12151f': '#08161f',

  /* light neutrals */
  '#f7f8ff': '#f3f6f7', '#f4f6ff': '#f2f8f8', '#f8f9ff': '#f6fafa',
  '#fbfbff': '#fbfdfd', '#f5f7fe': '#f2f7f7', '#eff1fc': '#e8eff0',
  '#eff2fe': '#e9f2f1', '#e7ebfa': '#ddebea', '#fcfdff': '#fbfdfd',
  '#eef0f9': '#e7f0f0', '#eef1ff': '#edf5f5', '#e8ecff': '#e4f1f0',
  '#f5f7ff': '#f4f9f9', '#e9ecff': '#e6f2f1', '#edefff': '#ebf6f5',
  '#f0f2ff': '#eff7f7', '#f2f4ff': '#f3f9f9', '#eff2ff': '#eff7f7',
  '#f0f3ff': '#f0f9f9',

  /* text neutrals */
  '#30364b': '#172d37', '#4c5470': '#3a5560', '#737b91': '#687c83',
  '#e5e7f2': '#dce6e7', '#d8dcec': '#c7d8da', '#f1f2fa': '#f0f6f6',
  '#d5d9e8': '#d6e4e6', '#adb4cb': '#a9bec4', '#d9def2': '#dcedef',
  '#c4cbe4': '#c6dee0', '#dde2f4': '#d2e6e6', '#aeb6d4': '#9dbec2',
  '#aeb8dc': '#a3c9cc', '#b4bddd': '#b0d2d5', '#d7ddf7': '#cbe9e7',

  /* dark accents */
  '#929be0': '#48c7b9', '#aaa9e8': '#6fd8cc', '#b4bcef': '#7fe3d6',
  '#9ccceb': '#93e3d2', '#a2abe4': '#63d2c3', '#7e88c4': '#2a968c',

  /* illustration shades */
  '#dde2f5': '#d8eaec', '#c9d0ea': '#c4dee1', '#a6b0d4': '#a3c6ca',
  '#dce3f4': '#cfe7e9', '#e7d6d2': '#eadbc6', '#f0dfda': '#f4e7d6',
  '#a99494': '#b08a6a', '#dee5ff': '#d8f0ec', '#a7b3eb': '#5fd6c9',
  '#7e8ac6': '#2a968c', '#8c98d4': '#2aa79e', '#a7b4ed': '#63d2c3',
  '#8c99d2': '#2aa79e', '#d2daf9': '#c6eae6', '#c4cef7': '#b5ede6',
  '#9dabe5': '#48c7b9', '#aebbef': '#6fd8cc', '#8693d1': '#28a77d',
  '#bdc8f4': '#9fe8df', '#8d9ad6': '#2a968c', '#a9b6ee': '#5fd6c9',
  '#e1e8ff': '#dcf3ef', '#626c9e': '#127a72', '#93a0d6': '#2aa79e',
  '#8fa0e4': '#48c7b9', '#5a648f': '#0e6f6a', '#c7cff8': '#bcede8',

  /* status · light */
  '#4e7f6c': '#167a5e', '#ecf6f1': '#e6f5ef', '#d6ebe1': '#cbe9dc',
  '#8a6a2f': '#96631a', '#fbf4e6': '#fcf3e2', '#f0e2c4': '#f2e2c4',
  '#a9576e': '#a44a3f', '#fbedf1': '#fbeee9', '#f2d7e0': '#f1d8d0',
  '#5d6fa8': '#1c7c86', '#edf1fb': '#e8f4f5',

  /* status · dark */
  '#a8c7b6': '#7fdfbe', '#25352f': '#14352e', '#354b42': '#1f4a41',
  '#dfc48f': '#f0bc62', '#332c1f': '#33291a', '#4a4030': '#4c3e28',
  '#e5a8b6': '#e9a08c', '#38242c': '#3a2320', '#4e333c': '#52302a',
  '#b7c2ee': '#7fd3d8', '#2b3149': '#1e3c44', '#3d4665': '#2c5560',
};

const hexToRgb = (h) => {
  h = h.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};
const f2 = (n) => ('0' + Math.max(0, Math.min(255, Math.round(n))).toString(16)).slice(-2);
const rgbToHex = (r, g, b) => '#' + f2(r) + f2(g) + f2(b);

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let h = 0, s = 0; const l = (mx + mn) / 2;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return [h * 360, s, l];
}
function hslToRgb(h, s, l) {
  h = (((h % 360) + 360) % 360) / 360;
  if (s === 0) return [l * 255, l * 255, l * 255];
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue2rgb(p, q, h + 1 / 3) * 255, hue2rgb(p, q, h) * 255, hue2rgb(p, q, h - 1 / 3) * 255];
}

function mapHex(inHex) {
  let h = inHex.toLowerCase();
  if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
  if (D[h]) return D[h];
  const [H, S, L] = rgbToHsl(...hexToRgb(h));
  let out;
  if (S < 0.10) {
    if (L > 0.985) return '#ffffff';
    if (L < 0.09) return '#07141b';
    out = hslToRgb(196, Math.min(0.13, S + 0.06), L);
  } else if (H >= 185 && H <= 280) {
    out = hslToRgb(170 + ((H - 185) / 95) * 12, Math.min(0.55, 0.10 + S * 0.45), L);
  } else if (H > 280 && H <= 345) {
    out = hslToRgb(192, Math.min(0.45, 0.08 + S * 0.35), L);
  } else if (S > 0.40 && L < 0.55) {
    out = hslToRgb(9, Math.min(0.55, S * 0.85), L);
  } else {
    out = hslToRgb(36, Math.min(0.65, S * 0.85), L);
  }
  return rgbToHex(...out);
}

function convert(tok) {
  if (tok[0] === '#') return mapHex(tok);
  const m = tok.match(/rgba?\(([^)]+)\)/i);
  if (!m) return tok;
  const parts = m[1].split(',').map((p) => p.trim());
  const [r, g, b] = parts.slice(0, 3).map(Number);
  const a = parts[3] === undefined ? null : parts[3];
  const hex = mapHex(rgbToHex(r, g, b));
  const [nr, ng, nb] = hexToRgb(hex);
  return a === null ? `rgb(${nr},${ng},${nb})` : `rgba(${nr},${ng},${nb},${a})`;
}

const stats = new Map();
const remap = (text) =>
  text.replace(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g, (tok) => {
    const out = convert(tok);
    if (out.toLowerCase() !== tok.toLowerCase()) {
      const k = tok.toLowerCase() + ' -> ' + out.toLowerCase();
      stats.set(k, (stats.get(k) || 0) + 1);
    }
    return out;
  });

/* new token blocks ---------------------------------------------------------- */
const TOKENS = `/* ---------- tokens · light ---------- */
:root{
  color-scheme:light;

  /* brand — midnight navy · emerald · teal · warm gold */
  --navy:#142C38;
  --navy-2:#1B3A46;
  --navy-3:#0F2430;
  --teal:#138A83;
  --teal-deep:#0E6F6A;
  --teal-soft:#1FA096;
  --emerald:#28A77D;
  --emerald-2:#43B98A;
  --gold:#E6AD50;
  --gold-deep:#C08F35;
  --gold-soft:#F9EBD0;

  --cream:#F3F6F7;
  --lav:#DCF1EE;
  --peri:#8FD6CE;
  --ice:#A8E3D8;
  --softblue:#2E9E94;
  --accent:#138A83;
  --accent-deep:#0E6F6A;
  --accent-soft:#28A77D;

  /* legacy aliases (inline styles in the markup still reference these) */
  --peach:#DCF1EE;
  --peach-strong:#8FD6CE;
  --peach-deep:#2E9E94;
  --lavender:#8FD6CE;
  --lavender-soft:#DCF1EE;
  --plum:#138A83;
  --plum-deep:#0E6F6A;
  --midnight:#142C38;
  --dark:#0F2430;
  --violet:#28A77D;
  --violet-strong:#138A83;
  --violet-deep:#0E6F6A;
  --violet-soft:#DCF1EE;
  --bg:#F3F6F7;
  --surface:#FFFFFF;
  --text:#172D37;
  --ink2:#3A5560;
  --muted:#687C83;
  --line:#DCE6E7;
  --line-strong:#C7D8DA;

  /* derived surfaces */
  --bg-2:#E8EFF0;
  --surface-2:#F7FAFA;
  --surface-3:#EAF2F1;
  --subtle:#E9F2F1;
  --subtle-2:#DDEBEA;
  --input:#FBFDFD;
  --hairline:#E7F0F0;
  --panel:rgba(255,255,255,.96);
  --topbar:rgba(243,246,247,.86);
  --float:rgba(255,255,255,.94);
  --dot:rgba(23,45,55,.06);
  --scroll:rgba(19,138,131,.35);
  --scroll-hover:rgba(19,138,131,.5);
  --overlay:rgba(20,44,56,.52);
  --sidebar:#142C38;
  --sidebar-2:#1B3A46;
  --topnav:#FFFFFF;
  --card:#FFFFFF;
  --card-2:#EAF2F1;
  --goldsoft:#FBEFD8;
  --goldline:#F2DFBE;

  /* status */
  --good:#167A5E; --good-bg:#E6F5EF; --good-line:#CBE9DC;
  --warn:#96631A; --warn-bg:#FCF3E2; --warn-line:#F2E2C4;
  --bad:#A44A3F;  --bad-bg:#FBEEE9;  --bad-line:#F1D8D0;
  --info:#1C7C86; --info-bg:#E8F4F5; --info-line:#CFE7E9;

  /* legacy status aliases */
  --green600:var(--good);
  --green500:var(--accent);
  --green800:var(--midnight);
  --green900:var(--dark);
  --amber:var(--warn);
  --amberBg:var(--warn-bg);
  --red:var(--bad);
  --redBg:var(--bad-bg);
  --blue:var(--info);
  --blueBg:var(--info-bg);
  --ink:var(--text);
  --mint:var(--good-bg);
  --mint2:var(--surface-2);

  /* shape */
  --r-xs:8px; --r-sm:10px; --r:14px; --r-md:16px; --r-lg:20px;
  --r-xl:26px; --r-pill:999px;

  /* elevation */
  --shadow-xs:0 1px 2px rgba(20,44,56,.06);
  --shadow-sm:0 1px 2px rgba(20,44,56,.05), 0 10px 24px -18px rgba(20,44,56,.28);
  --shadow-md:0 2px 4px rgba(20,44,56,.05), 0 24px 48px -30px rgba(20,44,56,.34);
  --shadow-lg:0 34px 74px -44px rgba(15,42,54,.5);
  --glow:0 14px 30px -16px rgba(19,138,131,.45);

  /* motion */
  --ease:cubic-bezier(.22,.61,.36,1);
  --ease-out:cubic-bezier(.16,1,.3,1);
  --t-fast:.15s; --t:.26s; --t-slow:.5s;

  /* type */
  --font:'Hanken Grotesk','Hind Siliguri',system-ui,-apple-system,'Segoe UI',sans-serif;
  --display:'Hanken Grotesk','Hind Siliguri',system-ui,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,'Courier New',monospace;
}

/* ---------- tokens · dark ---------- */
:root[data-theme="dark"]{
  color-scheme:dark;

  --navy:#0C1821;
  --navy-2:#12232E;
  --navy-3:#08151D;
  --teal:#39B7AA;
  --teal-deep:#2A968C;
  --teal-soft:#5FD6C9;
  --emerald:#50C99A;
  --emerald-2:#61D3A2;
  --gold:#F0BC62;
  --gold-deep:#D9A44A;
  --gold-soft:#3A3120;

  --cream:#F0F6F6;
  --lav:#6FD8CC;
  --peri:#48C7B9;
  --ice:#93E3D2;
  --softblue:#5FC8BC;
  --accent:#39B7AA;
  --accent-deep:#2A968C;
  --accent-soft:#5FD6C9;

  --peach:#6FD8CC;
  --peach-strong:#48C7B9;
  --peach-deep:#2A968C;
  --lavender:#48C7B9;
  --lavender-soft:#1C3A44;
  --plum:#7FE3D6;
  --plum-deep:#63D2C3;
  --midnight:#0E222C;
  --dark:#08151D;
  --violet:#48C7B9;
  --violet-strong:#7FE3D6;
  --violet-deep:#2A968C;
  --violet-soft:#48C7B9;
  --bg:#0C1821;
  --surface:#1A303C;
  --text:#F0F6F6;
  --ink2:#D6E4E6;
  --muted:#A9BEC4;
  --line:#304954;
  --line-strong:#3C5A66;

  --bg-2:#12232E;
  --surface-2:#213B47;
  --surface-3:#25414E;
  --subtle:#203946;
  --subtle-2:#294752;
  --input:#18303B;
  --hairline:#26404B;
  --panel:rgba(26,48,60,.97);
  --topbar:rgba(12,24,33,.86);
  --float:rgba(26,48,60,.95);
  --dot:rgba(240,246,246,.06);
  --scroll:rgba(57,183,170,.32);
  --scroll-hover:rgba(57,183,170,.5);
  --overlay:rgba(3,10,15,.68);
  --sidebar:#08151D;
  --sidebar-2:#102631;
  --topnav:#152A36;
  --card:#1A303C;
  --card-2:#213B47;
  --goldsoft:#332B19;
  --goldline:#4B3F26;

  --good:#7FDFBE; --good-bg:#14352E; --good-line:#1F4A41;
  --warn:#F0BC62; --warn-bg:#33291A; --warn-line:#4C3E28;
  --bad:#E9A08C;  --bad-bg:#3A2320;  --bad-line:#52302A;
  --info:#7FD3D8; --info-bg:#1E3C44; --info-line:#2C5560;

  --shadow-xs:0 1px 2px rgba(3,10,15,.42);
  --shadow-sm:0 1px 2px rgba(3,10,15,.34), 0 10px 26px -18px rgba(3,10,15,.75);
  --shadow-md:0 2px 6px rgba(3,10,15,.42), 0 24px 50px -30px rgba(3,10,15,.85);
  --shadow-lg:0 36px 80px -46px rgba(3,10,15,.9);
  --glow:0 14px 30px -16px rgba(57,183,170,.35);
}

`;

const i0 = src.indexOf('/* ---------- tokens · light ---------- */');
const i1 = src.indexOf('/* ---------- base ---------- */');
if (i0 < 0 || i1 < 0) { console.error('TOKEN ANCHORS NOT FOUND'); process.exit(1); }

const before = remap(src.slice(0, i0));
const after = remap(src.slice(i1));
let out = before + TOKENS + after;

/* the header comment still names the old identity */
out = out.replace('Peach + Lavender + Cream identity', 'Midnight Navy + Emerald + Teal + Warm Gold identity')
         .replace('design system v8', 'design system v9');

fs.writeFileSync(path, out);

const rows = [...stats.entries()].sort((a, b) => b[1] - a[1]);
console.log('changed tokens:', rows.length, ' replacements:', rows.reduce((a, b) => a + b[1], 0));
for (const [k, v] of rows) console.log(String(v).padStart(4), k);
