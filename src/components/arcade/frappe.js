// Frappe Café rules: ingredients, customer orders and scoring. Pure, so logic.check.js can verify them.

export const STEPS = [
  {
    key: "base",
    label: "Base",
    options: [
      { id: "coconut", name: "Coconut milk", emoji: "🥥", color: "#f4efe6", sweet: 15, chaos: 0 },
      { id: "oat", name: "Oat milk", emoji: "🌾", color: "#e8d3a8", sweet: 10, chaos: 5 },
      { id: "sparkling", name: "Sparkling water", emoji: "💧", color: "#bfe9f2", sweet: 0, chaos: 20 },
      { id: "chocolate", name: "Chocolate", emoji: "🍫", color: "#7a4a2e", sweet: 35, chaos: 10 },
      { id: "matcha", name: "Green tea", emoji: "🍵", color: "#9bd27a", sweet: 0, chaos: 5 },
      { id: "candy", name: "Candy milk", emoji: "🍬", color: "#ff9ad5", sweet: 40, chaos: 25 },
    ],
  },
  {
    key: "fruit",
    label: "Fruit",
    options: [
      { id: "pineapple", name: "Pineapple", emoji: "🍍", color: "#ffc93c", sweet: 25, chaos: 10 },
      { id: "strawberry", name: "Strawberry", emoji: "🍓", color: "#ff5c7a", sweet: 25, chaos: 5 },
      { id: "mango", name: "Mango", emoji: "🥭", color: "#ff9f1c", sweet: 30, chaos: 5 },
      { id: "kiwi", name: "Kiwi", emoji: "🥝", color: "#7ccf4a", sweet: 10, chaos: 15 },
      { id: "banana", name: "Banana", emoji: "🍌", color: "#ffe66d", sweet: 30, chaos: 0 },
      { id: "dragonfruit", name: "Dragonfruit", emoji: "🐉", color: "#ff3fa4", sweet: 15, chaos: 25 },
    ],
  },
  {
    key: "topping",
    label: "Topping",
    options: [
      { id: "cloud", name: "Whipped cloud", emoji: "☁️", sweet: 20, chaos: 0 },
      { id: "rainbow", name: "Rainbow sprinkles", emoji: "🌈", sweet: 25, chaos: 15 },
      { id: "chili", name: "Chili flakes", emoji: "🌶️", sweet: 0, chaos: 40 },
      { id: "gummy", name: "Gummy bears", emoji: "🧸", sweet: 30, chaos: 20 },
      { id: "popcorn", name: "Popcorn", emoji: "🍿", sweet: 10, chaos: 15 },
      { id: "mint", name: "Mint leaf", emoji: "🌿", sweet: 0, chaos: 0 },
    ],
  },
  {
    key: "twist",
    label: "Secret twist",
    options: [
      { id: "glow", name: "Glow-in-the-dark", emoji: "✨", word: "Glowing", sweet: 0, chaos: 25 },
      { id: "fizz", name: "Extra fizzy", emoji: "🎉", word: "Fizzing", sweet: 5, chaos: 20 },
      { id: "frost", name: "Frozen solid", emoji: "🧊", word: "Frosty", sweet: 0, chaos: 10 },
      { id: "flip", name: "Upside-down", emoji: "🙃", word: "Topsy-Turvy", sweet: 0, chaos: 35 },
      { id: "galaxy", name: "Galaxy swirl", emoji: "🌌", word: "Cosmic", sweet: 5, chaos: 30 },
      { id: "tiny", name: "Teeny-tiny", emoji: "🔬", word: "Teeny", sweet: 0, chaos: 15 },
    ],
  },
];

const byStep = Object.fromEntries(STEPS.map((s) => [s.key, Object.fromEntries(s.options.map((o) => [o.id, o]))]));
export const DEFAULT_MIX = { base: "coconut", fruit: "pineapple", topping: "cloud", twist: "glow" };

export const ingredients = (mix) => Object.fromEntries(STEPS.map((s) => [s.key, byStep[s.key][mix[s.key]]]));

export const mixStats = (mix) => {
  const parts = Object.values(ingredients(mix));
  const total = (k) => Math.min(100, parts.reduce((sum, o) => sum + o[k], 0));
  return { sweet: total("sweet"), chaos: total("chaos") };
};

const NOUNS = ["Tornado", "Lagoon", "Rocket", "Volcano", "Daydream", "Hurricane", "Moonbeam", "Jamboree", "Wobble", "Kaboom"];
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
// Same recipe, same name.
export const nameFor = (mix) => {
  const { fruit, twist } = ingredients(mix);
  return `The ${twist.word} ${fruit.name} ${NOUNS[hash(Object.values(mix).join()) % NOUNS.length]}`;
};

export const randomMix = (rand = Math.random) =>
  Object.fromEntries(STEPS.map((s) => [s.key, s.options[Math.floor(rand() * s.options.length)].id]));

/* Requirements:
   { stat: "sweet"|"chaos", min?, max? }      a stat range
   { step, anyOf: [ids] }                     must use one of these
   { step, noneOf: [ids] }                    must avoid these */
