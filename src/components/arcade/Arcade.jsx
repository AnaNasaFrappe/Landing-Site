import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Doodle from "../ui/Doodle";
import PineapplePath from "./PineapplePath";
import PatternBlender from "./PatternBlender";
import MoodMemory from "./MoodMemory";
import FrappeCafe from "./FrappeCafe";

// One game per skill we promise to teach.
const GAMES = [
  { id: "path", doodle: "pineapple", name: "Pineapple Path", skill: "Basic coding", color: "#ffd93d", how: "Program the pineapple's route to its frappe. Long trips need loops: add an arrow, then a repeat. 8 levels, fewer blocks = more stars.", Game: PineapplePath },
  { id: "blender", doodle: "strawberry", fill: "#ff5c6c", name: "Pattern Blender", skill: "Problem-solving", color: "#3de3e3", how: "Spot the rule hiding in the fruit and pick what comes next. Level up every 5 right answers for trickier patterns and bonus time.", Game: PatternBlender },
  { id: "memory", doodle: "face", name: "Mood Memory", skill: "Emotional awareness", color: "#4cbf4c", how: "Flip cards to match every face with the feeling it shows. Each match reveals a little feelings tip.", Game: MoodMemory },
  { id: "cafe", doodle: "cup", name: "Frappe Café", skill: "Creativity", color: "#f28c0f", how: "Customers are queuing! Read each order, invent a frappe that fits, shake it and earn tips. Or go wild in Free mix.", Game: FrappeCafe },
];

const Arcade = () => {
  const [active, setActive] = useState(GAMES[0].id);
  const game = GAMES.find((g) => g.id === active);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onTabKey = (e, i) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = GAMES[(i + dir + GAMES.length) % GAMES.length];
    setActive(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section id="play" className="arcade-zone">
      <div className="section-space page-shell">
      <SectionHeading
        title={
          <>
            Tiny games. Big brains.
          </>
        }
        aside="Four bite-sized games, one for every skill we promise. No downloads, no sign-ups. Just play."
      />

      <p className="hand arcade-note" aria-hidden>
        pick one, they only take a minute
        <Doodle name="arrowDown" className="arcade-note-arrow" />
      </p>
      <div className="arcade-tabs" role="tablist" aria-label="Mini-games">
        {GAMES.map((g, i) => (
          <button
            key={g.id}
            id={`tab-${g.id}`}
            type="button"
            role="tab"
            aria-selected={active === g.id}
            aria-controls={`panel-${g.id}`}
            tabIndex={active === g.id ? 0 : -1}
            onClick={() => setActive(g.id)}
            onKeyDown={(e) => onTabKey(e, i)}
            className={`arcade-tab ${active === g.id ? "is-active" : ""}`}
            style={{ "--accent": g.color }}
          >
            <span className="arcade-tab-emoji" aria-hidden>
              <Doodle name={g.doodle} fill={g.fill ?? g.color} strokeWidth={2.2} />
            </span>
            <span className="flex flex-col items-start text-left min-w-0">
              <span className="font-bold text-white leading-tight">{g.name}</span>
              <span className="arcade-tab-skill">{g.skill}</span>
            </span>
          </button>
        ))}
      </div>

      <div
        id={`panel-${game.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${game.id}`}
        className="arcade-stage"
        style={{ "--accent": game.color }}
      >
        <div className="arcade-stage-head">
          <span className="pill arcade-skill-pill">Builds: {game.skill}</span>
          <p className="text-fog text-sm sm:text-base">{game.how}</p>
        </div>
        {/* swap instantly on tab change; only fade the new game in */}
        <motion.div key={game.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <game.Game />
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default Arcade;
