// Voxel pineapple slice with a bendy straw, matching the pixel logo. Pure data so it can be checked in node.
export const VOXEL_COLORS = {
  flesh: "#ffd93d",
  fleshAlt: "#ffcc29",
  core: "#ffee99",
  rind: "#f28c0f",
  rindDark: "#c9650a",
  straw: "#3de3e3",
  strawDark: "#1a9fa6",
};

const R = 7.5; // slice radius in voxels
const DEPTH = 3; // slice thickness
const HOLE = 1.9;

// Returns [{ x, y, z, color }], centred on the slice.
export function buildSlice() {
  const out = [];
  const taken = new Set();
  const add = (x, y, z, color) => {
    const k = `${x},${y},${z}`;
    if (taken.has(k)) return;
    taken.add(k);
    out.push({ x, y, z, color });
  };

  // Straw first so it wins where it passes through the hole.
  const strawCol = (x, y, z, color) => {
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) add(x + dx, y + dy, z, color);
  };
  for (let z = -1; z <= DEPTH; z++) strawCol(-1, -1, z, VOXEL_COLORS.straw); // pierces the hole
  for (let i = 1; i <= 8; i++) strawCol(-1 + i, -1 + i, DEPTH + Math.floor(i / 2), VOXEL_COLORS.straw);
  for (let j = 1; j <= 4; j++) strawCol(7, 7 + j, DEPTH + 4, VOXEL_COLORS.strawDark); // the bendy neck
  for (let k = 1; k <= 3; k++) strawCol(7 + k, 11 + k, DEPTH + 4, VOXEL_COLORS.straw);

  const lim = Math.ceil(R);
  for (let x = -lim; x <= lim; x++) {
    for (let y = -lim; y <= lim; y++) {
      const r = Math.hypot(x + 0.5, y + 0.5);
      if (r > R || r < HOLE) continue;
      for (let z = 0; z < DEPTH; z++) {
        let color;
        if (r > R - 1.1) color = x + y > 3 ? VOXEL_COLORS.rindDark : VOXEL_COLORS.rind;
        else if (r < 3.4) color = VOXEL_COLORS.core;
        else color = (x * 7 + y * 13) % 5 === 0 ? VOXEL_COLORS.fleshAlt : VOXEL_COLORS.flesh;
        add(x, y, z, color);
      }
    }
  }
  return out;
}
