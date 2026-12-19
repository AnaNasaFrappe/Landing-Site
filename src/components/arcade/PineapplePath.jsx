import { useEffect, useMemo, useRef, useState } from "react";
import { LEVELS, MAX_CHIPS, MAX_REPEAT, parseLevel, runProgram, fewestChips, starsFor } from "./logic";
import LevelPicker from "./LevelPicker";
import { useProgress } from "./progress";

const ARROWS = { up: "↑", down: "↓", left: "←", right: "→" };
const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
const REPEATS = [2, 3, 4, 5].filter((n) => n <= MAX_REPEAT);

const PineapplePath = () => {
  const [stars, record] = useProgress("ananasa-path-stars");
  const [levelIdx, setLevelIdx] = useState(0);
  const lv = useMemo(() => parseLevel(LEVELS[levelIdx].rows), [levelIdx]);
  const best = useMemo(() => fewestChips(lv), [lv]);
  const [chips, setChips] = useState([]); // [{ dir, n }]
  const [pos, setPos] = useState(lv.start);
  const [trail, setTrail] = useState([]);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState(null); // { kind: 'win'|'crash'|'short', stars? }
  const timer = useRef();

  useEffect(() => () => clearInterval(timer.current), []);

  const resetBoard = (nextLv = lv) => {
    clearInterval(timer.current);
    setRunning(false);
    setPos(nextLv.start);
    setTrail([]);
    setStatus(null);
  };

  const edit = (fn) => {
    if (running) return;
    resetBoard();
    setChips(fn);
  };
  const push = (dir) => edit((c) => (c.length < MAX_CHIPS ? [...c, { dir, n: 1 }] : c));
  // Repeat applies to the last block; tapping the same number again turns it back into a single step.
  const repeat = (n) => edit((c) => (c.length ? [...c.slice(0, -1), { ...c.at(-1), n: c.at(-1).n === n ? 1 : n }] : c));

  const goToLevel = (i) => {
    setLevelIdx(i);
    setChips([]);
    resetBoard(parseLevel(LEVELS[i].rows));
  };

  const run = () => {
    if (running || !chips.length) return;
    const res = runProgram(lv, chips);
    setRunning(true);
    setStatus(null);
    setPos(lv.start);
    setTrail([lv.start.join()]);
    let i = 0;
    timer.current = setInterval(() => {
      i += 1;
      if (i < res.path.length) {
        setPos(res.path[i]);
        setTrail((t) => [...t, res.path[i].join()]);
        return;
      }
      clearInterval(timer.current);
      setRunning(false);
      if (res.outcome === "win") {
        const s = starsFor(chips.length, best);
        record(levelIdx, s);
        setStatus({ kind: "win", stars: s });
      } else setStatus({ kind: res.outcome });
    }, 200);
  };

  const onKeyDown = (e) => {
    const n = Number(e.key);
    if (KEYS[e.key]) push(KEYS[e.key]);
    else if (REPEATS.includes(n)) repeat(n);
    else if (e.key === "Enter") run();
    else if (e.key === "Backspace") edit((c) => c.slice(0, -1));
    else return;
    e.preventDefault();
  };

  const lastLevel = levelIdx === LEVELS.length - 1;
  const needsLoops = best > 6;

  return (
    <div className="pp" onKeyDown={onKeyDown}>
      <div className="pp-board-wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <p className="t-display text-xl text-white">{LEVELS[levelIdx].name}</p>
          <p className="t-label text-fog">★★★ in {best} blocks</p>
        </div>
        <div
          className={`pp-grid ${status?.kind === "crash" ? "is-bonk" : ""}`}
          style={{ gridTemplateColumns: `repeat(${lv.w}, minmax(0, 1fr))`, "--cell-font": `${Math.max(1, 2.6 - (lv.w - 4) * 0.25)}rem` }}
          role="img"
          aria-label={`${LEVELS[levelIdx].name} map, ${lv.w} by ${lv.h}. Reach the frappe in ${best} blocks or fewer for three stars.`}
        >
          {lv.rows.flatMap((row, y) =>
            [...row].map((c, x) => {
              const here = pos[0] === x && pos[1] === y;
              return (
                <div
                  key={`${x}-${y}`}
                  className={`pp-cell ${c === "#" ? "is-rock" : ""} ${trail.includes(`${x},${y}`) ? "is-trail" : ""}`}
                >
                  {c === "#" && "🪨"}
                  {c === "G" && !here && "🥤"}
                  {here && <span className={`pp-hero ${status?.kind === "win" ? "is-win" : ""}`}>🍍</span>}
                </div>
              );
            })
          )}
        </div>
        <div className="mt-4">
          <LevelPicker levels={LEVELS} current={levelIdx} stars={stars} onPick={goToLevel} />
        </div>
      </div>

      <div className="pp-console">
        <p className="t-label text-fog">
          Your program <span className="text-fog/60">({chips.length} of {MAX_CHIPS} blocks)</span>
        </p>
        <ol className="pp-program" aria-label="Program">
          {chips.length === 0 && (
            <li className="pp-empty">
              {needsLoops
                ? "Long trip! Add an arrow, then a repeat (×2–×5) to loop it."
                : "Tap the arrows (or use your arrow keys) to add steps."}
            </li>
          )}
          {chips.map((c, i) => (
            <li key={i} className={`pp-chip ${c.n > 1 ? "is-loop" : ""}`}>
              <span className="sr-only">{`${c.dir}${c.n > 1 ? ` repeat ${c.n}` : ""}`}</span>
              <span aria-hidden>{ARROWS[c.dir]}</span>
              {c.n > 1 && <span className="pp-chip-n" aria-hidden>×{c.n}</span>}
            </li>
          ))}
        </ol>

        <div className="pp-controls">
          <div className="pp-pad">
            <span />
            <button type="button" className="pp-arrow" onClick={() => push("up")} aria-label="Add up">↑</button>
            <span />
            <button type="button" className="pp-arrow" onClick={() => push("left")} aria-label="Add left">←</button>
            <button type="button" className="pp-arrow" onClick={() => push("down")} aria-label="Add down">↓</button>
            <button type="button" className="pp-arrow" onClick={() => push("right")} aria-label="Add right">→</button>
          </div>
          <div className="pp-repeats" role="group" aria-label="Repeat last block">
            <span className="t-label text-fog">Repeat</span>
            {REPEATS.map((n) => (
              <button
                key={n}
                type="button"
                className={`pp-repeat ${chips.at(-1)?.n === n ? "is-active" : ""}`}
                onClick={() => repeat(n)}
                disabled={!chips.length}
                aria-label={`Repeat last block ${n} times`}
              >
                ×{n}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-gold flex-1" onClick={run} disabled={running || !chips.length}>
            {running ? "Running…" : "▶ Run"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => edit((c) => c.slice(0, -1))} disabled={running || !chips.length}>
            Undo
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => edit(() => [])} disabled={running || !chips.length}>
            Clear
          </button>
        </div>

        <div className="pp-status" role="status" aria-live="polite">
          {status?.kind === "win" && (
            <>
              <p className="text-gold font-bold text-lg">
                {"★".repeat(status.stars)}
                <span className="text-white/20">{"★".repeat(3 - status.stars)}</span> Frappe reached!
              </p>
              <p className="text-fog text-sm">
                {status.stars === 3
                  ? lastLevel
                    ? "You beat the Grand finale with a perfect program. Legendary. 🏆"
                    : "A perfect program. Chef's kiss."
                  : `Can you do it in ${best} blocks? Try using repeats.`}
              </p>
              {!lastLevel && (
                <button type="button" className="btn btn-ghost mt-3" onClick={() => goToLevel(levelIdx + 1)}>
                  Next level
                </button>
              )}
            </>
          )}
          {status?.kind === "crash" && <p className="text-[#f87171]">Bonk! The pineapple hit a rock. Debug and try again.</p>}
          {status?.kind === "short" && <p className="text-fog">So close! The pineapple ran out of steps.</p>}
        </div>
      </div>
    </div>
  );
};

export default PineapplePath;
