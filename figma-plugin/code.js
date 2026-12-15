// Bawaba builder, tokens (DATA) first, then the builder. Regenerate DATA from tokens/tokens.json when tokens change.
const DATA = {
 "colors": [
  {
   "token": "jir",
   "name": "color/surface/jir",
   "nhar": "#F4F0E6",
   "lil": "#121110",
   "desc": "جير, lime whitewash. The page ground. Warm, never a cold grey."
  },
  {
   "token": "waraq",
   "name": "color/surface/waraq",
   "nhar": "#FFFDF7",
   "lil": "#1C1A17",
   "desc": "ورق, paper. Forms, the letterhead, lists, anything the citizen fills in or reads closely."
  },
  {
   "token": "waraq-deep",
   "name": "color/surface/waraq-deep",
   "nhar": "#EAE4D6",
   "lil": "#0C0B0A",
   "desc": "Paper in shadow: row hover, read-only values, the CIN comb cells."
  },
  {
   "token": "ink",
   "name": "color/ink/default",
   "nhar": "#1C1A16",
   "lil": "#F1ECE2",
   "desc": "حبر, all text, rules and form borders that must be seen. ≥13.7:1 on jir, waraq and waraq-deep in both themes."
  },
  {
   "token": "ink-muted",
   "name": "color/ink/muted",
   "nhar": "#57524A",
   "lil": "#B5AE9F",
   "desc": "Hints, field numbers, metadata on jir, waraq and waraq-deep (≥6.1:1 both themes)."
  },
  {
   "token": "line",
   "name": "color/line/default",
   "nhar": "#D6CEBD",
   "lil": "#34302A",
   "desc": "Hairlines between rows and sections. Decorative only."
  },
  {
   "token": "line-strong",
   "name": "color/line/strong",
   "nhar": "#847C6C",
   "lil": "#857E70",
   "desc": "Input, checkbox and radio borders on jir and waraq (≥3.2:1 both themes)."
  },
  {
   "token": "ahmar",
   "name": "color/identity/ahmar",
   "nhar": "#C8102E",
   "lil": "#D7193A",
   "desc": "أحمر, flag red, Pantone 186 C. The flag and the emblem only. Never an action, never an error, never a decoration."
  },
  {
   "token": "azreg",
   "name": "color/action/azreg",
   "nhar": "#0B4F9C",
   "lil": "#86B6EE",
   "desc": "أزرق, Sidi Bou Said door blue. The one action colour: primary buttons, links, the current step. As text ≥6.3:1 light, ≥8.2:1 dark."
  },
  {
   "token": "azreg-deep",
   "name": "color/action/azreg-deep",
   "nhar": "#083A73",
   "lil": "#B4D2F5",
   "desc": "Hover and pressed states of azreg; visited links."
  },
  {
   "token": "on-azreg",
   "name": "color/action/on-azreg",
   "nhar": "#FFFFFF",
   "lil": "#08182C",
   "desc": "Text on an azreg fill (8.0:1 light, 8.4:1 dark)."
  },
  {
   "token": "akhdher",
   "name": "color/status/akhdher",
   "nhar": "#1E6A45",
   "lil": "#7CC59A",
   "desc": "أخضر, the green of Tunis tiles. Ink of the 'accepted' stamp and the done lozenge. Never a fill behind text."
  },
  {
   "token": "asfer",
   "name": "color/status/asfer",
   "nhar": "#855500",
   "lil": "#E9B44C",
   "desc": "أصفر, ochre. Ink of 'pending' and 'attention'. ≥5:1 as text on every ground."
  },
  {
   "token": "qarmez",
   "name": "color/status/qarmez",
   "nhar": "#A61B1B",
   "lil": "#FF8F84",
   "desc": "قرمز, crimson ink, deeper than the flag. Errors and the 'refused' stamp, always with the word خطأ / Erreur."
  },
  {
   "token": "nuit",
   "name": "color/night/nuit",
   "nhar": "#10233A",
   "lil": "#0B1726",
   "desc": "The night over the Gulf of Tunis. Ground of the official strip and the footer."
  },
  {
   "token": "on-nuit",
   "name": "color/night/on-nuit",
   "nhar": "#F4F0E6",
   "lil": "#F1ECE2",
   "desc": "Text on nuit (≥13.9:1)."
  },
  {
   "token": "on-nuit-muted",
   "name": "color/night/on-nuit-muted",
   "nhar": "#B8C2CF",
   "lil": "#B8C2CF",
   "desc": "Secondary text and links on nuit (≥8.8:1)."
  },
  {
   "token": "focus",
   "name": "color/focus/ring",
   "nhar": "#1C1A16",
   "lil": "#F2C14E",
   "desc": "Keyboard focus: 3px solid outline, 3px offset, on every control. ≥10:1 on every ground. On nuit it becomes on-nuit."
  },
  {
   "token": "zellij-glaze",
   "name": "color/zellij/glaze",
   "nhar": "#FBF7EC",
   "lil": "#FBF7EC",
   "desc": "The white glaze of a Qallaline tile. Ground of the frieze only, the same in both themes, as ceramic does not change at night."
  },
  {
   "token": "zellij-cobalt",
   "name": "color/zellij/cobalt",
   "nhar": "#1F4E9A",
   "lil": "#1F4E9A",
   "desc": "Qallaline cobalt. Frieze, cover and empty states only."
  },
  {
   "token": "zellij-green",
   "name": "color/zellij/green",
   "nhar": "#2E7D5B",
   "lil": "#2E7D5B",
   "desc": "Qallaline copper green. Frieze, cover and empty states only."
  },
  {
   "token": "zellij-ochre",
   "name": "color/zellij/ochre",
   "nhar": "#E3A72F",
   "lil": "#E3A72F",
   "desc": "Qallaline ochre yellow. Frieze, cover and empty states only; never text."
  },
  {
   "token": "zellij-manganese",
   "name": "color/zellij/manganese",
   "nhar": "#4A2C2A",
   "lil": "#4A2C2A",
   "desc": "Qallaline manganese brown, the outline colour of the tiles. Frieze and cover only."
  }
 ],
 "dims": [
  {
   "name": "space/1",
   "value": 4,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "space/2",
   "value": 8,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "space/3",
   "value": 12,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "space/4",
   "value": 16,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "space/5",
   "value": 24,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "space/6",
   "value": 32,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "space/7",
   "value": 48,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "space/8",
   "value": 64,
   "scope": [
    "GAP",
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "radius/none",
   "value": 0,
   "scope": [
    "CORNER_RADIUS"
   ]
  },
  {
   "name": "radius/control",
   "value": 3,
   "scope": [
    "CORNER_RADIUS"
   ]
  },
  {
   "name": "radius/full",
   "value": 9999,
   "scope": [
    "CORNER_RADIUS"
   ]
  },
  {
   "name": "size/container-max",
   "value": 1120,
   "scope": [
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "size/target-min",
   "value": 44,
   "scope": [
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "size/control-height",
   "value": 48,
   "scope": [
    "WIDTH_HEIGHT"
   ]
  },
  {
   "name": "size/frieze-height",
   "value": 32,
   "scope": [
    "WIDTH_HEIGHT"
   ]
  }
 ],
 "styles": [
  {
   "name": "Display/XL",
   "family": "Reem Kufi",
   "size": 64,
   "line": 88,
   "weight": 500,
   "desc": "Arabic hero words on portal home pages only. Line height 1.375 so Kufic ascenders never clip."
  },
  {
   "name": "Display/L",
   "family": "Reem Kufi",
   "size": 40,
   "line": 56,
   "weight": 500,
   "desc": "Arabic section heroes. The French twin is set in heading-1 beside it."
  },
  {
   "name": "Text/Heading 1",
   "family": "IBM Plex Sans Arabic",
   "size": 32,
   "line": 44,
   "weight": 600,
   "desc": "Page title. One per page."
  },
  {
   "name": "Text/Heading 2",
   "family": "IBM Plex Sans Arabic",
   "size": 24,
   "line": 36,
   "weight": 600,
   "desc": "Section heading."
  },
  {
   "name": "Text/Heading 3",
   "family": "IBM Plex Sans Arabic",
   "size": 19,
   "line": 30,
   "weight": 600,
   "desc": "Sub-section and register-row titles."
  },
  {
   "name": "Text/Body L",
   "family": "IBM Plex Sans Arabic",
   "size": 19,
   "line": 32,
   "weight": 400,
   "desc": "Lead paragraph under the title."
  },
  {
   "name": "Text/Body",
   "family": "IBM Plex Sans Arabic",
   "size": 16,
   "line": 28,
   "weight": 400,
   "desc": "Default text."
  },
  {
   "name": "Text/Body S",
   "family": "IBM Plex Sans Arabic",
   "size": 14,
   "line": 24,
   "weight": 400,
   "desc": "Metadata, footer, hints. Never smaller."
  },
  {
   "name": "Text/Label",
   "family": "IBM Plex Sans Arabic",
   "size": 16,
   "line": 24,
   "weight": 500,
   "desc": "Field labels and buttons."
  },
  {
   "name": "Typed/Field number",
   "family": "IBM Plex Mono",
   "size": 13,
   "line": 24,
   "weight": 400,
   "desc": "The number before a field label, as on a paper form."
  },
  {
   "name": "Typed/Reference",
   "family": "IBM Plex Mono",
   "size": 15,
   "line": 24,
   "weight": 500,
   "desc": "Reference numbers, delays and fees in the register; anything the citizen copies."
  }
 ]
};

// Bawaba builder, builds the Bawaba library in the open Figma file.
// Run it in a NEW, empty design file: Plugins → Development → Bawaba builder.
// It creates 4 variable collections, 11 text styles, 18 components and a template page.
// MIT licence. DATA (tokens) is prepended to this file at build time.

const LOG = [];
const note = (m) => LOG.push(m);

// ---------- helpers: colour, fonts ----------
function rgb(hex) {
  const h = hex.replace('#', '');
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
}

let FONTS = [];
const WANT = {
  400: ['Regular', 'Book', 'Normal'],
  500: ['Medium', 'Regular'],
  600: ['SemiBold', 'Semi Bold', 'Semibold', 'Bold', 'Medium'],
  700: ['Bold', 'SemiBold', 'Semi Bold'],
};
function pick(family, weight) {
  const styles = FONTS.filter((f) => f.fontName.family === family).map((f) => f.fontName.style);
  for (const s of WANT[weight] || WANT[400]) if (styles.includes(s)) return { family, style: s };
  return null;
}
async function font(family, weight) {
  let f = pick(family, weight);
  if (!f) {
    note('Font missing: ' + family + ' ' + weight + ', used Inter instead.');
    f = pick('Inter', weight) || { family: 'Inter', style: 'Regular' };
  }
  await figma.loadFontAsync(f);
  return f;
}

// ---------- variables ----------
const V = {}; // token name -> COLOR variable
const D = {}; // 'space/4' -> FLOAT variable

async function buildVariables() {
  const color = figma.variables.createVariableCollection('Bawaba / Color');
  const nhar = color.modes[0].modeId;
  color.renameMode(nhar, 'Nhar');
  const lil = color.addMode('Lil');
  for (const c of DATA.colors) {
    const v = figma.variables.createVariable(c.name, color, 'COLOR');
    v.setValueForMode(nhar, rgb(c.nhar));
    v.setValueForMode(lil, rgb(c.lil));
    v.description = c.desc;
    v.scopes = c.token.startsWith('zellij') || c.token === 'ahmar'
      ? ['SHAPE_FILL', 'FRAME_FILL', 'STROKE_COLOR']
      : ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL', 'STROKE_COLOR'];
    V[c.token] = v;
  }
  const cols = {};
  for (const d of DATA.dims) {
    const group = d.name.split('/')[0];
    if (!cols[group]) {
      const title = { space: 'Space', radius: 'Radius', size: 'Size' }[group];
      cols[group] = figma.variables.createVariableCollection('Bawaba / ' + title);
      cols[group].renameMode(cols[group].modes[0].modeId, 'Default');
    }
    const v = figma.variables.createVariable(d.name, cols[group], 'FLOAT');
    v.setValueForMode(cols[group].modes[0].modeId, d.value);
    v.scopes = d.scope;
    D[d.name] = v;
  }
  note(DATA.colors.length + ' colour variables in 2 modes, ' + DATA.dims.length + ' number variables.');
}

// ---------- text styles ----------
const S = {}; // style name -> TextStyle
async function buildTextStyles() {
  for (const s of DATA.styles) {
    const f = await font(s.family, s.weight);
    const st = figma.createTextStyle();
    st.name = s.name;
    st.fontName = f;
    st.fontSize = s.size;
    st.lineHeight = { unit: 'PIXELS', value: s.line };
    st.letterSpacing = { unit: 'PERCENT', value: 0 };
    st.description = s.desc;
    S[s.name] = st;
  }
  note(DATA.styles.length + ' text styles.');
}

// ---------- node helpers ----------
function paint(token) {
  return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', V[token]);
}
function fill(node, token) { node.fills = token ? [paint(token)] : []; }
function stroke(node, token, weight, align) {
  node.strokes = [paint(token)];
  node.strokeWeight = weight || 1;
  node.strokeAlign = align || 'INSIDE';
}
function num(node, field, token) {
  if (typeof token === 'number') node[field] = token;
  else node.setBoundVariable(field, D[token]);
}
function radius(node, token) {
  for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) num(node, k, token);
}
function layout(node, dir, o) {
  o = o || {};
  node.layoutMode = dir;
  node.primaryAxisSizingMode = 'AUTO';
  node.counterAxisSizingMode = 'AUTO';
  if (!o.keepFill) node.fills = [];
  if (o.name) node.name = o.name;
  if (o.gap != null) num(node, 'itemSpacing', o.gap);
  if (o.px != null) { num(node, 'paddingLeft', o.px); num(node, 'paddingRight', o.px); }
  if (o.py != null) { num(node, 'paddingTop', o.py); num(node, 'paddingBottom', o.py); }
  if (o.align) node.counterAxisAlignItems = o.align;
  if (o.justify) node.primaryAxisAlignItems = o.justify;
  if (o.fill) fill(node, o.fill);
  return node;
}
const AL = (dir, o) => layout(figma.createFrame(), dir, o);
function width(node, w) {
  node.resize(w, Math.max(node.height, 1));
  if (node.layoutMode === 'VERTICAL') { node.counterAxisSizingMode = 'FIXED'; node.primaryAxisSizingMode = 'AUTO'; }
  if (node.layoutMode === 'HORIZONTAL') { node.primaryAxisSizingMode = 'FIXED'; node.counterAxisSizingMode = 'AUTO'; }
}
async function T(chars, style, color, o) {
  o = o || {};
  const t = figma.createText();
  t.fontName = S[style].fontName;
  t.characters = chars;
  await t.setTextStyleIdAsync(S[style].id);
  fill(t, color);
  t.name = o.name || chars.slice(0, 28);
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.underline) t.textDecoration = 'UNDERLINE';
  if (o.upper) t.textCase = 'UPPER';
  if (o.tracking) t.letterSpacing = { unit: 'PERCENT', value: o.tracking };
  if (o.size) t.fontSize = o.size;
  return t;
}
function add(parent, child, sizing) {
  parent.appendChild(child);
  if (sizing === 'fill') {
    if (child.type === 'TEXT') child.textAutoResize = 'HEIGHT';
    child.layoutSizingHorizontal = 'FILL';
  }
  return child;
}
function svg(markup, name) { const n = figma.createNodeFromSvg(markup); n.name = name; return n; }
function rebind(node, map) {
  // replace hex fills in an imported SVG with variable-bound paints
  const all = [node].concat(node.findAll ? node.findAll(() => true) : []);
  for (const n of all) {
    if (!('fills' in n) || !Array.isArray(n.fills) || !n.fills.length) continue;
    const f = n.fills[0];
    if (f.type !== 'SOLID') continue;
    const hex = '#' + [f.color.r, f.color.g, f.color.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
    if (map[hex]) n.fills = [paint(map[hex])];
  }
}

// ---------- page + placement ----------
let cursorY = 0;
function place(node, page, gapAfter) {
  page.appendChild(node);
  node.x = 0;
  node.y = cursorY;
  cursorY += node.height + (gapAfter || 120);
  return node;
}
function set(components, name, page, cols, desc) {
  const s = figma.combineAsVariants(components, page);
  s.name = name;
  layout(s, 'HORIZONTAL', { gap: 24, keepFill: true });
  s.layoutWrap = 'WRAP';
  s.counterAxisSpacing = 24;
  s.paddingLeft = s.paddingRight = s.paddingTop = s.paddingBottom = 32;
  if (cols) width(s, cols);
  if (desc) s.description = desc;
  return s;
}

// ---------- shapes ----------
const STAR_FLAG = '137.5,100 153.047,105.052 153.047,121.399 162.656,108.174 178.203,113.225 168.594,100 178.203,86.775 162.656,91.826 153.047,78.601 153.047,94.948';
const STAR_EMB = '39.75,50 52.499,54.142 52.499,67.547 60.378,56.702 73.126,60.845 65.247,50 73.126,39.155 60.378,43.298 52.499,32.453 52.499,45.858';
const FLAG_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="48" viewBox="0 0 300 200"><rect width="300" height="200" fill="#C8102E"/><circle cx="150" cy="100" r="50" fill="#FFFFFF"/><circle cx="150" cy="100" r="37.5" fill="#C8102E"/><circle cx="160" cy="100" r="30" fill="#FFFFFF"/><polygon points="${STAR_FLAG}" fill="#C8102E"/></svg>`;
const EMB_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#C8102E"/><circle cx="50" cy="50" r="41" fill="#FFFFFF"/><circle cx="50" cy="50" r="30.75" fill="#C8102E"/><circle cx="58.2" cy="50" r="24.6" fill="#FFFFFF"/><polygon points="${STAR_EMB}" fill="#C8102E"/></svg>`;
const TILE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="#FBF7EC"/><path d="M0 0h9a9 9 0 0 1-9 9z" fill="#1F4E9A"/><path d="M32 0v9a9 9 0 0 1-9-9z" fill="#1F4E9A"/><path d="M0 32v-9a9 9 0 0 1 9 9z" fill="#1F4E9A"/><path d="M32 32h-9a9 9 0 0 1 9-9z" fill="#1F4E9A"/><path d="M12 0h8l-4 4z" fill="#E3A72F"/><path d="M12 32h8l-4-4z" fill="#E3A72F"/><path d="M0 12v8l4-4z" fill="#E3A72F"/><path d="M32 12v8l-4-4z" fill="#E3A72F"/><rect x="9.5" y="9.5" width="13" height="13" fill="#2E7D5B" stroke="#4A2C2A" stroke-width="0.75"/><rect x="9.5" y="9.5" width="13" height="13" fill="#2E7D5B" stroke="#4A2C2A" stroke-width="0.75" transform="rotate(45 16 16)"/><circle cx="16" cy="16" r="3" fill="#E3A72F"/></svg>`;
const LOZ = (fillOn) => `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12"><path d="M6 0.4 11.6 6 6 11.6 0.4 6Z" ${fillOn ? 'fill="#000000"' : 'fill="none" stroke="#000000" stroke-width="1.5"'}/></svg>`;
const ARROW = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5"/><path d="m11 6-6 6 6 6"/></svg>`;
const CHEV = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>`;
function tint(node, token, strokeOnly) {
  for (const n of node.findAll(() => true)) {
    if ('strokes' in n && n.strokes.length) n.strokes = [paint(token)];
    if (!strokeOnly && 'fills' in n && Array.isArray(n.fills) && n.fills.length) n.fills = [paint(token)];
  }
}

// ---------- components ----------
const C = {};

async function identity(page) {
  // Flag + Emblem
  const flag = figma.createComponentFromNode(svg(FLAG_SVG, 'Flag'));
  rebind(flag, { '#C8102E': 'ahmar' });
  flag.description = 'National flag, geometry from Organic Law 99-56 (30 June 1999). Never recolour, crop or redraw.';
  const emb = figma.createComponentFromNode(svg(EMB_SVG, 'Emblem'));
  rebind(emb, { '#C8102E': 'ahmar' });
  emb.description = 'The State’s mark: white disc, crescent and star in a red ring. Centre of the Letterhead and Footer.';
  C.flag = flag; C.emblem = emb;
  const marks = AL('HORIZONTAL', { name: 'Marks', gap: 48, align: 'CENTER' });
  marks.appendChild(flag); marks.appendChild(emb);
  place(marks, page);

  // Tile + Frieze
  const tile = figma.createComponentFromNode(svg(TILE_SVG, 'Qallaline tile'));
  rebind(tile, { '#FBF7EC': 'zellij-glaze', '#1F4E9A': 'zellij-cobalt', '#E3A72F': 'zellij-ochre', '#2E7D5B': 'zellij-green' });
  for (const n of tile.findAll((x) => 'strokes' in x && x.strokes.length)) n.strokes = [paint('zellij-manganese')];
  tile.description = 'One Qallaline tile. Only for the Frieze, covers and empty states.';
  C.tile = tile;
  place(tile, page, 48);
  const frieze = figma.createComponent();
  layout(frieze, 'HORIZONTAL', { name: 'Frieze' });
  for (let i = 0; i < 45; i++) frieze.appendChild(tile.createInstance());
  frieze.clipsContent = true;
  width(frieze, 1440);
  frieze.primaryAxisSizingMode = 'FIXED';
  frieze.strokes = [paint('zellij-manganese')];
  frieze.strokeTopWeight = 2; frieze.strokeBottomWeight = 2; frieze.strokeLeftWeight = 0; frieze.strokeRightWeight = 0;
  frieze.strokeAlign = 'INSIDE';
  frieze.description = 'The Qallaline band above every footer. The one rich moment of the system. Never recolour.';
  C.frieze = frieze;
  place(frieze, page);

  // Official banner
  const ob = figma.createComponent();
  layout(ob, 'HORIZONTAL', { name: 'OfficialBanner', px: 'space/4', py: 'space/2', justify: 'SPACE_BETWEEN', align: 'CENTER', fill: 'nuit' });
  width(ob, 1440); ob.primaryAxisSizingMode = 'FIXED';
  add(ob, await T('Site officiel de la République tunisienne · .gov.tn', 'Text/Body S', 'on-nuit', { name: 'FR', size: 13 }));
  const mini = flag.createInstance(); mini.resize(24, 16); ob.appendChild(mini);
  add(ob, await T('موقع رسمي للجمهورية التونسية · .gov.tn', 'Text/Body S', 'on-nuit', { name: 'AR', size: 13, align: 'RIGHT' }));
  ob.description = 'Top of every page of a real public service. Arabic right, French left in every language. Reserved for Tunisian public bodies.';
  C.banner = ob;
  place(ob, page);

  // Letterhead
  const lh = figma.createComponent();
  layout(lh, 'VERTICAL', { name: 'Letterhead', fill: 'waraq' });
  width(lh, 1440);
  const top = AL('HORIZONTAL', { name: 'Faces', px: 'space/4', py: 'space/5', justify: 'SPACE_BETWEEN', align: 'CENTER' });
  add(lh, top, 'fill');
  const fr = AL('VERTICAL', { name: 'French face', align: 'MIN' });
  add(fr, await T('République tunisienne', 'Text/Body S', 'ink-muted', { name: 'State FR', size: 13 }));
  add(fr, await T('Ministère de l’Exemple', 'Text/Heading 3', 'ink', { name: 'Ministry FR', size: 17 }));
  const ar = AL('VERTICAL', { name: 'Arabic face', align: 'MAX' });
  add(ar, await T('الجمهورية التونسية', 'Text/Body S', 'ink-muted', { name: 'State AR', size: 13, align: 'RIGHT' }));
  add(ar, await T('وزارة النموذج', 'Text/Heading 3', 'ink', { name: 'Ministry AR', size: 17, align: 'RIGHT' }));
  top.appendChild(fr); top.appendChild(emb.createInstance()); top.appendChild(ar);
  const nav = AL('HORIZONTAL', { name: 'Nav', px: 'space/4', gap: 'space/5', align: 'CENTER', justify: 'SPACE_BETWEEN' });
  nav.strokes = [paint('line')]; nav.strokeTopWeight = 1; nav.strokeBottomWeight = 1; nav.strokeLeftWeight = 0; nav.strokeRightWeight = 0;
  add(lh, nav, 'fill');
  nav.counterAxisSizingMode = 'FIXED'; nav.resize(nav.width, 52);
  const langs = AL('HORIZONTAL', { name: 'Languages', gap: 'space/3', align: 'CENTER' });
  add(langs, await T('English', 'Text/Body S', 'azreg', { underline: true }));
  add(langs, await T('Français', 'Text/Body S', 'azreg', { underline: true }));
  add(langs, await T('عربي', 'Text/Body S', 'ink'));
  const links = AL('HORIZONTAL', { name: 'Links', gap: 'space/5', align: 'CENTER' });
  for (const l of ['اتصل بنا', 'الإعلانات', 'البلديات', 'الخدمات']) add(links, await T(l, 'Text/Label', 'ink', { name: 'Link' }));
  nav.appendChild(langs); nav.appendChild(links);
  lh.description = 'Header of every public site: French left, Arabic right, emblem centre, fixed in every language. Up to 5 links.';
  C.letterhead = lh;
  place(lh, page);

  // Bilingual title
  const bt = figma.createComponent();
  layout(bt, 'HORIZONTAL', { name: 'BilingualTitle', gap: 'space/5', align: 'MAX' });
  width(bt, 1056);
  const btFr = await T('Services municipaux', 'Text/Heading 2', 'ink-muted', { name: 'FR', size: 28 });
  add(bt, btFr, 'fill');
  const rule = figma.createRectangle(); rule.name = 'Rule'; rule.resize(1, 56); fill(rule, 'line'); bt.appendChild(rule);
  const btAr = await T('الخدمات البلدية', 'Display/L', 'ink', { name: 'AR', align: 'RIGHT' });
  add(bt, btAr, 'fill');
  bt.description = 'Page title in two faces: Arabic right in Reem Kufi, French left. Portal homes and section heroes only.';
  C.btitle = bt;
  place(bt, page);

  // Footer
  const ft = figma.createComponent();
  layout(ft, 'VERTICAL', { name: 'Footer' });
  width(ft, 1440);
  const fz = frieze.createInstance(); add(ft, fz, 'fill');
  const night = AL('VERTICAL', { name: 'Night', px: 'space/6', py: 'space/6', gap: 'space/5', fill: 'nuit', align: 'MAX' });
  add(ft, night, 'fill');
  const who = AL('HORIZONTAL', { name: 'Institution', gap: 'space/3', align: 'CENTER' });
  const whoText = AL('VERTICAL', { align: 'MAX' });
  add(whoText, await T('وزارة النموذج', 'Text/Label', 'on-nuit', { name: 'Ministry', align: 'RIGHT' }));
  add(whoText, await T('الجمهورية التونسية', 'Text/Body S', 'on-nuit-muted', { align: 'RIGHT' }));
  const e2 = emb.createInstance(); e2.resize(40, 40);
  who.appendChild(whoText); who.appendChild(e2);
  night.appendChild(who);
  const fl = AL('HORIZONTAL', { name: 'Links', gap: 'space/5' });
  for (const l of ['اتصل بنا', 'البيانات القانونية', 'حماية المعطيات الشخصية', 'إمكانية النفاذ']) add(fl, await T(l, 'Text/Body S', 'on-nuit-muted', { underline: true }));
  night.appendChild(fl);
  add(night, await T('© 2026 الجمهورية التونسية · المحتوى متاح بترخيص مفتوح', 'Text/Body S', 'on-nuit-muted', { name: 'Legal', align: 'RIGHT' }), 'fill');
  ft.description = 'Frieze, then the night footer: institution, accessibility and personal-data links, legal line.';
  C.footer = ft;
  place(ft, page);
}

async function lozenges(page) {
  const tones = [['Info', 'azreg', false], ['Done', 'akhdher', true], ['Attention', 'asfer', true], ['Error', 'qarmez', true], ['Received', 'ink-muted', false]];
  const comps = [];
  for (const [n, tok, solid] of tones) {
    const c = figma.createComponentFromNode(svg(LOZ(solid), 'Tone=' + n));
    tint(c, tok, !solid);
    comps.push(c);
  }
  C.loz = set(comps, 'Lozenge', page, null, 'The tile diamond: the only status mark. Always beside a word.');
  place(C.loz, page);
}

async function buttons(page) {
  const variants = [['Primary', 'قدّم المطلب'], ['Secondary', 'احفظ المسودة'], ['Quiet', 'رجوع'], ['Danger', 'احذف المسودة']];
  const states = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'];
  const comps = [];
  for (const [v, label] of variants) for (const s of states) {
    const b = figma.createComponent();
    layout(b, 'HORIZONTAL', { name: 'Variant=' + v + ', State=' + s, px: v === 'Quiet' ? 'space/2' : 'space/5', gap: 'space/3', align: 'CENTER', justify: 'CENTER' });
    b.counterAxisSizingMode = 'FIXED'; b.resize(b.width, 48); b.primaryAxisSizingMode = 'AUTO';
    radius(b, 'radius/control');
    let bg = null, fg = 'ink', line = null;
    if (v === 'Primary') { bg = s === 'Hover' || s === 'Pressed' ? 'azreg-deep' : 'azreg'; fg = 'on-azreg'; }
    if (v === 'Secondary') { bg = s === 'Hover' || s === 'Pressed' ? 'waraq-deep' : null; fg = 'ink'; line = 'ink'; }
    if (v === 'Quiet') { fg = 'azreg'; }
    if (v === 'Danger') { fg = 'qarmez'; line = 'qarmez'; }
    if (s === 'Disabled') { bg = 'waraq-deep'; fg = 'ink-muted'; line = null; }
    fill(b, bg);
    if (line) stroke(b, line, 1.5);
    if (s === 'Focus') { b.strokes = [paint('focus')]; b.strokeWeight = 3; b.strokeAlign = 'OUTSIDE'; }
    const icon = svg(ARROW, 'Icon'); tint(icon, fg, true);
    b.appendChild(icon);
    b.appendChild(await T(label, 'Text/Label', fg, { name: 'Label', underline: v === 'Quiet' }));
    comps.push(b);
  }
  const s = set(comps, 'Button', page, 1100, 'Verb first. One Primary per screen, in azreg. Red is never an action. Icon on for continue buttons. RTL: icon on the left; for LTR, reverse the layers.');
  const showIcon = s.addComponentProperty('Show icon', 'BOOLEAN', false);
  for (const v of s.children) {
    const ic = v.findOne((n) => n.name === 'Icon');
    if (ic) ic.componentPropertyReferences = { visible: showIcon };
  }
  C.button = s;
  place(s, page);
}

async function fieldHead(parent, number, label) {
  const head = AL('HORIZONTAL', { name: 'Head', gap: 'space/2', align: 'CENTER', justify: 'MAX' });
  add(head, await T(label, 'Text/Label', 'ink', { name: 'Label', align: 'RIGHT' }));
  add(head, await T(number, 'Typed/Field number', 'ink-muted', { name: 'Number' }));
  add(parent, head, 'fill');
}

async function fields(page) {
  // TextField
  const tf = [];
  for (const st of ['Default', 'Filled', 'Error']) {
    const f = figma.createComponent();
    layout(f, 'VERTICAL', { name: 'State=' + st, gap: 'space/2', align: 'MAX' });
    width(f, 420);
    await fieldHead(f, '02', 'الاسم واللقب');
    add(f, await T('كما هما مكتوبان على بطاقة التعريف', 'Text/Body S', 'ink-muted', { name: 'Hint', align: 'RIGHT' }), 'fill');
    if (st === 'Error') {
      const er = AL('HORIZONTAL', { name: 'Error', gap: 'space/2', align: 'CENTER', justify: 'MAX' });
      add(er, await T('أدخل الاسم كما هو في بطاقة التعريف', 'Text/Label', 'qarmez', { name: 'Message', align: 'RIGHT' }));
      const lz = C.loz.children.find((c) => c.name === 'Tone=Error').createInstance(); er.appendChild(lz);
      add(f, er, 'fill');
    }
    const box = AL('HORIZONTAL', { name: 'Input', px: 'space/3', align: 'CENTER', justify: 'MAX', fill: 'waraq' });
    box.counterAxisSizingMode = 'FIXED'; box.resize(420, 48);
    radius(box, 'radius/control');
    stroke(box, st === 'Error' ? 'qarmez' : 'line-strong', st === 'Error' ? 2 : 1.5);
    add(box, await T(st === 'Default' ? ' ' : 'سلمى بن عمر', 'Text/Body', 'ink', { name: 'Value', align: 'RIGHT' }));
    add(f, box, 'fill');
    tf.push(f);
  }
  C.textfield = set(tf, 'TextField', page, 1500, 'Numbered like a paper form. Label always visible; error above the box, led by a crimson lozenge, says how to fix.');
  place(C.textfield, page);

  // CinField
  const cf = [];
  for (const [st, val] of [['Empty', ''], ['Partial', '0841'], ['Filled', '08412375'], ['Error', '0841237']]) {
    const f = figma.createComponent();
    layout(f, 'VERTICAL', { name: 'State=' + st, gap: 'space/2', align: 'MAX' });
    width(f, 360);
    await fieldHead(f, '01', 'رقم بطاقة التعريف الوطنية');
    add(f, await T(st === 'Error' ? 'الرقم يتكون من 8 أرقام' : '8 أرقام', 'Text/Body S', st === 'Error' ? 'qarmez' : 'ink-muted', { name: 'Hint', align: 'RIGHT' }), 'fill');
    const comb = AL('HORIZONTAL', { name: 'Comb', fill: 'waraq' });
    radius(comb, 'radius/control');
    stroke(comb, st === 'Error' ? 'qarmez' : 'line-strong', st === 'Error' ? 2 : 1.5);
    for (let i = 0; i < 8; i++) {
      const cell = AL('HORIZONTAL', { name: 'Cell', align: 'CENTER', justify: 'CENTER' });
      cell.resize(40, 52); cell.primaryAxisSizingMode = 'FIXED'; cell.counterAxisSizingMode = 'FIXED';
      if (i < 7) { cell.strokes = [paint('line')]; cell.strokeRightWeight = 1; cell.strokeLeftWeight = 0; cell.strokeTopWeight = 0; cell.strokeBottomWeight = 0; }
      add(cell, await T(val[i] || ' ', 'Typed/Reference', 'ink', { name: 'Digit', size: 22 }));
      comb.appendChild(cell);
    }
    f.appendChild(comb);
    cf.push(f);
  }
  C.cin = set(cf, 'CinField', page, 1600, 'The 8-digit national ID in eight boxes, over one real input in code. Ask only when the service needs it.');
  place(C.cin, page);

  // Choice item
  const ch = [];
  for (const type of ['Radio', 'Checkbox']) for (const on of ['True', 'False']) {
    const c = figma.createComponent();
    layout(c, 'HORIZONTAL', { name: 'Type=' + type + ', Checked=' + on, gap: 'space/3', align: 'CENTER' });
    c.counterAxisSizingMode = 'FIXED'; c.resize(c.width, 44);
    add(c, await T('بالبريد', 'Text/Body', 'ink', { name: 'Label', align: 'RIGHT' }));
    const mark = figma.createFrame(); mark.name = 'Mark'; mark.resize(24, 24);
    if (type === 'Radio') { mark.cornerRadius = 12; } else radius(mark, 'radius/control');
    fill(mark, on === 'True' && type === 'Checkbox' ? 'ink' : 'waraq');
    stroke(mark, on === 'True' ? 'ink' : 'line-strong', 1.5);
    if (on === 'True' && type === 'Radio') { const d = figma.createEllipse(); d.resize(10, 10); d.x = 7; d.y = 7; fill(d, 'ink'); mark.appendChild(d); }
    if (on === 'True' && type === 'Checkbox') { const tick = svg('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5 5 9 13 1" stroke="#FFFFFF" stroke-width="2"/></svg>', 'Tick'); tick.x = 5; tick.y = 7; tint(tick, 'waraq', true); mark.appendChild(tick); }
    c.appendChild(mark);
    ch.push(c);
  }
  C.choice = set(ch, 'Choice', page, 900, 'One option of a Choices group (radio or checkbox). Put several in a vertical stack under a numbered legend.');
  place(C.choice, page);
}

async function feedback(page) {
  const keys = { Info: ['ملاحظة', 'azreg'], Done: ['تمّ', 'akhdher'], Attention: ['انتبه', 'asfer'], Error: ['خطأ', 'qarmez'] };
  const notes = [];
  for (const tone of Object.keys(keys)) {
    const n = figma.createComponent();
    layout(n, 'HORIZONTAL', { name: 'Tone=' + tone, gap: 'space/5', py: 'space/4', align: 'MIN' });
    width(n, 640);
    const line = tone === 'Error' ? 2 : 1;
    n.strokes = [paint(tone === 'Error' ? 'qarmez' : 'line')]; n.strokeTopWeight = line; n.strokeBottomWeight = line; n.strokeLeftWeight = 0; n.strokeRightWeight = 0;
    const body = AL('VERTICAL', { name: 'Body', gap: 'space/1', align: 'MAX' });
    add(body, await T(tone === 'Error' ? 'حقلان يجب إصلاحهما' : 'وصل مطلبك', 'Text/Label', 'ink', { name: 'Title', align: 'RIGHT' }), 'fill');
    add(body, await T('يمكنك متابعة مطلبك في أي وقت برقم المرجع.', 'Text/Body', 'ink', { name: 'Message', align: 'RIGHT' }), 'fill');
    add(n, body, 'fill');
    const key = AL('HORIZONTAL', { name: 'Key', gap: 'space/2', align: 'CENTER' });
    key.resize(120, key.height); key.primaryAxisSizingMode = 'FIXED'; key.primaryAxisAlignItems = 'MAX';
    add(key, await T(keys[tone][0], 'Text/Label', keys[tone][1], { name: 'Keyword' }));
    key.appendChild(C.loz.children.find((c) => c.name === 'Tone=' + tone).createInstance());
    n.appendChild(key);
    notes.push(n);
  }
  C.note = set(notes, 'Note', page, 1400, 'A memo typed into the page: ruled above and below, keyword in the margin. No box, no tint. Error: 2px crimson rules, takes focus.');
  const showTitle = C.note.addComponentProperty('Show title', 'BOOLEAN', true);
  for (const v of C.note.children) { const t = v.findOne((x) => x.name === 'Title'); if (t) t.componentPropertyReferences = { visible: showTitle }; }
  place(C.note, page);

  const st = [];
  for (const [tone, word, lz] of [['Received', 'وصل', 'Received'], ['Pending', 'قيد الدرس', 'Attention'], ['Accepted', 'مقبول', 'Done'], ['Refused', 'مرفوض', 'Error'], ['Info', 'جديد', 'Info']]) {
    const s = figma.createComponent();
    layout(s, 'HORIZONTAL', { name: 'Tone=' + tone, gap: 'space/2', align: 'CENTER' });
    add(s, await T(word, 'Text/Body S', 'ink', { name: 'Word', size: 15 }));
    s.appendChild(C.loz.children.find((c) => c.name === 'Tone=' + lz).createInstance());
    st.push(s);
  }
  C.status = set(st, 'Status', page, null, 'Where a request stands: lozenge + word, in ink. For the final answer use the Stamp.');
  place(C.status, page);

  const stamps = [];
  for (const [tone, ar, fr, tok] of [['Accepted', 'مقبول', 'ACCEPTÉ', 'akhdher'], ['Refused', 'مرفوض', 'REFUSÉ', 'qarmez'], ['Pending', 'قيد الدرس', 'EN COURS', 'asfer'], ['Received', 'وصل', 'REÇU', 'azreg']]) {
    const c = figma.createComponent(); c.name = 'Tone=' + tone; c.resize(260, 150); c.fills = [];
    const ink = AL('VERTICAL', { name: 'Ink', px: 'space/2', py: 'space/2' });
    ink.cornerRadius = 7; stroke(ink, tok, 3.5);
    const inner = AL('VERTICAL', { name: 'Inner', px: 'space/5', py: 'space/2', gap: 0, align: 'CENTER' });
    inner.cornerRadius = 3; stroke(inner, tok, 1.25);
    inner.resize(216, 100); inner.counterAxisSizingMode = 'FIXED'; inner.primaryAxisSizingMode = 'FIXED'; inner.primaryAxisAlignItems = 'CENTER';
    add(inner, await T(ar, 'Display/L', tok, { name: 'Arabic', size: 38 }));
    add(inner, await T(fr, 'Text/Label', tok, { name: 'French', size: 15, tracking: 14 }));
    add(inner, await T('12.12.2026', 'Typed/Field number', tok, { name: 'Date', size: 11 }));
    ink.appendChild(inner);
    c.appendChild(ink);
    ink.rotation = 5; ink.x = 8; ink.y = 26;
    stamps.push(c);
  }
  C.stamp = set(stamps, 'Stamp', page, null, 'The verdict in worn ink. Once, on the answer page. Add a noise mask on “Ink” for the worn effect. Write the decision in text too.');
  place(C.stamp, page);
}

async function navigation(page) {
  const bc = figma.createComponent();
  layout(bc, 'HORIZONTAL', { name: 'Breadcrumb', gap: 'space/2', align: 'CENTER' });
  const parts = [['مضمون ولادة', 'ink-muted', false], ['/', 'line-strong', false], ['الحالة المدنية', 'ink', true], ['/', 'line-strong', false], ['الخدمات', 'ink', true], ['/', 'line-strong', false], ['الرئيسية', 'ink', true]];
  for (const [t, c, u] of parts) add(bc, await T(t, 'Text/Body S', c, { underline: u }));
  bc.description = 'Path from home, separated by slashes, nothing to mirror. Last item is the current page.';
  C.crumbs = bc;
  place(bc, page);

  const steps = [];
  for (let cur = 1; cur <= 4; cur++) {
    const s = figma.createComponent();
    layout(s, 'VERTICAL', { name: 'Current=' + cur, gap: 'space/3', align: 'MAX' });
    width(s, 480);
    const lab = AL('HORIZONTAL', { name: 'Folio', gap: 'space/3', align: 'CENTER' });
    add(lab, await T(['الهوية', 'العنوان', 'الوثائق', 'التأكيد'][cur - 1], 'Text/Label', 'ink', { name: 'Step name' }));
    add(lab, await T('الصفحة ' + cur + ' من 4', 'Text/Body S', 'ink-muted', { name: 'Folio' }));
    s.appendChild(lab);
    const track = AL('HORIZONTAL', { name: 'Track', gap: 4 });
    add(s, track, 'fill');
    for (let i = 4; i >= 1; i--) {
      const seg = figma.createRectangle(); seg.name = 'Segment'; seg.resize(10, 4);
      fill(seg, i < cur ? 'ink' : i === cur ? 'azreg' : 'line');
      track.appendChild(seg); seg.layoutGrow = 1;
    }
    steps.push(s);
  }
  C.steps = set(steps, 'Steps', page, 1100, 'Folio of a multi-page form: ink = done, azreg = here, line = to do. Fills from the reading start (right in Arabic).');
  place(C.steps, page);

  const ls = [];
  for (const cur of ['AR', 'FR', 'EN']) {
    const c = figma.createComponent();
    layout(c, 'HORIZONTAL', { name: 'Current=' + cur, gap: 'space/3', align: 'CENTER' });
    for (const [code, label] of [['EN', 'English'], ['FR', 'Français'], ['AR', 'عربي']]) {
      add(c, await T(label, 'Text/Body S', code === cur ? 'ink' : 'azreg', { underline: code !== cur, name: code }));
    }
    ls.push(c);
  }
  C.lang = set(ls, 'LanguageSwitch', page, null, 'Languages as words in their own script, never flags. Links to the same page in the other language.');
  place(C.lang, page);
}

async function content(page) {
  const row = figma.createComponent();
  layout(row, 'HORIZONTAL', { name: 'ServiceRow', px: 'space/4', py: 'space/4', gap: 'space/4', align: 'MIN', fill: 'waraq' });
  width(row, 720);
  row.strokes = [paint('line')]; row.strokeBottomWeight = 1; row.strokeTopWeight = 0; row.strokeLeftWeight = 0; row.strokeRightWeight = 0;
  const go = svg(CHEV, 'Chevron'); tint(go, 'ink-muted', true); row.appendChild(go);
  const meta = AL('VERTICAL', { name: 'Meta', align: 'MIN' });
  add(meta, await T('24 ساعة', 'Text/Body S', 'ink', { name: 'Delay' }));
  add(meta, await T('مجاني', 'Text/Body S', 'ink-muted', { name: 'Fee' }));
  row.appendChild(meta);
  const main = AL('VERTICAL', { name: 'Main', align: 'MAX' });
  add(main, await T('استخراج مضمون ولادة', 'Text/Heading 3', 'ink', { name: 'Title', align: 'RIGHT' }), 'fill');
  add(main, await T('لك أو لأحد أبنائك، يُرسل بالبريد أو يُسحب من البلدية', 'Text/Body S', 'ink-muted', { name: 'Description', align: 'RIGHT' }), 'fill');
  add(row, main, 'fill');
  add(row, await T('01', 'Typed/Field number', 'ink-muted', { name: 'Number' }));
  row.description = 'One row of the ServiceRegister. Stack rows under a 1.5px ink rule. The whole row is the link.';
  C.row = row;
  place(row, page);
}

async function template(page) {
  const pageFrame = AL('VERTICAL', { name: 'Student portal, concept (not an official site)', fill: 'jir', align: 'CENTER' });
  width(pageFrame, 1440);
  const rib = AL('HORIZONTAL', { name: 'Concept ribbon', py: 'space/1', justify: 'CENTER', fill: 'ink' });
  add(pageFrame, rib, 'fill');
  add(rib, await T('نموذج تصميم تجريبي, ليس الموقع الرسمي للوزارة · Concept de design, pas le site officiel', 'Text/Body S', 'jir', { size: 13 }));
  add(pageFrame, C.banner.createInstance(), 'fill');
  const lh = C.letterhead.createInstance(); add(pageFrame, lh, 'fill');
  const setText = (node, name, value) => { const t = node.findOne((n) => n.type === 'TEXT' && n.name === name); if (t) t.characters = value; };
  setText(lh, 'Ministry AR', 'وزارة التعليم العالي والبحث العلمي');
  setText(lh, 'Ministry FR', 'Ministère de l’Enseignement supérieur et de la Recherche scientifique');
  const main = AL('VERTICAL', { name: 'Main', px: 'space/6', py: 'space/8', gap: 'space/6', align: 'MAX' });
  width(main, 1120);
  pageFrame.appendChild(main);
  const bt = C.btitle.createInstance(); add(main, bt, 'fill');
  setText(bt, 'AR', 'بوابة الطالب'); setText(bt, 'FR', 'Portail de l’étudiant');
  add(main, await T('التوجيه، المنحة، السكن والشهائد: كل خدماتك الجامعية في مكان واحد، بنفس الآجال في كل الجامعات.', 'Text/Body L', 'ink', { align: 'RIGHT' }), 'fill');
  const nt = C.note.children.find((c) => c.name === 'Tone=Attention').createInstance(); add(main, nt, 'fill');
  setText(nt, 'Message', 'تُقبل مطالب السكن الجامعي عبر هذه البوابة فقط.');
  nt.setProperties({ [Object.keys(nt.componentProperties).find((k) => k.startsWith('Show title'))]: false });
  add(main, await T('الخدمات الجامعية', 'Text/Heading 2', 'ink', { align: 'RIGHT' }), 'fill');
  const reg = AL('VERTICAL', { name: 'ServiceRegister' });
  reg.strokes = [paint('ink')]; reg.strokeTopWeight = 1.5; reg.strokeBottomWeight = 0; reg.strokeLeftWeight = 0; reg.strokeRightWeight = 0;
  add(main, reg, 'fill');
  const rows = [['التوجيه الجامعي', 'اختيار الشعب وترتيب الرغبات بعد الباكالوريا', 'حسب الرزنامة', 'مجاني'], ['المنحة الجامعية', 'طلب المنحة أو القرض الجامعي ومتابعته', '30 يومًا', 'مجاني'], ['السكن الجامعي', 'مطلب سكن في المبيتات الجامعية العمومية', '15 يومًا', 'مجاني'], ['معادلة الشهائد', 'للشهائد المتحصل عليها من خارج تونس', '60 يومًا', 'حسب الملف'], ['شهادة ترسيم', 'تُستخرج من حسابك الجامعي وتُطبع في الحين', 'فوري', 'مجاني']];
  for (let i = 0; i < rows.length; i++) {
    const r = C.row.createInstance(); add(reg, r, 'fill');
    setText(r, 'Title', rows[i][0]); setText(r, 'Description', rows[i][1]); setText(r, 'Delay', rows[i][2]); setText(r, 'Fee', rows[i][3]); setText(r, 'Number', String(i + 1).padStart(2, '0'));
  }
  const ft = C.footer.createInstance(); add(pageFrame, ft, 'fill');
  setText(ft, 'Ministry', 'وزارة التعليم العالي والبحث العلمي');
  setText(ft, 'Legal', 'نموذج تصميم تجريبي بنظام بوابة · ليس الموقع الرسمي للوزارة');
  place(pageFrame, page);
}

async function cover(page) {
  const f = AL('VERTICAL', { name: 'Cover', px: 'space/8', py: 'space/8', gap: 'space/5', fill: 'jir' });
  width(f, 1600);
  add(f, await T('Bawaba', 'Display/XL', 'ink', { size: 160 }));
  add(f, await T('بوابة', 'Display/XL', 'azreg', { size: 120 }));
  add(f, await T('Paper, ink and tile for Tunisia’s public services, Figma library', 'Text/Body L', 'ink-muted'));
  add(f, await T('Independent community proposal · MIT / CC BY 4.0 · not issued by the Government of Tunisia', 'Text/Body S', 'ink-muted'));
  const fz = C.frieze.createInstance(); add(f, fz, 'fill');
  f.counterAxisSizingMode = 'FIXED';
  place(f, page);
}

// ---------- v2.1: Tunisian fields, upload, summary, navigation, records ----------
function sides(node, token, t, r, b, l) {
  node.strokes = [paint(token)]; node.strokeAlign = 'INSIDE';
  node.strokeTopWeight = t; node.strokeRightWeight = r; node.strokeBottomWeight = b; node.strokeLeftWeight = l;
}
const isAr = (s) => /[؀-ۿ]/.test(s);
async function TX(chars, style, color, o) { o = Object.assign({}, o); if (!o.align) o.align = isAr(chars) ? 'RIGHT' : 'LEFT'; return T(chars, style, color, o); }
function loz(tone) { return C.loz.children.find((c) => c.name === 'Tone=' + tone).createInstance(); }
function btn(variant, label) {
  const i = C.button.children.find((c) => c.name === 'Variant=' + variant + ', State=Default').createInstance();
  const t = i.findOne((n) => n.type === 'TEXT'); if (t) t.characters = label;
  return i;
}
function statusOf(tone) { return C.status.children.find((c) => c.name === 'Tone=' + tone).createInstance(); }
function textProps(s, names) {
  for (const nm of names) {
    const first = s.children[0].findOne((n) => n.type === 'TEXT' && n.name === nm);
    if (!first) continue;
    const key = s.addComponentProperty(nm, 'TEXT', first.characters);
    for (const v of s.children) { const t = v.findOne((n) => n.type === 'TEXT' && n.name === nm); if (t) t.componentPropertyReferences = { characters: key }; }
  }
}
async function head2(label, number) {
  const h = AL('HORIZONTAL', { name: 'Head', gap: 'space/2', justify: 'MAX', align: 'CENTER' });
  add(h, await TX(label, 'Text/Label', 'ink', { name: 'Label' }));
  add(h, await TX(number, 'Typed/Field number', 'ink-muted', { name: 'Number' }));
  return h;
}
async function errRow(msg) {
  const e = AL('HORIZONTAL', { name: 'Error', gap: 'space/2', justify: 'MAX', align: 'CENTER' });
  const t = await TX(msg, 'Text/Label', 'qarmez', { name: 'Error message' });
  e.appendChild(t); e.appendChild(loz('Error'));
  return e;
}
async function shell(name, label, number, hint, body, state, err, w) {
  const c = figma.createComponent();
  layout(c, 'VERTICAL', { name, gap: 'space/2', align: 'MAX' });
  width(c, w || 400);
  add(c, await head2(label, number), 'fill');
  if (hint) add(c, await TX(hint, 'Text/Body S', 'ink-muted', { name: 'Hint' }), 'fill');
  if (state === 'Error' && err) { const e = await errRow(err); add(c, e, 'fill'); const m = e.children[0]; m.textAutoResize = 'HEIGHT'; m.layoutSizingHorizontal = 'FILL'; }
  for (const b of [].concat(body)) add(c, b);
  return c;
}
function box(state, name) {
  const b = AL('HORIZONTAL', { name: name || 'Input', align: 'CENTER', justify: 'CENTER', fill: 'waraq' });
  stroke(b, state === 'Error' ? 'qarmez' : 'line-strong', state === 'Error' ? 2 : 1.5);
  radius(b, 'radius/control'); b.clipsContent = true;
  return b;
}
async function comb(n, digits, state, cw, ch, size) {
  const f = box(state, 'Comb'); f.itemSpacing = 0;
  for (let i = 0; i < n; i++) {
    const cell = AL('HORIZONTAL', { name: 'Cell ' + (i + 1), align: 'CENTER', justify: 'CENTER' });
    cell.resize(cw, ch); cell.primaryAxisSizingMode = 'FIXED'; cell.counterAxisSizingMode = 'FIXED';
    if (i > 0) sides(cell, 'line', 0, 0, 0, 1);
    add(cell, await T((digits || '')[i] || ' ', 'Typed/Reference', 'ink', { name: 'Digit', align: 'CENTER', size: size || 22 }));
    f.appendChild(cell);
  }
  return f;
}
async function seg(chars, n, caption, state) {
  const w = AL('VERTICAL', { name: 'Segment', gap: 'space/1', align: 'CENTER' });
  const b = box(state, 'Box'); b.resize(Math.round(n * 12.4 + 28), 48); b.primaryAxisSizingMode = 'FIXED'; b.counterAxisSizingMode = 'FIXED';
  add(b, await T(chars || ' ', 'Typed/Reference', 'ink', { name: 'Value', align: 'CENTER', size: 20 }));
  w.appendChild(b);
  add(w, await T(caption, 'Text/Body S', 'ink-muted', { name: 'Caption', align: 'CENTER' }));
  return w;
}
const S3 = ['Default', 'Filled', 'Error'];

async function tunisianFields(page) {
  let comps = [];
  for (const s of S3) {
    const v = s === 'Default' ? ['', '', ''] : s === 'Filled' ? ['07', '03', '1994'] : ['31', '02', '1994'];
    const row = AL('HORIZONTAL', { name: 'Parts', gap: 'space/3', align: 'MAX' });
    for (const [cap, n, val, bad] of [['السنة', 4, v[2], false], ['الشهر', 2, v[1], false], ['اليوم', 2, v[0], true]]) {
      const p = AL('VERTICAL', { name: cap, gap: 'space/1', align: 'CENTER' });
      add(p, await T(cap, 'Text/Body S', 'ink-muted', { name: 'Caption', align: 'CENTER' }));
      p.appendChild(await comb(n, val, s === 'Error' && bad ? 'Error' : 'Default', 36, 48, 20));
      row.appendChild(p);
    }
    comps.push(await shell('State=' + s, 'تاريخ الولادة', '03', 'مثلًا 07 03 1994', row, s, 'هذا التاريخ غير موجود، شهر فيفري فيه 28 أو 29 يومًا'));
  }
  C.date = set(comps, 'DateField', page, 1400, 'Day, month and year as three combs, day on the right. No calendar for a date people know by heart.');
  textProps(C.date, ['Label', 'Number', 'Hint']); place(C.date, page);

  comps = [];
  for (const s of S3) {
    const val = s === 'Default' ? ' ' : s === 'Filled' ? '98 123 456' : '98 123 45';
    const f = box(s); f.itemSpacing = 0; f.resize(260, 48); f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; f.primaryAxisAlignItems = 'MIN';
    const pre = AL('HORIZONTAL', { name: 'Prefix', px: 'space/3', align: 'CENTER', fill: 'waraq-deep' });
    pre.resize(72, 48); pre.counterAxisSizingMode = 'FIXED'; sides(pre, 'line', 0, 1, 0, 0);
    add(pre, await T('+216', 'Typed/Reference', 'ink-muted', { name: 'Code', size: 18 })); f.appendChild(pre);
    const nf = AL('HORIZONTAL', { name: 'Number field', px: 'space/3', align: 'CENTER' });
    f.appendChild(nf); nf.layoutSizingHorizontal = 'FILL'; nf.layoutSizingVertical = 'FILL';
    add(nf, await T(val, 'Typed/Reference', 'ink', { name: 'Value', size: 20 }));
    comps.push(await shell('State=' + s, 'رقم الهاتف الجوال', '04', 'سنرسل لك رسالة قصيرة عند كل تقدم في ملفك', f, s, 'رقم الهاتف يتكون من 8 أرقام'));
  }
  C.phone = set(comps, 'PhoneField', page, 1400, '+216 printed, never typed. 8 digits grouped 2 3 3. The number stays left to right.');
  textProps(C.phone, ['Label', 'Number', 'Hint']); place(C.phone, page);

  comps = [];
  for (const s of S3) comps.push(await shell('State=' + s, 'الترقيم البريدي', '05', '4 أرقام، مثلًا 1002', await comb(4, s === 'Default' ? '' : s === 'Filled' ? '1002' : '102', s, 40, 52, 22), s, 'الترقيم البريدي يتكون من 4 أرقام', 320));
  C.postal = set(comps, 'PostalCodeField', page, 1200, 'Postal code in 4 cells, the same comb as the CIN.');
  textProps(C.postal, ['Label', 'Number', 'Hint']); place(C.postal, page);

  comps = [];
  for (const s of S3) {
    const v = s === 'Default' ? ['', '', '', ''] : s === 'Filled' ? ['08', '123', '0012345678901', '34'] : ['08', '123', '0012345678901', '35'];
    const row = AL('HORIZONTAL', { name: 'Segments', gap: 'space/2', align: 'MIN' });
    const parts = [[v[0], 2, 'البنك'], [v[1], 3, 'الفرع'], [v[2], 13, 'رقم الحساب'], [v[3], 2, 'المفتاح']];
    for (let i = 0; i < 4; i++) row.appendChild(await seg(parts[i][0], parts[i][1], parts[i][2], s === 'Error' && i === 3 ? 'Error' : 'Default'));
    comps.push(await shell('State=' + s, 'المعرف البنكي RIB', '06', '20 رقمًا كما في كشف الحساب أو صك فارغ', row, s, 'مفتاح الـ RIB لا يطابق بقية الرقم، تثبت من كشف حسابك', 520));
  }
  C.rib = set(comps, 'RibField', page, 1700, 'RIB in four parts: bank 2, branch 3, account 13, key 2. Only the wrong part turns qarmez.');
  textProps(C.rib, ['Label', 'Number', 'Hint']); place(C.rib, page);

  comps = [];
  for (const s of S3) {
    const v = s === 'Default' ? ['', '', '', '', ''] : s === 'Filled' ? ['1234567', 'X', 'A', 'M', '000'] : ['123456', 'X', 'A', 'M', '000'];
    const row = AL('HORIZONTAL', { name: 'Segments', gap: 'space/2', align: 'MIN' });
    const parts = [[v[0], 7, 'الرقم'], [v[1], 1, 'المفتاح'], [v[2], 1, 'الأداء'], [v[3], 1, 'الصنف'], [v[4], 3, 'المؤسسة']];
    for (let i = 0; i < 5; i++) {
      if (i) { const sl = AL('VERTICAL', { name: 'Slash', align: 'CENTER' }); sl.resize(12, 48); sl.primaryAxisSizingMode = 'FIXED'; sl.counterAxisSizingMode = 'FIXED'; sl.primaryAxisAlignItems = 'CENTER'; add(sl, await T('/', 'Typed/Reference', 'ink-muted', { name: 'Slash', size: 20 })); row.appendChild(sl); }
      row.appendChild(await seg(parts[i][0], parts[i][1], parts[i][2], s === 'Error' && i === 0 ? 'Error' : 'Default'));
    }
    comps.push(await shell('State=' + s, 'المعرف الجبائي', '07', 'كما في بطاقة التعريف الجبائية، مثلًا 1234567/X/A/M/000', row, s, 'الجزء الأول يتكون من 7 أرقام', 520));
  }
  C.taxid = set(comps, 'TaxIdField', page, 1700, 'Matricule fiscal in five parts. Slashes printed, never typed. Letters in capitals.');
  textProps(C.taxid, ['Label', 'Number', 'Hint']); place(C.taxid, page);

  comps = [];
  for (const s of S3) {
    const body = [await comb(6, s === 'Default' ? '' : s === 'Filled' ? '418203' : '418230', s, 48, 56, 24)];
    body.push(s === 'Error' ? await TX('أرسل رمزًا جديدًا', 'Text/Label', 'azreg', { name: 'Resend', underline: true }) : await TX('يمكنك طلب رمز جديد بعد 00:42', 'Text/Body S', 'ink-muted', { name: 'Timer' }));
    comps.push(await shell('State=' + s, 'رمز التحقق', '08', 'أرسلنا رمزًا من 6 أرقام إلى رقمك المنتهي بـ 456', body, s, 'الرمز غير صحيح، بقيت لك محاولتان', 360));
  }
  C.otp = set(comps, 'OtpField', page, 1200, 'Code sent by SMS, 6 cells, autofill where the phone allows it. Countdown, then a resend link. Never a captcha.');
  textProps(C.otp, ['Label', 'Number', 'Hint']); place(C.otp, page);

  comps = [];
  for (const s of ['Default', 'Filled', 'Open', 'Disabled', 'Error']) {
    const f = box(s === 'Error' ? 'Error' : 'Default'); f.primaryAxisAlignItems = 'SPACE_BETWEEN'; num(f, 'paddingLeft', 'space/3'); num(f, 'paddingRight', 'space/3');
    if (s === 'Disabled') { fill(f, 'waraq-deep'); stroke(f, 'line', 1.5); }
    if (s === 'Open') stroke(f, 'azreg', 2);
    f.resize(320, 48); f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED';
    const ch = svg('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="' + (s === 'Open' ? 'M3 10l5-5 5 5' : 'M3 6l5 5 5-5') + '" stroke="#000000" stroke-width="1.75"/></svg>', 'Chevron');
    tint(ch, s === 'Disabled' ? 'ink-muted' : 'ink', true); f.appendChild(ch);
    const txt = { Default: 'اختر الولاية', Filled: 'صفاقس', Open: 'صفاقس', Disabled: 'اختر الحقل السابق أولًا', Error: 'اختر الولاية' }[s];
    add(f, await TX(txt, 'Text/Body', s === 'Default' || s === 'Disabled' ? 'ink-muted' : 'ink', { name: 'Value' }));
    const body = [f];
    if (s === 'Open') {
      const list = AL('VERTICAL', { name: 'Options', fill: 'waraq' }); stroke(list, 'line-strong', 1.5); radius(list, 'radius/control'); list.clipsContent = true;
      width(list, 320);
      for (const [o, st] of [['سليانة', ''], ['سوسة', ''], ['صفاقس', 'sel'], ['قابس', 'hover'], ['قبلي', '']]) {
        const r = AL('HORIZONTAL', { name: 'Option', px: 'space/3', align: 'CENTER', justify: 'MAX' }); r.resize(320, 44); r.counterAxisSizingMode = 'FIXED';
        if (st === 'hover') fill(r, 'waraq-deep');
        if (st === 'sel') sides(r, 'azreg', 0, 3, 0, 0);
        add(r, await TX(o, 'Text/Body', st === 'sel' ? 'azreg' : 'ink', { name: 'Option label' }));
        add(list, r, 'fill');
      }
      body.push(list);
    }
    comps.push(await shell('State=' + s, 'الولاية', '09', '24 ولاية، مرتبة أبجديًا', body, s, 'اختر ولايتك من القائمة', 320));
  }
  C.select = set(comps, 'Select', page, 1850, 'Native on phones. Governorate then delegation: the second stays disabled until the first is answered. The selected option has a 3px azreg bar on the start side.');
  textProps(C.select, ['Label', 'Number', 'Hint']); place(C.select, page);
}

async function link(text) { return TX(text, 'Text/Label', 'azreg', { name: 'Link', underline: true }); }
async function fileRow(name, size, state, pct) {
  const r = AL('VERTICAL', { name: 'File', gap: 'space/2', py: 'space/3' }); sides(r, 'line', 0, 0, 1, 0);
  const top = AL('HORIZONTAL', { name: 'Top', gap: 'space/3', align: 'CENTER', justify: 'SPACE_BETWEEN' });
  const acts = AL('HORIZONTAL', { name: 'Actions', gap: 'space/4', align: 'CENTER' });
  if (state === 'Uploading') acts.appendChild(await link('إلغاء'));
  else if (state === 'Error') acts.appendChild(await link('اختر ملفًا آخر'));
  else { acts.appendChild(await link('حذف')); acts.appendChild(await link('إعادة التصوير')); }
  top.appendChild(acts);
  const info = AL('HORIZONTAL', { name: 'Info', gap: 'space/2', align: 'CENTER' });
  const tx = AL('VERTICAL', { name: 'Text', align: 'MAX' });
  add(tx, await T(name, 'Typed/Reference', state === 'Error' ? 'qarmez' : 'ink', { name: 'File name', align: 'RIGHT' }));
  add(tx, await TX(size, 'Text/Body S', 'ink-muted', { name: 'Size' }));
  info.appendChild(tx);
  if (state !== 'Uploading') info.appendChild(loz(state === 'Error' ? 'Error' : 'Done'));
  top.appendChild(info);
  add(r, top, 'fill');
  if (state === 'Uploading') {
    const bar = AL('HORIZONTAL', { name: 'Progress', align: 'CENTER', gap: 'space/2' });
    add(bar, await T(pct + '%', 'Typed/Field number', 'ink-muted', { name: 'Percent' }));
    const track = figma.createFrame(); track.name = 'Track'; fill(track, 'line'); track.resize(340, 4); track.layoutMode = 'HORIZONTAL'; track.primaryAxisAlignItems = 'MAX';
    const done = figma.createRectangle(); done.name = 'Done'; fill(done, 'azreg'); done.resize(Math.round(340 * pct / 100), 4); track.appendChild(done);
    bar.appendChild(track); track.layoutSizingHorizontal = 'FILL';
    add(r, bar, 'fill');
  }
  return r;
}
async function uploadAndSummary(page) {
  const comps = [];
  for (const s of ['Empty', 'Uploading', 'Uploaded', 'Error']) {
    const body = [];
    if (s === 'Empty' || s === 'Error') {
      const zone = AL('VERTICAL', { name: 'Zone', gap: 'space/3', px: 'space/5', py: 'space/5', align: 'CENTER', fill: 'waraq' });
      stroke(zone, s === 'Error' ? 'qarmez' : 'line-strong', s === 'Error' ? 2 : 1.5); radius(zone, 'radius/control');
      zone.appendChild(btn('Secondary', 'اختر ملفًا'));
      add(zone, await T('أو اسحب الملف هنا، أو صوّر الوثيقة بهاتفك', 'Text/Body S', 'ink-muted', { name: 'Zone hint', align: 'CENTER' }));
      body.push(zone);
      if (s === 'Error') body.push(await fileRow('cin-recto.jpg', '7.4 ميغابايت', 'Error'));
    }
    if (s === 'Uploading') body.push(await fileRow('cin-recto.jpg', '1.8 ميغابايت', 'Uploading', 62));
    if (s === 'Uploaded') { body.push(await fileRow('cin-recto.jpg', '1.8 ميغابايت', 'Done')); body.push(await fileRow('cin-verso.jpg', '1.6 ميغابايت', 'Done')); body.push(await link('أضف ملفًا آخر')); }
    const c = await shell('State=' + s, 'صورة بطاقة التعريف', '11', 'صورة واضحة للوجهين. PDF أو JPG أو PNG، 5 ميغابايت كحد أقصى', body, s, 'الملف أكبر من 5 ميغابايت، صوّر الوثيقة من جديد أو اختر ملف PDF أصغر', 440);
    for (const b of c.children) if (b.name === 'Zone' || b.name === 'File') b.layoutSizingHorizontal = 'FILL';
    comps.push(c);
  }
  C.upload = set(comps, 'FileUpload', page, 1950, 'Formats and size limit in the hint before the person picks a file. Camera on phones. Progress as a thin azreg rule.');
  textProps(C.upload, ['Label', 'Number', 'Hint']); place(C.upload, page);

  const es = figma.createComponent();
  layout(es, 'VERTICAL', { name: 'ErrorSummary', gap: 'space/3', px: 'space/5', py: 'space/5', align: 'MAX', fill: 'waraq' });
  width(es, 640); sides(es, 'qarmez', 4, 0, 0, 0);
  const hd = AL('HORIZONTAL', { name: 'Title row', gap: 'space/2', align: 'CENTER', justify: 'MAX' });
  add(hd, await TX('يوجد خطآن في الاستمارة', 'Text/Heading 3', 'ink', { name: 'Title' })); hd.appendChild(loz('Error'));
  add(es, hd, 'fill');
  add(es, await TX('صحّح الحقلين التاليين ثم أرسل الطلب من جديد. اضغط على الخطأ للوصول إلى الحقل.', 'Text/Body S', 'ink-muted', { name: 'Intro' }), 'fill');
  const list = AL('VERTICAL', { name: 'Errors', gap: 'space/2', align: 'MAX' });
  for (const [n, t] of [['02', 'الاسم واللقب: أدخل الاسم كما هو في بطاقة التعريف'], ['06', 'المعرف البنكي RIB: المفتاح لا يطابق بقية الرقم']]) {
    const r = AL('HORIZONTAL', { name: 'Error item', gap: 'space/2', align: 'CENTER', justify: 'MAX' });
    add(r, await TX(t, 'Text/Body', 'azreg', { name: 'Error link', underline: true }));
    add(r, await TX(n, 'Typed/Field number', 'ink-muted', { name: 'Field number' }));
    add(list, r, 'fill');
  }
  add(es, list, 'fill');
  es.description = 'Top of the form after a failed submit, takes focus. Counts the errors in words and links each one to its field. Paper with a 4px qarmez rule, no tint.';
  page.appendChild(es);
  const tk = es.addComponentProperty('Title', 'TEXT', 'يوجد خطآن في الاستمارة');
  es.findOne((n) => n.type === 'TEXT' && n.name === 'Title').componentPropertyReferences = { characters: tk };
  C.errsum = es; place(es, page);
}

async function navigationMore(page) {
  let comps = [];
  for (const pos of ['First', 'Middle', 'Last']) {
    const cur = pos === 'First' ? 1 : pos === 'Middle' ? 4 : 12;
    const c = figma.createComponent();
    layout(c, 'HORIZONTAL', { name: 'Position=' + pos, align: 'CENTER', justify: 'SPACE_BETWEEN' });
    c.resize(760, 48); c.counterAxisSizingMode = 'AUTO';
    const nums = AL('HORIZONTAL', { name: 'Pages', gap: 'space/1', align: 'CENTER' });
    const list = cur === 1 ? [12, '…', 3, 2, 1] : cur === 4 ? [12, '…', 5, 4, 3, '…', 1] : [12, 11, 10, '…', 1];
    for (const p of list) {
      const cell = AL('HORIZONTAL', { name: p === '…' ? 'Gap' : 'Page ' + p, align: 'CENTER', justify: 'CENTER' });
      cell.resize(44, 44); cell.primaryAxisSizingMode = 'FIXED'; cell.counterAxisSizingMode = 'FIXED';
      if (p === cur) sides(cell, 'ink', 0, 0, 3, 0);
      add(cell, await T(String(p), 'Typed/Reference', p === cur ? 'ink' : p === '…' ? 'ink-muted' : 'azreg', { name: 'Number', align: 'CENTER', underline: p !== cur && p !== '…' }));
      nums.appendChild(cell);
    }
    c.appendChild(await TX('التالي ←', 'Text/Label', cur === 12 ? 'line-strong' : 'azreg', { name: 'Next', underline: cur !== 12 }));
    c.appendChild(nums);
    c.appendChild(await TX('→ السابق', 'Text/Label', cur === 1 ? 'line-strong' : 'azreg', { name: 'Previous', underline: cur !== 1 }));
    comps.push(c);
  }
  C.pagination = set(comps, 'Pagination', page, null, 'Previous on the right, next on the left, page 1 on the right. Current page in ink on a 3px ink rule, never a pill. Targets 44 by 44.');
  C.pagination.layoutWrap = 'NO_WRAP'; C.pagination.layoutMode = 'VERTICAL';
  place(C.pagination, page);

  const MAG = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="5.75" stroke="#000000" stroke-width="1.75"/><path d="M13 13l4.5 4.5" stroke="#000000" stroke-width="1.75"/></svg>';
  comps = [];
  for (const st of ['Default', 'Filled', 'Suggestions']) {
    const c = figma.createComponent();
    layout(c, 'VERTICAL', { name: 'State=' + st, gap: 'space/2', align: 'MAX' }); width(c, 640);
    add(c, await TX('ابحث في الخدمات', 'Text/Label', 'ink', { name: 'Label' }));
    const bar = AL('HORIZONTAL', { name: 'Bar', align: 'CENTER' });
    bar.appendChild(btn('Primary', 'ابحث'));
    const inp = AL('HORIZONTAL', { name: 'Input', px: 'space/3', align: 'CENTER', justify: 'MAX', gap: 'space/2', fill: 'waraq' });
    stroke(inp, st === 'Default' ? 'line-strong' : 'azreg', st === 'Default' ? 1.5 : 2); radius(inp, 'radius/control');
    inp.resize(500, 48); inp.counterAxisSizingMode = 'FIXED';
    add(inp, await TX(st === 'Default' ? 'مثلًا: منحة، بطاقة تعريف، مضمون ولادة' : 'منحة', 'Text/Body', st === 'Default' ? 'ink-muted' : 'ink', { name: 'Value' }));
    const g = svg(MAG, 'Search icon'); tint(g, 'ink-muted', true); inp.appendChild(g);
    bar.appendChild(inp); inp.layoutSizingHorizontal = 'FILL';
    add(c, bar, 'fill');
    if (st === 'Suggestions') {
      const sug = AL('VERTICAL', { name: 'Suggestions', fill: 'waraq', align: 'MAX' }); stroke(sug, 'line-strong', 1.5); radius(sug, 'radius/control');
      for (const [t, m] of [['المنحة الجامعية', 'وزارة التعليم العالي والبحث العلمي'], ['منحة الدراسة بالخارج', 'وزارة التعليم العالي والبحث العلمي']]) {
        const r = AL('VERTICAL', { name: 'Suggestion', px: 'space/4', py: 'space/3', align: 'MAX' }); sides(r, 'line', 0, 0, 1, 0);
        add(r, await TX(t, 'Text/Label', 'azreg', { name: 'Service', underline: true }));
        add(r, await TX(m, 'Text/Body S', 'ink-muted', { name: 'Ministry' }));
        add(sug, r, 'fill');
      }
      add(c, sug, 'fill');
    }
    comps.push(c);
  }
  C.search = set(comps, 'Search', page, null, 'One search box per site, label visible. Suggestions name the ministry under each service.');
  C.search.layoutWrap = 'NO_WRAP'; C.search.layoutMode = 'VERTICAL';
  place(C.search, page);
}

async function records(page) {
  // Table
  const tb = figma.createComponent();
  layout(tb, 'VERTICAL', { name: 'Table', align: 'MAX' }); width(tb, 1040);
  const cols = [['الخدمة', 360, 'ar'], ['الرقم المرجعي', 220, 'mono'], ['تاريخ الإيداع', 160, 'mono'], ['الحالة', 200, 'status'], ['', 100, 'link']];
  async function rowOf(vals, headRow) {
    const r = AL('HORIZONTAL', { name: headRow ? 'Header' : 'Row', align: 'CENTER' });
    if (headRow) sides(r, 'ink', 0, 0, 2, 0); else sides(r, 'line', 0, 0, 1, 0);
    const order = cols.map((c, i) => [c, vals[i]]).reverse();
    for (const [[label, w, kind], v] of order) {
      const cell = AL('HORIZONTAL', { name: 'Cell', px: 'space/3', py: headRow ? 'space/2' : 'space/3', align: 'CENTER', justify: kind === 'mono' || kind === 'link' ? 'MIN' : 'MAX' });
      cell.resize(w, 10); cell.primaryAxisSizingMode = 'FIXED'; cell.counterAxisSizingMode = 'AUTO';
      if (headRow) add(cell, await TX(label || ' ', 'Text/Label', 'ink-muted', { name: 'Head' }));
      else if (kind === 'status') cell.appendChild(statusOf(v));
      else if (kind === 'mono') add(cell, await T(v, 'Typed/Reference', 'ink', { name: 'Value' }));
      else if (kind === 'link') add(cell, await link(v));
      else add(cell, await TX(v, 'Text/Body', 'ink', { name: 'Value' }));
      r.appendChild(cell);
    }
    return r;
  }
  add(tb, await rowOf(cols.map((c) => c[0]), true), 'fill');
  for (const v of [['المنحة الجامعية 2026', 'ES-2026-018734', '03/12/2026', 'Accepted', 'التفاصيل'], ['السكن الجامعي', 'LG-2026-004512', '28/11/2026', 'Pending', 'التفاصيل'], ['قرض جامعي', 'PR-2026-000391', '02/10/2026', 'Refused', 'التفاصيل']]) add(tb, await rowOf(v, false), 'fill');
  tb.description = 'Records on rules: header on a 2px ink rule, rows on hairlines, no zebra, no boxes. Figures and references in Plex Mono. On phones each row stacks with its labels.';
  page.appendChild(tb); C.table = tb; place(tb, page);

  // Accordion
  let comps = [];
  for (const st of ['Closed', 'Open']) {
    const c = figma.createComponent();
    layout(c, 'VERTICAL', { name: 'State=' + st, gap: 'space/3', py: 'space/4', align: 'MAX' }); width(c, 720); sides(c, 'line-strong', 0, 0, 1, 0);
    const hd = AL('HORIZONTAL', { name: 'Question row', gap: 'space/4', align: 'CENTER', justify: 'SPACE_BETWEEN' });
    const ic = svg('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="' + (st === 'Open' ? 'M3 10h14' : 'M10 3v14M3 10h14') + '" stroke="#000000" stroke-width="2"/></svg>', 'Icon');
    tint(ic, 'azreg', true); hd.appendChild(ic);
    add(hd, await TX('متى يُصرف القسط الأول من المنحة؟', 'Text/Heading 3', 'ink', { name: 'Question' }));
    add(c, hd, 'fill');
    if (st === 'Open') add(c, await TX('يُصرف القسط الأول خلال شهر جانفي، بعد التثبت من التسجيل. تصلك رسالة قصيرة يوم التحويل.', 'Text/Body', 'ink', { name: 'Answer' }), 'fill');
    comps.push(c);
  }
  C.accordion = set(comps, 'Accordion', page, null, 'Questions people actually ask. Plus and minus in azreg, the whole row is the target. For FAQs only, never for steps of a form.');
  C.accordion.layoutWrap = 'NO_WRAP'; C.accordion.layoutMode = 'VERTICAL';
  textProps(C.accordion, ['Question']); place(C.accordion, page);

  // Request tracker
  async function step(title, date, detail, kind, last) {
    const r = AL('HORIZONTAL', { name: 'Step', gap: 'space/4', justify: 'MAX' });
    const tx = AL('VERTICAL', { name: 'Text', gap: 'space/1', align: 'MAX' }); tx.paddingBottom = last ? 0 : 24;
    add(tx, await TX(title, kind === 'todo' ? 'Text/Body' : 'Text/Label', kind === 'todo' ? 'ink-muted' : 'ink', { name: 'Title' }));
    if (date) add(tx, await T(date, 'Typed/Field number', 'ink-muted', { name: 'Date', align: 'RIGHT' }));
    if (detail) add(tx, await TX(detail, 'Text/Body S', kind === 'action' ? 'ink' : 'ink-muted', { name: 'Detail' }), 'fill');
    add(r, tx, 'fill');
    const mk = AL('VERTICAL', { name: 'Marker', gap: 'space/1', align: 'CENTER' }); mk.resize(24, 10); mk.counterAxisSizingMode = 'FIXED';
    mk.appendChild(loz({ done: 'Done', now: 'Info', action: 'Attention', todo: 'Received' }[kind]));
    if (!last) { const rail = figma.createRectangle(); rail.name = 'Rail'; rail.resize(2, 20); fill(rail, kind === 'done' ? 'ink' : 'line-strong'); mk.appendChild(rail); rail.layoutSizingVertical = 'FILL'; }
    r.appendChild(mk); mk.layoutSizingVertical = 'FILL';
    return r;
  }
  comps = [];
  const flows = {
    'In review': [['تم استلام الطلب', '03/12/2026', 'رقمك المرجعي ES-2026-018734', 'done'], ['التثبت من الوثائق', '05/12/2026', 'الوثائق كاملة', 'done'], ['دراسة الملف', '05/12/2026', 'بدأت الدراسة، المدة المعتادة 10 أيام عمل', 'now'], ['الرد', '', 'يصلك الرد برسالة قصيرة وفي هذه الصفحة', 'todo']],
    'Action needed': [['تم استلام الطلب', '03/12/2026', '', 'done'], ['التثبت من الوثائق', '05/12/2026', 'ينقص شهادة الدخل للأب. أضفها قبل 20/12/2026 حتى لا يُغلق الملف.', 'action'], ['دراسة الملف', '', '', 'todo'], ['الرد', '', '', 'todo']],
    'Answered': [['تم استلام الطلب', '03/12/2026', '', 'done'], ['التثبت من الوثائق', '05/12/2026', '', 'done'], ['دراسة الملف', '10/12/2026', '', 'done'], ['الرد: مقبول', '12/12/2026', 'يُصرف القسط الأول في جانفي. حمّل الوصل من الأسفل.', 'done']],
  };
  for (const [st, steps] of Object.entries(flows)) {
    const c = figma.createComponent();
    layout(c, 'VERTICAL', { name: 'Status=' + st, gap: 0, align: 'MAX' }); width(c, 420);
    for (let i = 0; i < steps.length; i++) add(c, await step(...steps[i], i === steps.length - 1), 'fill');
    comps.push(c);
  }
  C.tracker = set(comps, 'RequestTracker', page, null, 'Where a request stands, a rail on the start side. Done on ink, the current step with its usual delay, future steps hollow. When the person must act, say what and by which date.');
  C.tracker.counterAxisAlignItems = 'MIN'; place(C.tracker, page);

  // Payment summary
  async function line(label, amount, strong) {
    const r = AL('HORIZONTAL', { name: 'Line', align: 'CENTER', justify: 'SPACE_BETWEEN', py: 'space/2' });
    const amt = AL('HORIZONTAL', { name: 'Amount', gap: 'space/1', align: 'BASELINE' });
    add(amt, await TX('د.ت', 'Text/Body S', 'ink-muted', { name: 'Unit' }));
    add(amt, await T(amount, 'Typed/Reference', 'ink', { name: 'Figure', size: strong ? 20 : 15 }));
    r.appendChild(amt);
    add(r, await TX(label, strong ? 'Text/Label' : 'Text/Body', 'ink', { name: 'Item' }));
    return r;
  }
  async function method(title, sub, on) {
    const r = AL('HORIZONTAL', { name: 'Method', gap: 'space/3', px: 'space/4', py: 'space/3', align: 'CENTER', justify: 'MAX', fill: 'waraq' });
    stroke(r, on ? 'azreg' : 'line-strong', on ? 2 : 1.5);
    const t = AL('VERTICAL', { name: 'Text', align: 'MAX' });
    add(t, await TX(title, 'Text/Label', 'ink', { name: 'Method name' }));
    add(t, await TX(sub, 'Text/Body S', 'ink-muted', { name: 'Method note' }));
    r.appendChild(t);
    const dot = figma.createEllipse(); dot.name = on ? 'Radio on' : 'Radio'; dot.resize(22, 22); fill(dot, 'waraq'); stroke(dot, on ? 'azreg' : 'line-strong', on ? 7 : 1.5); r.appendChild(dot);
    return r;
  }
  comps = [];
  for (const st of ['Choose', 'Paid']) {
    const c = figma.createComponent();
    layout(c, 'VERTICAL', { name: 'State=' + st, gap: 'space/3', px: 'space/5', py: 'space/5', align: 'MAX', fill: 'waraq' });
    width(c, 440); stroke(c, 'line-strong', 1.5);
    add(c, await TX(st === 'Paid' ? 'تم الدفع' : 'معاليم الطلب', 'Text/Heading 3', 'ink', { name: 'Title' }), 'fill');
    add(c, await line('معلوم الخدمة', '10,000'), 'fill');
    add(c, await line('الطابع الجبائي', '5,000'), 'fill');
    const tot = await line('المجموع', '15,000', true); sides(tot, 'ink', 2, 0, 0, 0); add(c, tot, 'fill');
    if (st === 'Choose') {
      add(c, await TX('طريقة الدفع', 'Text/Label', 'ink', { name: 'Methods label' }), 'fill');
      add(c, await method('البطاقة البنكية', 'بطاقة تونسية أو دولية، عبر صفحة البنك الآمنة', true), 'fill');
      add(c, await method('e-Dinar', 'بطاقة البريد التونسي', false), 'fill');
      add(c, btn('Primary', 'ادفع 15,000 د.ت'), 'fill');
      add(c, await TX('لن يُقتطع أي مبلغ قبل أن تؤكد في صفحة البنك. المعاليم لا تُسترجع بعد دراسة الملف.', 'Text/Body S', 'ink-muted', { name: 'Terms' }), 'fill');
    } else {
      const ok = AL('HORIZONTAL', { name: 'Paid line', gap: 'space/2', align: 'CENTER', justify: 'MAX' });
      add(ok, await TX('دفعت 15,000 د.ت بالبطاقة البنكية يوم 12/12/2026', 'Text/Body', 'ink', { name: 'Paid text' })); ok.appendChild(loz('Done'));
      add(c, ok, 'fill');
      const ref = AL('HORIZONTAL', { name: 'Receipt ref', gap: 'space/2', align: 'CENTER', justify: 'MAX' });
      add(ref, await T('PAY-2026-551203', 'Typed/Reference', 'ink', { name: 'Reference' }));
      add(ref, await TX('رقم العملية', 'Text/Body S', 'ink-muted', { name: 'Reference label' }));
      add(c, ref, 'fill');
      add(c, await TX('حمّل وصل الدفع، ملف PDF من 80 كيلوبايت', 'Text/Label', 'azreg', { name: 'Download', underline: true }), 'fill');
    }
    comps.push(c);
  }
  C.payment = set(comps, 'PaymentSummary', page, null, 'Fees before payment, then the proof. Amounts in Plex Mono with three decimals and a decimal comma, total on a 2px ink rule, amount repeated on the button. Card details only on the bank page.');
  C.payment.counterAxisAlignItems = 'MIN'; place(C.payment, page);

  // Mobile ID sign in
  comps = [];
  for (const st of ['Start', 'Waiting', 'Signed']) {
    const c = figma.createComponent();
    layout(c, 'VERTICAL', { name: 'Step=' + st, gap: 'space/4', px: 'space/6', py: 'space/6', align: 'MAX', fill: 'waraq' });
    width(c, 480); sides(c, 'ink', 4, 0, 0, 0);
    add(c, await TX('الدخول بالهوية الرقمية', 'Text/Heading 2', 'ink', { name: 'Title' }), 'fill');
    if (st === 'Start') {
      add(c, await TX('استعمل Mobile ID على هاتفك. لا حاجة إلى كلمة سر جديدة.', 'Text/Body', 'ink', { name: 'Intro' }), 'fill');
      add(c, await TX('رقم الهاتف المرتبط بالهوية الرقمية', 'Text/Label', 'ink', { name: 'Label' }), 'fill');
      const bx = box('Default'); bx.itemSpacing = 0; bx.resize(260, 48); bx.primaryAxisSizingMode = 'FIXED'; bx.counterAxisSizingMode = 'FIXED'; bx.primaryAxisAlignItems = 'MIN';
      const pre = AL('HORIZONTAL', { name: 'Prefix', px: 'space/3', align: 'CENTER', fill: 'waraq-deep' }); pre.resize(72, 48); pre.counterAxisSizingMode = 'FIXED'; sides(pre, 'line', 0, 1, 0, 0);
      add(pre, await T('+216', 'Typed/Reference', 'ink-muted', { name: 'Code', size: 18 })); bx.appendChild(pre);
      add(c, bx);
      add(c, btn('Primary', 'واصل'));
      add(c, await TX('ليس لديك هوية رقمية؟ ادخل برمز يصلك في رسالة قصيرة', 'Text/Label', 'azreg', { name: 'Alternative', underline: true }), 'fill');
    }
    if (st === 'Waiting') {
      add(c, await TX('أرسلنا طلبًا إلى هاتفك. افتح التطبيق وتأكد أن الرمز نفسه يظهر هناك، ثم أدخل رمزك السري.', 'Text/Body', 'ink', { name: 'Intro' }), 'fill');
      const code = AL('HORIZONTAL', { name: 'Match code', px: 'space/5', py: 'space/3', align: 'CENTER', justify: 'CENTER', fill: 'jir' }); stroke(code, 'line-strong', 1.5);
      add(code, await T('4 8 2 1', 'Typed/Reference', 'ink', { name: 'Code', align: 'CENTER', size: 40 }));
      add(c, code);
      add(c, await TX('ينتهي الطلب بعد 01:45', 'Text/Body S', 'ink-muted', { name: 'Timer' }), 'fill');
      add(c, await TX('لم يصلك الطلب؟ أعد الإرسال', 'Text/Label', 'azreg', { name: 'Resend', underline: true }), 'fill');
    }
    if (st === 'Signed') {
      const ok = AL('HORIZONTAL', { name: 'Signed line', gap: 'space/2', align: 'CENTER', justify: 'MAX' });
      add(ok, await TX('تم التحقق من هويتك', 'Text/Label', 'ink', { name: 'Done text' })); ok.appendChild(loz('Done'));
      add(c, ok, 'fill');
      add(c, await TX('سلمى بن عمر', 'Text/Heading 3', 'ink', { name: 'Name' }), 'fill');
      add(c, await TX('بطاقة تعريف تنتهي بـ 2375. لست أنت؟ اخرج الآن', 'Text/Body S', 'ink-muted', { name: 'Who' }), 'fill');
      add(c, btn('Primary', 'واصل إلى الخدمة'));
    }
    comps.push(c);
  }
  C.mobileid = set(comps, 'MobileIdSignIn', page, null, 'Sign in with the digital identity on the phone. Show the match code, always offer a second way in, show whose identity was confirmed.');
  C.mobileid.counterAxisAlignItems = 'MIN'; place(C.mobileid, page);
}

async function receipt(page) {
  const a4 = AL('VERTICAL', { name: 'Receipt, A4 print (concept)', align: 'MAX', fill: 'waraq', gap: 'space/6' });
  a4.paddingTop = a4.paddingBottom = a4.paddingLeft = a4.paddingRight = 76;
  a4.resize(794, 1123); a4.primaryAxisSizingMode = 'FIXED'; a4.counterAxisSizingMode = 'FIXED';
  const lh = C.letterhead.createInstance(); add(a4, lh, 'fill');
  const nav = lh.findOne((n) => n.name === 'Nav' || n.name === 'Links'); if (nav) nav.visible = false;
  const tt = AL('VERTICAL', { name: 'Title', gap: 'space/1', align: 'MAX' });
  add(tt, await TX('وصل إيداع مطلب', 'Text/Heading 1', 'ink', { name: 'Title ar' }));
  add(tt, await T('Récépissé de dépôt', 'Text/Body', 'ink-muted', { name: 'Title fr', align: 'RIGHT' }));
  add(a4, tt, 'fill');
  const dl = AL('VERTICAL', { name: 'Details', align: 'MAX' }); sides(dl, 'ink', 2, 0, 0, 0);
  for (const [k, v, mono] of [['الرقم المرجعي', 'ES-2026-018734', 1], ['الخدمة', 'المنحة الجامعية 2026', 0], ['صاحب الطلب', 'سلمى بن عمر', 0], ['رقم بطاقة التعريف', '•••• 2375', 1], ['تاريخ الإيداع', '03/12/2026 10:42', 1], ['المعاليم المدفوعة', '15,000 د.ت', 0]]) {
    const r = AL('HORIZONTAL', { name: 'Item', py: 'space/3', align: 'CENTER', justify: 'SPACE_BETWEEN' }); sides(r, 'line', 0, 0, 1, 0);
    add(r, mono ? await T(v, 'Typed/Reference', 'ink', { name: 'Value' }) : await TX(v, 'Text/Label', 'ink', { name: 'Value' }));
    add(r, await TX(k, 'Text/Body S', 'ink-muted', { name: 'Key' }));
    add(dl, r, 'fill');
  }
  add(a4, dl, 'fill');
  const sr = AL('HORIZONTAL', { name: 'Stamp row', justify: 'MIN', align: 'CENTER' });
  sr.appendChild(C.stamp.children.find((c) => c.name === 'Tone=Received').createInstance());
  add(a4, sr, 'fill');
  add(a4, await TX('احتفظ بهذا الوصل إلى حين الرد. للتحقق منه، أدخل الرقم المرجعي في صفحة مطالبي على موقع الوزارة.', 'Text/Body', 'ink', { name: 'Keep note' }), 'fill');
  const sp = figma.createFrame(); sp.name = 'Spacer'; sp.fills = []; a4.appendChild(sp); sp.layoutSizingHorizontal = 'FILL'; sp.layoutGrow = 1;
  const ft = AL('HORIZONTAL', { name: 'Print footer', py: 'space/2', align: 'CENTER', justify: 'SPACE_BETWEEN' }); sides(ft, 'line-strong', 1, 0, 0, 0);
  add(ft, await T('1 / 1', 'Typed/Field number', 'ink-muted', { name: 'Page' }));
  add(ft, await TX('طُبع يوم 12/12/2026. وثيقة مولّدة آليًا من الخدمة.', 'Text/Body S', 'ink-muted', { name: 'Printed on' }));
  add(a4, ft, 'fill');
  page.appendChild(a4); a4.x = 1560; a4.y = 0;
}

// ---------- run ----------
async function run() {
  FONTS = await figma.listAvailableFontsAsync();
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  await buildVariables();
  await buildTextStyles();

  const root = figma.root;
  const coverPage = root.children[0];
  coverPage.name = 'Cover';
  const compPage = figma.createPage(); compPage.name = 'Components';
  const tplPage = figma.createPage(); tplPage.name = 'Templates';

  await figma.setCurrentPageAsync(compPage);
  cursorY = 0;
  const steps = [['Lozenge', lozenges], ['Identity', identity], ['Buttons', buttons], ['Fields', fields], ['Tunisian fields', tunisianFields], ['Upload and error summary', uploadAndSummary], ['Feedback', feedback], ['Navigation', navigation], ['Pagination and search', navigationMore], ['Content', content], ['Records', records]];
  for (const [label, fn] of steps) {
    try { await fn(compPage); } catch (e) { note(label + ' failed: ' + (e && e.message ? e.message : e)); }
  }
  await figma.setCurrentPageAsync(tplPage);
  cursorY = 0;
  try { await template(tplPage); } catch (e) { note('Template failed: ' + e.message); }
  try { await receipt(tplPage); } catch (e) { note('Receipt failed: ' + e.message); }
  await figma.setCurrentPageAsync(coverPage);
  cursorY = 0;
  try { await cover(coverPage); } catch (e) { note('Cover failed: ' + e.message); }

  const made = Object.keys(C).length;
  note(made + ' components and sets built.');
  return LOG.join('\n');
}

run().then((msg) => figma.closePlugin('Bawaba built. ' + msg.split('\n').slice(-1)[0]))
  .catch((e) => figma.closePlugin('Bawaba builder stopped: ' + (e && e.message ? e.message : e)));
