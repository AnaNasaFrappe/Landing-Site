import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { STEPS, DAYS, DEFAULT_MIX, ingredients, mixStats, nameFor, randomMix, scoreOrder, dayStars } from "./frappe";
import LevelPicker from "./LevelPicker";
import { useProgress } from "./progress";

const REACTIONS = { 3: ["😍", "Perfect! Exactly what I wanted!"], 2: ["🙂", "Pretty good! Not quite everything."], 1: ["😬", "Hmm… that's not what I ordered."] };
const SHAKE_MS = 700;

/* ── shared pieces ── */
const Mixer = ({ mix, onChange }) => (
  <div className="fl-controls">
    {STEPS.map((step) => (
      <fieldset key={step.key} className="fl-step">
        <legend className="t-label text-fog">{step.label}</legend>
        <div className="fl-options">
          {step.options.map((o) => (
            <button
              key={o.id}
              type="button"
              className={`fl-option ${mix[step.key] === o.id ? "is-active" : ""}`}
              aria-pressed={mix[step.key] === o.id}
              onClick={() => onChange(step.key, o.id)}
            >
              <span aria-hidden>{o.emoji}</span> {o.name}
            </button>
          ))}
        </div>
      </fieldset>
    ))}
  </div>
);

const Cup = ({ mix, shaking }) => {
  const { base, fruit, topping, twist } = ingredients(mix);
  return (
    <div className={`fl-cup-wrap fx-${twist.id} ${shaking ? "is-shaking" : ""}`}>
      <span className="fl-topping" aria-hidden>{topping.emoji}</span>
      <div className="fl-cup" aria-hidden>
        <div className="fl-layer" style={{ background: fruit.color, height: "55%" }} />
        <div className="fl-layer" style={{ background: base.color, height: "45%" }} />
        {twist.id === "fizz" && <div className="fl-bubbles" />}
        {twist.id === "galaxy" && <div className="fl-galaxy" />}
      </div>
      <span className="fl-straw" aria-hidden />
    </div>
  );
};

const StatBars = ({ bars }) => (
  <dl className="fl-stats">
    {bars.map(([label, v, c]) => (
      <div key={label}>
        <dt className="flex justify-between text-xs text-fog">
          {label} <span>{v}%</span>
        </dt>
        <dd className="fl-bar">
          <span style={{ width: `${v}%`, background: c }} />
        </dd>
      </div>
    ))}
  </dl>
);

const useShake = () => {
  const [shaking, setShaking] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const shake = (then) => {
    setShaking(true);
    timer.current = setTimeout(() => {
      setShaking(false);
      then?.();
    }, SHAKE_MS);
  };
  return [shaking, shake];
};

