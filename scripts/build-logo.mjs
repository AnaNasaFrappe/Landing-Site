// Draws the Ananasa Frappé pixel logo on an exact grid and writes crisp SVGs.
// Run: node scripts/build-logo.mjs   (outputs src/assets/logo*.svg and public/favicon.svg)
import fs from "fs";

const INK = "#000000";
const C = {
  face: "#FFD93D", faceShade: "#FFBE1A", faceLight: "#FFF6C8", core: "#FFEE99",
  rind: "#F28C0F", rindDark: "#B5530A", hole: "#7A3B05",
  straw: "#3DE3E3", strawLight: "#C9FFFF", strawDark: "#1A9FA6",
};

// Chunky glyphs: 3px strokes, 2px counters. `top` = first row (cap/ascender 0, x-height 4).
const G = {
  A: [0, ".######.", "########", "###..###", "###..###", "###..###", "###..###", "########", "########", "###..###", "###..###", "###..###", "###..###", "###..###"],
  n: [4, "#######.", "########", "###..###", "###..###", "###..###", "###..###", "###..###", "###..###", "###..###"],
  a: [4, ".######.", ".....###", ".....###", ".#######", "########", "###..###", "###..###", "########", ".#######"],
  s: [4, ".#######", "########", "###.....", "###.....", "#######.", ".#######", ".....###", "########", "#######."],
  f: [0, "...####", "..#####", "..###..", "..###..", "#######", "#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
  r: [4, "######.", "#######", "###....", "###....", "###....", "###....", "###....", "###....", "###...."],
  p: [4, "#######.", "########", "###..###", "###..###", "###..###", "###..###", "###..###", "########", "#######.", "###.....", "###.....", "###.....", "###....."],
  é: [0, "....###.", "...###..", "..###...", "........", ".######.", "########", "###..###", "###..###", "########", "########", "###.....", "########", ".#######"],
};

const make = () => new Map();
const set = (px, x, y, c) => px.set(`${x},${y}`, c);
const has = (px, x, y) => px.has(`${x},${y}`);

function word(px, text, x0, y0) {
  let x = x0;
  for (const ch of text) {
    const [top, ...rows] = G[ch];
    rows.forEach((row, ry) => [...row].forEach((c, rx) => c === "#" && set(px, x + rx, y0 + top + ry, INK)));
    x += rows[0].length + 1;
  }
  return x - 1; // right edge (exclusive of gap)
}

// Black outline around a layer, drawn on 4-neighbours that the layer doesn't cover.
function outline(px, layer, width = 2) {
  let shape = new Map(layer);
  for (let i = 0; i < width; i++) {
    const ring = make();
    for (const k of shape.keys()) {
      const [x, y] = k.split(",").map(Number);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!has(shape, x + dx, y + dy)) ring.set(`${x + dx},${y + dy}`, INK);
    }
    for (const [k] of ring) { set(px, ...k.split(",").map(Number), INK); shape.set(k, INK); }
  }
  for (const [k, c] of layer) px.set(k, c);
}

const inEllipse = (x, y, cx, cy, rx, ry) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1;

// Pineapple ring seen from the front-left: yellow face, orange rind showing on the right, straw in the hole.
function slice(px, cx, cy) {
  const rx = 7.5, ry = 9.5, depth = 4;
  const base = make();
  for (let y = Math.floor(cy - ry) - 1; y <= cy + ry + 1; y++) {
    for (let x = Math.floor(cx - rx) - 1; x <= cx + rx + depth + 1; x++) {
      const face = inEllipse(x, y, cx, cy, rx, ry);
      const rind = [1, 2, 3, 4].some((d) => inEllipse(x, y, cx + d, cy, rx, ry));
      if (face) {
        const edge = !inEllipse(x, y, cx, cy, rx - 0.9, ry - 0.9);
        const light = edge && x + 0.5 < cx - 1 && y + 0.5 < cy - 2;
        const core = inEllipse(x, y, cx, cy, 3.6, 4.4); // paler core reads as pineapple, not orange
        base.set(`${x},${y}`, light ? C.faceLight : edge ? C.faceShade : core ? C.core : C.face);
      } else if (rind) {
        base.set(`${x},${y}`, inEllipse(x, y, cx + 3, cy, rx, ry) ? C.rind : C.rindDark);
      }
      if (inEllipse(x, y, cx, cy, 2, 2.6)) base.set(`${x},${y}`, C.hole);
    }
  }
  outline(px, base);

  // Bendy straw: rises from the hole at 45°, goes up, then kinks right.
  const straw = make();
  const put = (x, y) => { for (let t = 0; t < 3; t++) straw.set(`${x + t},${y}`, C.straw); };
  const sx = Math.round(cx) - 1, sy = Math.round(cy);
  for (let i = 0; i <= 8; i++) put(sx + i, sy - i);
  for (let j = 1; j <= 4; j++) put(sx + 8, sy - 8 - j);
  for (let k = 1; k <= 3; k++) put(sx + 8 + k, sy - 12 - k);
  for (const [k] of straw) {
    const [x, y] = k.split(",").map(Number);
    if (!has(straw, x - 1, y)) straw.set(k, C.strawLight);
    else if (!has(straw, x + 1, y)) straw.set(k, C.strawDark);
  }
  outline(px, straw);
}

function toSvg(px, title) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const k of px.keys()) {
    const [x, y] = k.split(",").map(Number);
    minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
  }
  const byColor = {};
  for (let y = minY; y <= maxY; y++) {
    let x = minX;
    while (x <= maxX) {
      const c = px.get(`${x},${y}`);
      if (!c) { x++; continue; }
      let w = 1;
      while (px.get(`${x + w},${y}`) === c) w++;
      (byColor[c] ??= []).push(`M${x - minX} ${y - minY}h${w}v1h-${w}z`);
      x += w;
    }
  }
  const W = maxX - minX + 1, H = maxY - minY + 1;
  const paths = Object.entries(byColor).map(([c, d]) => `<path fill="${c}" d="${d.join("")}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 8}" height="${H * 8}" shape-rendering="crispEdges" role="img" aria-label="${title}"><title>${title}</title>${paths}</svg>\n`;
}

// Full stacked lockup: "Ananasa" + slice, "frappé" indented below.
const lockup = make();
const end = word(lockup, "Ananasa", 0, 0);
word(lockup, "frappé", 9, 15);
slice(lockup, end + 11, 4);

// One-line wordmark for the nav.
const line = make();
slice(line, word(line, "Ananasa", 0, 0) + 11, 4);

// Mark only, for the favicon and small spaces.
const mark = make();
slice(mark, 0, 0);

const out = {
  "src/assets/logo.svg": toSvg(lockup, "Ananasa Frappe"),
  "src/assets/logo-line.svg": toSvg(line, "Ananasa Frappe"),
  "src/assets/logo-mark.svg": toSvg(mark, "Ananasa Frappe"),
  "public/favicon.svg": toSvg(mark, "Ananasa Frappe"),
};
for (const [f, svg] of Object.entries(out)) fs.writeFileSync(new URL(`../${f}`, import.meta.url), svg);

// Self-check: every glyph row matches its glyph width, and the lockup has no stray colours.
for (const [ch, [, ...rows]] of Object.entries(G)) {
  if (new Set(rows.map((r) => r.length)).size !== 1) throw new Error(`glyph ${ch} has uneven rows`);
}
const allowed = new Set([INK, ...Object.values(C)]);
for (const c of lockup.values()) if (!allowed.has(c)) throw new Error(`unexpected colour ${c}`);
console.log("logo written:", Object.keys(out).join(", "));
