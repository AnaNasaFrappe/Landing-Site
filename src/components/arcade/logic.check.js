// Self-check for the mini-game rules. Run: node src/components/arcade/logic.check.js
import assert from "node:assert/strict";
import {
  LEVELS, MAX_CHIPS, parseLevel, runProgram, fewestChips, starsFor, expand,
  TIERS, makePattern, FEELINGS, MEMORY_LEVELS, buildDeck, memoryStars,
} from "./logic.js";
import { STEPS, DAYS, DEFAULT_MIX, mixStats, checkNeed, scoreOrder, dayStars, nameFor, randomMix } from "./frappe.js";

let seed = 42;
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

/* Pineapple Path */
for (const { name, rows } of LEVELS) {
  const lv = parseLevel(rows);
  assert.ok(lv.start && lv.goal, `${name}: needs S and G`);
  assert.ok(rows.every((r) => r.length === lv.w), `${name}: rows must be equal width`);
  const best = fewestChips(lv);
  assert.notEqual(best, null, `${name}: unsolvable`);
  assert.ok(best <= MAX_CHIPS, `${name}: needs ${best} chips but only ${MAX_CHIPS} allowed`);
}
// difficulty should never go down from one level to the next
const bests = LEVELS.map((l) => fewestChips(parseLevel(l.rows)));
bests.forEach((b, i) => i && assert.ok(b >= bests[i - 1] - 1, `level ${i + 1} is much easier than level ${i}`));

const l1 = parseLevel(LEVELS[0].rows);
const c = (dir, n = 1) => ({ dir, n });
assert.deepEqual(expand([c("right", 2), c("down")]), ["right", "right", "down"]);
assert.equal(fewestChips(l1), 3); // →×2, ↓×2, ←×2
assert.equal(runProgram(l1, [c("right", 2), c("down", 2), c("left", 2)]).outcome, "win");
assert.equal(runProgram(l1, [c("down")]).outcome, "crash");
assert.equal(runProgram(l1, [c("left")]).outcome, "crash");
assert.equal(runProgram(l1, [c("right")]).outcome, "short");
assert.equal(runProgram(l1, [c("right", 2), c("down", 2), c("left", 5)]).outcome, "win"); // stops at the frappe
assert.equal(starsFor(3, 3), 3);
assert.equal(starsFor(5, 3), 2);
assert.equal(starsFor(9, 3), 1);

/* Pattern Blender: every puzzle is fair, i.e. the shortest repeating rule in what's shown predicts the answer */
const minimalPeriodGuess = (seq) => {
  for (let p = 1; p < seq.length; p++) if (seq.every((f, i) => i < p || f === seq[i - p])) return seq[6 - p];
};
TIERS.forEach((tier, t) => {
  for (let i = 0; i < 400; i++) {
    const p = makePattern(rand, t);
    assert.equal(p.shown.length, 6);
    assert.equal(p.options.length, tier.options);
    assert.equal(new Set(p.options).size, tier.options);
    assert.ok(p.options.includes(p.answer));
    assert.equal(minimalPeriodGuess(p.shown), p.answer, `ambiguous pattern ${p.shown.join("")}`);
  }
});

/* Mood Memory */
for (const { pairs } of MEMORY_LEVELS) {
  assert.ok(pairs <= FEELINGS.length);
  const deck = buildDeck(pairs, rand);
  assert.equal(deck.length, pairs * 2);
  assert.equal(new Set(deck.map((d) => d.key)).size, deck.length);
  const byId = Object.groupBy(deck, (d) => d.id);
  Object.values(byId).forEach((cards) => assert.deepEqual(cards.map((x) => x.kind).sort(), ["face", "word"]));
}
assert.equal(memoryStars(6, 4), 3);
assert.equal(memoryStars(8, 4), 2);
assert.equal(memoryStars(9, 4), 1);

/* Frappe Café: every order must be perfectly makeable, and need ids must exist */
const ids = Object.fromEntries(STEPS.map((s) => [s.key, new Set(s.options.map((o) => o.id))]));
const allMixes = STEPS.reduce((acc, s) => acc.flatMap((m) => s.options.map((o) => ({ ...m, [s.key]: o.id }))), [{}]);
assert.equal(allMixes.length, 6 ** 4);
for (const day of DAYS) {
  for (const order of day.orders) {
    for (const n of order.needs) {
      [...(n.anyOf ?? []), ...(n.noneOf ?? [])].forEach((id) => assert.ok(ids[n.step].has(id), `${order.name}: unknown ${n.step} "${id}"`));
      assert.ok(n.label, `${order.name}: need without label`);
    }
    const perfect = allMixes.filter((m) => scoreOrder(order, m).stars === 3).length;
    assert.ok(perfect > 0, `${order.name}'s order can't be made`);
    assert.ok(perfect < allMixes.length, `${order.name}'s order is satisfied by everything`);
  }
}
assert.deepEqual(mixStats(DEFAULT_MIX), { sweet: 60, chaos: 35 });
assert.equal(checkNeed({ stat: "sweet", min: 60 }, DEFAULT_MIX), true);
assert.equal(checkNeed({ step: "topping", noneOf: ["cloud"] }, DEFAULT_MIX), false);
assert.equal(dayStars([3, 3, 3, 3, 3]), 3);
assert.equal(dayStars([3, 3, 3, 1, 2]), 2);
assert.equal(dayStars([3, 1, 1, 1, 2]), 1);
assert.equal(nameFor(DEFAULT_MIX), nameFor({ ...DEFAULT_MIX })); // stable names
const rm = randomMix(rand);
STEPS.forEach((s) => assert.ok(ids[s.key].has(rm[s.key])));

console.log("arcade logic: all checks passed");
console.log("path fewest chips per level:", bests.join(", "));