/* ── Café shift: serve 5 customers per day ── */
const Cafe = () => {
  const [stars, record] = useProgress("ananasa-cafe-stars");
  const [day, setDay] = useState(0);
  const [orderIdx, setOrderIdx] = useState(0);
  const [results, setResults] = useState([]); // stars per served order
  const [coins, setCoins] = useState(0);
  const [served, setServed] = useState(null); // scoreOrder(...) for the current customer
  const [mix, setMix] = useState(DEFAULT_MIX);
  const [shaking, shake] = useShake();

  const orders = DAYS[day].orders;
  const order = orders[orderIdx];
  const dayDone = results.length === orders.length;
  const stats = mixStats(mix);

  const startDay = (i) => {
    setDay(i);
    setOrderIdx(0);
    setResults([]);
    setCoins(0);
    setServed(null);
    setMix(DEFAULT_MIX);
  };

  const serve = () =>
    shake(() => {
      const res = scoreOrder(order, mix);
      const all = [...results, res.stars];
      setServed(res);
      setResults(all);
      setCoins((c) => c + res.tip);
      if (all.length === orders.length) record(day, dayStars(all));
    });

  const nextCustomer = () => {
    setServed(null);
    setOrderIdx((i) => i + 1);
  };

  if (dayDone && !served) {
    const earned = dayStars(results);
    return (
      <div className="cafe-summary text-center">
        <p className="text-6xl">{earned === 3 ? "🏆" : earned === 2 ? "🎉" : "☕"}</p>
        <p className="t-display text-3xl text-white mt-3">{DAYS[day].name}: closed!</p>
        <p className="text-gold text-2xl mt-2">
          {"★".repeat(earned)}
          <span className="text-white/20">{"★".repeat(3 - earned)}</span>
        </p>
        <p className="text-fog mt-2">
          {results.filter((s) => s === 3).length} of {orders.length} orders perfect, 🪙 {coins} in tips
        </p>
        <div className="flex flex-wrap gap-2 justify-center mt-6">
          <button type="button" className="btn btn-ghost" onClick={() => startDay(day)}>
            Replay day
          </button>
          {day < DAYS.length - 1 && (
            <button type="button" className="btn btn-gold" onClick={() => startDay(day + 1)}>
              Open {DAYS[day + 1].name.split(": ")[0]}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="cafe">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelPicker levels={DAYS} current={day} stars={stars} onPick={startDay} />
        <p className="t-label text-fog">
          Customer {orderIdx + 1} of {orders.length}, 🪙 {coins} earned
        </p>
      </div>

      <div className="cafe-layout">
        <motion.div
          key={`${day}-${orderIdx}`}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="cafe-customer"
        >
          <div className="flex items-center gap-4">
            <span className="cafe-who" aria-hidden>{served ? REACTIONS[served.stars][0] : order.who}</span>
            <div>
              <p className="t-label text-teal-bright">{DAYS[day].name}</p>
              <p className="t-display text-2xl text-white">{order.name}</p>
            </div>
          </div>
          <p className="cafe-bubble">“{served ? REACTIONS[served.stars][1] : order.says}”</p>
          <ul className="cafe-needs" aria-label="Order">
            {order.needs.map((n, i) => {
              const state = served ? (served.results[i] ? "is-met" : "is-missed") : "";
              return (
                <li key={n.label} className={state}>
                  <span aria-hidden>{served ? (served.results[i] ? "✓" : "✗") : "○"}</span>
                  {n.label}
                  {served && <span className="sr-only">{served.results[i] ? " (met)" : " (missed)"}</span>}
                </li>
              );
            })}
          </ul>
        </motion.div>

        <Mixer mix={mix} onChange={(key, id) => !served && setMix((m) => ({ ...m, [key]: id }))} />

        <div className="fl-result">
          <Cup mix={mix} shaking={shaking} />
          <div className="fl-card">
            <h4 className="t-display text-xl text-white">{nameFor(mix)}</h4>
            <StatBars bars={[["Sweetness", stats.sweet, "#ffc93c"], ["Chaos", stats.chaos, "#ff5c7a"]]} />
          </div>
          <div className="w-full" role="status" aria-live="polite">
            {served ? (
              <div className="cafe-served">
                <p className="text-gold font-bold text-lg">
                  {"★".repeat(served.stars)}
                  <span className="text-white/20">{"★".repeat(3 - served.stars)}</span> +🪙{served.tip}
                </p>
                <button type="button" className="btn btn-gold w-full mt-3" onClick={nextCustomer}>
                  {orderIdx + 1 === orders.length ? "Close up shop" : "Next customer"}
                </button>
              </div>
            ) : (
              <button type="button" className="btn btn-gold w-full" onClick={serve} disabled={shaking}>
                {shaking ? "Shaking…" : "🥤 Shake & serve"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Free mix: no rules, just vibes ── */
const FreeMix = () => {
  const [mix, setMix] = useState(DEFAULT_MIX);
  const [shaking, shake] = useShake();
  const { sweet, chaos } = mixStats(mix);
  const courage = Math.min(100, Math.round(chaos * 1.2 + (sweet < 30 ? 20 : 0)));
  const i = ingredients(mix);

  return (
    <div className="fl">
      <div className="flex flex-col gap-4">
        <Mixer mix={mix} onChange={(key, id) => setMix((m) => ({ ...m, [key]: id }))} />
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-gold flex-1" onClick={() => shake()} disabled={shaking}>
            {shaking ? "Shaking…" : "Shake it!"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => shake(() => setMix(randomMix()))} disabled={shaking}>
            🎲 Surprise me
          </button>
        </div>
      </div>
      <div className="fl-result">
        <Cup mix={mix} shaking={shaking} />
        <div className="fl-card" role="status" aria-live="polite">
          <p className="t-label text-teal-bright">Your creation</p>
          <h4 className="t-display text-2xl sm:text-3xl text-white mt-2">{nameFor(mix)}</h4>
          <p className="text-fog text-sm mt-1">
            {i.base.name}, {i.fruit.name}, {i.topping.name}, {i.twist.name}
          </p>
          <StatBars bars={[["Sweetness", sweet, "#ffc93c"], ["Chaos", chaos, "#ff5c7a"], ["Courage to drink", courage, "#00c4be"]]} />
        </div>
      </div>
    </div>
  );
};

const FrappeCafe = () => {
  const [mode, setMode] = useState("cafe");
  return (
    <div className="flex flex-col gap-5">
      <div className="fl-modes" role="group" aria-label="Mode">
        {[
          ["cafe", "☕ Café shift"],
          ["free", "🧪 Free mix"],
        ].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} className={`fl-mode ${mode === id ? "is-active" : ""}`} onClick={() => setMode(id)}>
            {label}
          </button>
        ))}
      </div>
      {mode === "cafe" ? <Cafe /> : <FreeMix />}
    </div>
  );
};

export default FrappeCafe;
