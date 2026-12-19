import { useEffect, useState } from "react";
import { makePattern, TIERS, LEVEL_UP_EVERY } from "./logic";
import { useProgress } from "./progress";

const ROUND_SECONDS = 30;
const LEVEL_UP_BONUS = 5;
const tierFor = (correct) => Math.min(Math.floor(correct / LEVEL_UP_EVERY), TIERS.length - 1);

const PatternBlender = () => {
  const [phase, setPhase] = useState("idle"); // idle | playing
  const [pattern, setPattern] = useState(makePattern);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [records, saveRecord] = useProgress("ananasa-blender-best");
  const best = records[0] ?? 0;
  const [bestAtStart, setBestAtStart] = useState(0);
  const [flash, setFlash] = useState(null); // 'good' | 'bad'
  const [levelUp, setLevelUp] = useState(false);
  const tier = tierFor(correct);

  // "over" is derived from the clock rather than stored, so no effect has to flip it.
  const view = phase === "playing" && timeLeft <= 0 ? "over" : phase;

  useEffect(() => {
    if (view !== "playing") return;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [view]);

  const start = () => {
    setBestAtStart(best);
    setScore(0);
    setStreak(0);
    setCorrect(0);
    setLevelUp(false);
    setTimeLeft(ROUND_SECONDS);
    setPattern(makePattern());
    setPhase("playing");
  };

  const pick = (fruit) => {
    if (view !== "playing") return;
    const right = fruit === pattern.answer;
    // streaks pay out: every 3 in a row adds a bonus point
    const nextScore = score + (right ? 1 + Math.floor((streak + 1) / 3) : 0);
    setScore(nextScore);
    saveRecord(0, nextScore);
    setStreak((s) => (right ? s + 1 : 0));
    setFlash(right ? "good" : "bad");
    setTimeout(() => setFlash(null), 250);
    const nextCorrect = correct + (right ? 1 : 0);
    const nextTier = tierFor(nextCorrect);
    if (nextTier > tier) {
      // new tier: harder rules, maybe a 4th choice, and a little extra time to enjoy it
      setTimeLeft((t) => t + LEVEL_UP_BONUS);
      setLevelUp(true);
      setTimeout(() => setLevelUp(false), 1400);
    }
    setCorrect(nextCorrect);
    setPattern(makePattern(Math.random, nextTier));
  };

  return (
    <div className="pb">
      <div className="pb-hud">
        <div>
          <p className="t-label text-fog">Score</p>
          <p className="t-display text-3xl text-gold">{score}</p>
        </div>
        <div>
          <p className="t-label text-fog">Streak</p>
          <p className="t-display text-3xl text-white">{streak >= 3 ? `🔥${streak}` : streak}</p>
        </div>
        <div>
          <p className="t-label text-fog">Level</p>
          <p className="t-display text-3xl text-green">{tier + 1}</p>
        </div>
        <div>
          <p className="t-label text-fog">Time</p>
          <p className={`t-display text-3xl ${timeLeft <= 5 && view === "playing" ? "text-[#f87171]" : "text-teal-bright"}`}>
            {view === "playing" ? timeLeft : view === "over" ? 0 : ROUND_SECONDS}s
          </p>
        </div>
      </div>
      <div className="pb-timer" aria-hidden>
        <div style={{ width: `${view === "playing" ? Math.min(100, (timeLeft / ROUND_SECONDS) * 100) : view === "over" ? 0 : 100}%` }} />
      </div>

      {view === "playing" ? (
        <div className={`pb-stage relative ${flash ? `is-${flash}` : ""}`}>
          {levelUp && (
            <p className="pb-levelup" aria-hidden>
              Level {tier + 1}! +{LEVEL_UP_BONUS}s
            </p>
          )}
          <p className="text-fog text-sm text-center">What comes next?</p>
          <ol className="pb-seq" aria-label={`Pattern: ${pattern.shown.join(" ")}, then what?`}>
            {pattern.shown.map((f, i) => (
              <li key={i} className="pb-fruit" aria-hidden>{f}</li>
            ))}
            <li className="pb-fruit pb-mystery" aria-hidden>?</li>
          </ol>
          <div className="pb-options">
            {pattern.options.map((f) => (
              <button key={f} type="button" className="pb-option" onClick={() => pick(f)} aria-label={`Pick ${f}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="pb-stage text-center">
          {view === "over" ? (
            <>
              <p className="t-display text-4xl text-white">{score} blended!</p>
              <p className="text-fog mt-2">
                Reached level {tier + 1}. {score > bestAtStart ? "New personal best! 🏆" : `Your best: ${best}`}
              </p>
            </>
          ) : (
            <>
              <p className="text-5xl">🍍🍓🍍🍓❓</p>
              <p className="text-fog mt-4 max-w-sm mx-auto">
                Spot the pattern and pick the next fruit. Every {LEVEL_UP_EVERY} right answers you level up: trickier
                patterns, more choices and +{LEVEL_UP_BONUS}s. Streaks of three earn bonus points.
              </p>
            </>
          )}
          <button type="button" className="btn btn-gold mt-6" onClick={start}>
            {view === "over" ? "Blend again" : "Start blending"}
          </button>
        </div>
      )}
      <p className="sr-only" role="status" aria-live="polite">
        {levelUp ? `Level up! Level ${tier + 1}` : flash === "good" ? "Correct" : flash === "bad" ? "Not quite" : ""}
      </p>
    </div>
  );
};

export default PatternBlender;
