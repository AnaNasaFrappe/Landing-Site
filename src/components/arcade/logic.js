// Pure game rules, kept free of React so `node logic.check.js` can verify them.

export const shuffle = (arr, rand = Math.random) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ── Pineapple Path (basic coding) ──
   Grid legend: S start, G goal (the frappe), # rock, . floor
   A program is a list of chips: { dir, n } = "move dir, repeat n times". */
export const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
export const MAX_REPEAT = 5;
export const MAX_CHIPS = 16;

export const LEVELS = [
  { name: "First steps", rows: ["S...", "##.#", "G..."] },
  { name: "Round the bend", rows: ["S.#...", "..#.#.", "....#G", "##...."] },
  { name: "Rock garden", rows: ["S#....", ".#.##.", "...#..", "#.##..", "....#G"] },
  { name: "Pineapple maze", rows: ["S.#.....", ".##...#.", ".#..#.#.", "....#.#.", "###.#.#.", "....#...", ".######.", "......#G"] },
  { name: "Zig-zag", rows: ["S.....", "#####.", "......", ".#####", "......", "#####G"] },
  { name: "The spiral", rows: ["S......", "######.", ".....#.", ".###.#.", ".#G..#.", ".#####.", "......."] },
  { name: "Long way home", rows: ["S......", "######.", ".......", ".######", ".......", "######.", "G......"] },
  { name: "Grand finale", rows: ["S.......#", "#######.#", "........#", ".########", ".........", "########.", "G#.......", ".#.######", "........."] },
];

export const parseLevel = (rows) => {
  let start, goal;
  rows.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c === "S") start = [x, y];
      if (c === "G") goal = [x, y];
    })
  );
  return { rows, w: rows[0].length, h: rows.length, start, goal };
};

const isBlocked = (lv, [x, y]) => x < 0 || y < 0 || x >= lv.w || y >= lv.h || lv.rows[y][x] === "#";
const same = (a, b) => a[0] === b[0] && a[1] === b[1];

export const expand = (chips) => chips.flatMap((c) => Array(c.n).fill(c.dir));

// Runs until the pineapple reaches the goal, bumps into something, or runs out of moves.
export const runProgram = (lv, chips) => {
  let pos = lv.start;
  const path = [pos];
  for (const dir of expand(chips)) {
    const next = [pos[0] + DIRS[dir][0], pos[1] + DIRS[dir][1]];
    if (isBlocked(lv, next)) return { path, outcome: "crash" };
    pos = next;
    path.push(pos);
    if (same(pos, lv.goal)) return { path, outcome: "win" };
  }
  return { path, outcome: "short" };
};

// Fewest chips (one chip = 1..MAX_REPEAT steps in a straight line) to reach the goal, or null.
export const fewestChips = (lv) => {
  const seen = new Set([lv.start.join()]);
  let frontier = [lv.start];
  for (let chips = 0; frontier.length; chips++) {
    const next = [];
    for (const p of frontier) {
      if (same(p, lv.goal)) return chips;
      for (const [dx, dy] of Object.values(DIRS)) {
        let q = p;
        for (let k = 1; k <= MAX_REPEAT; k++) {
          q = [q[0] + dx, q[1] + dy];
          if (isBlocked(lv, q)) break;
          if (!seen.has(q.join())) {
            seen.add(q.join());
            next.push(q);
          }
          if (same(q, lv.goal)) break; // the pineapple stops at the frappe
        }
      }
    }
    frontier = next;
  }
  return null;
};

export const starsFor = (used, best) => (used <= best ? 3 : used <= best + 2 ? 2 : 1);

/* ── Pattern Blender (problem-solving) ──
   Rules repeat with period ≤ 4 and six fruits are shown, so the pattern is always visible at least 1.5 times. */
export const FRUITS = ["🍍", "🍓", "🥝", "🍌", "🍇", "🥥"];
export const TIERS = [
  { rules: ["AB", "ABC", "AAB", "ABB"], options: 3 },
  { rules: ["ABCB", "AABB", "ABCD", "ABAC"], options: 3 },
  { rules: ["ABBA", "AABC", "ABCA", "ABCC", "ABAD"], options: 4 },
];
export const LEVEL_UP_EVERY = 5;

export const makePattern = (rand = Math.random, tier = 0) => {
  const { rules, options } = TIERS[Math.min(tier, TIERS.length - 1)];
  const rule = rules[Math.floor(rand() * rules.length)];
  const pool = shuffle(FRUITS, rand);
  const map = { A: pool[0], B: pool[1], C: pool[2], D: pool[3] };
  const seq = Array.from({ length: 7 }, (_, i) => map[rule[i % rule.length]]);
  const answer = seq[6];
  const opts = shuffle([answer, ...pool.filter((f) => f !== answer).slice(0, options - 1)], rand);
  return { shown: seq.slice(0, 6), answer, options: opts };
};

/* ── Mood Memory (emotional awareness) ── */
export const FEELINGS = [
  { id: "happy", face: "😄", word: "Happy", tip: "Happy feels light and bouncy. Share it, it's contagious!" },
  { id: "sad", face: "😢", word: "Sad", tip: "Sad is OK. A hug or a chat with someone you trust helps." },
  { id: "angry", face: "😠", word: "Angry", tip: "Angry feels hot. Try three slow breaths before you act." },
  { id: "scared", face: "😨", word: "Scared", tip: "Scared means your brain wants to protect you. Brave is feeling it and trying anyway." },
  { id: "surprised", face: "😲", word: "Surprised", tip: "Surprise is your brain going 'wait, WHAT?' in half a second." },
  { id: "proud", face: "😎", word: "Proud", tip: "Proud is what hard work feels like when it pays off." },
  { id: "tired", face: "🥱", word: "Tired", tip: "Tired is your body asking for a recharge. Rest is a power-up." },
  { id: "embarrassed", face: "😳", word: "Embarrassed", tip: "Everyone gets embarrassed. Laughing at yourself is a superpower." },
  { id: "excited", face: "🤩", word: "Excited", tip: "Excited is happy with the volume turned all the way up." },
  { id: "calm", face: "😌", word: "Calm", tip: "Calm is like a slow wave on a quiet beach." },
  { id: "curious", face: "🤔", word: "Curious", tip: "Curious is the feeling that starts every great adventure." },
  { id: "loved", face: "🥰", word: "Loved", tip: "Loved is warm and safe. Who could you make feel this way today?" },
];
export const MEMORY_LEVELS = [
  { name: "Warm-up", pairs: 4 },
  { name: "Feelings mix", pairs: 6 },
  { name: "Mood master", pairs: 8 },
];

// Each feeling appears twice: once as a face, once as a word.
export const buildDeck = (pairs, rand = Math.random) =>
  shuffle(
    shuffle(FEELINGS, rand)
      .slice(0, pairs)
      .flatMap((f) => [
        { key: `${f.id}-face`, id: f.id, kind: "face" },
        { key: `${f.id}-word`, id: f.id, kind: "word" },
      ]),
    rand
  );

export const memoryStars = (moves, pairs) => (moves <= Math.ceil(pairs * 1.5) ? 3 : moves <= pairs * 2 ? 2 : 1);