const r = {
  sweetAtLeast: (min) => ({ stat: "sweet", min, label: `Sweetness ${min}%+` }),
  sweetAtMost: (max) => ({ stat: "sweet", max, label: `Sweetness ${max}% or less` }),
  chaosAtLeast: (min) => ({ stat: "chaos", min, label: `Chaos ${min}%+` }),
  chaosAtMost: (max) => ({ stat: "chaos", max, label: `Chaos ${max}% or less` }),
  has: (step, anyOf, label) => ({ step, anyOf, label }),
  not: (step, noneOf, label) => ({ step, noneOf, label }),
};

export const DAYS = [
  {
    name: "Day 1: Opening day",
    orders: [
      { who: "🐒", name: "Coco", says: "Something super sweet, and it HAS to have banana!", needs: [r.sweetAtLeast(60), r.has("fruit", ["banana"], "Banana")] },
      { who: "🧑‍🚀", name: "Astro Ana", says: "Make it glow so I can find it in space.", needs: [r.has("twist", ["glow", "galaxy"], "Glow or galaxy twist")] },
      { who: "🦖", name: "Rexy", says: "MAXIMUM CHAOS. ROAR!", needs: [r.chaosAtLeast(80)] },
      { who: "👵", name: "Granny Pina", says: "Pineapple, of course. And go easy on the sugar, dear.", needs: [r.has("fruit", ["pineapple"], "Pineapple"), r.sweetAtMost(45)] },
      { who: "🐢", name: "Shelly", says: "Something calm and chilly. Nothing wild.", needs: [r.chaosAtMost(30), r.has("twist", ["frost"], "Frozen solid")] },
    ],
  },
  {
    name: "Day 2: Lunch rush",
    orders: [
      { who: "🐙", name: "Inky", says: "Pink and fizzy, please! Bubbles make me wiggle.", needs: [r.has("fruit", ["strawberry", "dragonfruit"], "A pink fruit"), r.has("twist", ["fizz"], "Extra fizzy")] },
      { who: "🤖", name: "Bolt", says: "ZERO SUGAR. MAXIMUM FIZZ. BEEP.", needs: [r.sweetAtMost(15), r.has("twist", ["fizz"], "Extra fizzy")] },
      { who: "🐻", name: "Bruno", says: "Chocolate everything! But no chili, please.", needs: [r.has("base", ["chocolate"], "Chocolate base"), r.not("topping", ["chili"], "No chili")] },
      { who: "🧚", name: "Pixie", says: "Rainbows! Sparkles! Make it magical!", needs: [r.has("topping", ["rainbow"], "Rainbow sprinkles"), r.has("twist", ["glow", "galaxy"], "Something sparkly")] },
      { who: "🦊", name: "Fennec", says: "Surprise me… but make it a little spicy.", needs: [r.has("topping", ["chili"], "Chili flakes"), r.chaosAtLeast(60)] },
    ],
  },
  {
    name: "Day 3: Festival chaos",
    orders: [
      { who: "🐧", name: "Pingu", says: "Frozen solid, nothing tropical, and not too sweet.", needs: [r.has("twist", ["frost"], "Frozen solid"), r.not("fruit", ["pineapple", "mango", "banana"], "No tropical fruit"), r.sweetAtMost(40)] },
      { who: "🎃", name: "Jack", says: "Upside-down, spooky-sweet, and full of gummy bears!", needs: [r.has("twist", ["flip"], "Upside-down"), r.has("topping", ["gummy"], "Gummy bears"), r.sweetAtLeast(50)] },
      { who: "🧘", name: "Zen", says: "Green, calm and minty. Breathe in…", needs: [r.has("base", ["matcha"], "Green tea base"), r.has("topping", ["mint"], "Mint leaf"), r.chaosAtMost(30)] },
      { who: "🐉", name: "Ember", says: "Dragonfruit. Galaxy. CHAOS. Obviously.", needs: [r.has("fruit", ["dragonfruit"], "Dragonfruit"), r.has("twist", ["galaxy"], "Galaxy swirl"), r.chaosAtLeast(70)] },
      { who: "🐭", name: "Squeak", says: "Teeny-tiny and sweet, but I'm scared of chili!", needs: [r.has("twist", ["tiny"], "Teeny-tiny"), r.sweetAtLeast(50), r.not("topping", ["chili"], "No chili")] },
    ],
  },
];

export const checkNeed = (need, mix, stats = mixStats(mix)) => {
  if (need.stat) return (need.min == null || stats[need.stat] >= need.min) && (need.max == null || stats[need.stat] <= need.max);
  if (need.anyOf) return need.anyOf.includes(mix[need.step]);
  return !need.noneOf.includes(mix[need.step]);
};

// 3 stars = every request met, 2 = more than half, 1 = you tried.
export const scoreOrder = (order, mix) => {
  const results = order.needs.map((n) => checkNeed(n, mix));
  const met = results.filter(Boolean).length;
  const stars = met === results.length ? 3 : met / results.length > 0.5 ? 2 : 1;
  return { results, stars, tip: stars * 2 + (stars === 3 ? 1 : 0) };
};

export const dayStars = (perOrderStars) => {
  const perfect = perOrderStars.filter((s) => s === 3).length;
  return perfect === perOrderStars.length ? 3 : perfect >= 3 ? 2 : 1;
};
