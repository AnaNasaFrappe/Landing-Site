import { useEffect, useRef, useState } from "react";
import { FEELINGS, MEMORY_LEVELS, buildDeck, memoryStars } from "./logic";
import LevelPicker from "./LevelPicker";
import { useProgress } from "./progress";

const byId = Object.fromEntries(FEELINGS.map((f) => [f.id, f]));

const MoodMemory = () => {
  const [stars, record] = useProgress("ananasa-memory-stars");
  const [level, setLevel] = useState(0);
  const [deck, setDeck] = useState(() => buildDeck(MEMORY_LEVELS[0].pairs));
  const [open, setOpen] = useState([]); // indexes of face-up unmatched cards (max 2)
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [lastMatch, setLastMatch] = useState(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const pairs = MEMORY_LEVELS[level].pairs;
  const won = matched.size === pairs;
  const earned = won ? memoryStars(moves, pairs) : 0;

  const start = (i) => {
    clearTimeout(timer.current);
    setLevel(i);
    setDeck(buildDeck(MEMORY_LEVELS[i].pairs));
    setOpen([]);
    setMatched(new Set());
    setMoves(0);
    setLastMatch(null);
  };

  const flip = (i) => {
    if (open.length === 2 || open.includes(i) || matched.has(deck[i].id)) return;
    const nowOpen = [...open, i];
    setOpen(nowOpen);
    if (nowOpen.length < 2) return;

    setMoves((m) => m + 1);
    const [a, b] = nowOpen.map((k) => deck[k]);
    if (a.id === b.id) {
      const next = new Set(matched).add(a.id);
      setMatched(next);
      setLastMatch(a.id);
      setOpen([]);
      if (next.size === pairs) record(level, memoryStars(moves + 1, pairs));
    } else {
      timer.current = setTimeout(() => setOpen([]), 850);
    }
  };

  const tip = lastMatch && byId[lastMatch];

  return (
    <div className="mm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <LevelPicker levels={MEMORY_LEVELS} current={level} stars={stars} onPick={start} />
        <p className="t-label text-fog">
          {matched.size} of {pairs} pairs found in {moves} turns
        </p>
      </div>

      <div className="mm-grid" style={{ "--cols": pairs }}>
        {deck.map((card, i) => {
          const f = byId[card.id];
          const isMatched = matched.has(card.id);
          const faceUp = isMatched || open.includes(i);
          return (
            <button
              key={card.key}
              type="button"
              className={`mm-card ${faceUp ? "is-up" : ""} ${isMatched ? "is-matched" : ""}`}
              onClick={() => flip(i)}
              aria-label={faceUp ? (card.kind === "face" ? `${f.word} face` : f.word) : "Hidden card"}
              disabled={isMatched}
            >
              <span className="mm-inner">
                <span className="mm-back" aria-hidden>🍍</span>
                <span className={`mm-front ${card.kind === "word" ? "is-word" : ""}`} aria-hidden>
                  {card.kind === "face" ? f.face : f.word}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mm-status" role="status" aria-live="polite">
        {won ? (
          <div className="text-center">
            <p className="text-gold text-2xl font-bold">
              {"★".repeat(earned)}
              <span className="text-white/20">{"★".repeat(3 - earned)}</span>
            </p>
            <p className="t-display text-2xl text-white mt-1">All feelings found in {moves} turns!</p>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              <button type="button" className="btn btn-ghost" onClick={() => start(level)}>
                Shuffle again
              </button>
              {level < MEMORY_LEVELS.length - 1 && (
                <button type="button" className="btn btn-gold" onClick={() => start(level + 1)}>
                  Next level
                </button>
              )}
            </div>
          </div>
        ) : tip ? (
          <p className="mm-tip">
            <span className="text-2xl" aria-hidden>{tip.face}</span>
            <span>
              <strong className="text-white">{tip.word}.</strong> {tip.tip}
            </span>
          </p>
        ) : (
          <p className="text-fog text-sm text-center">Match each face to the feeling it shows.</p>
        )}
      </div>
    </div>
  );
};

export default MoodMemory;
