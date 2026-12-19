import { isUnlocked } from "./progress";

const LevelPicker = ({ levels, current, stars, onPick }) => (
  <div className="lvl-picker" role="group" aria-label="Levels">
    {levels.map((lvl, i) => {
      const open = isUnlocked(stars, i);
      const got = stars[i] ?? 0;
      return (
        <button
          key={i}
          type="button"
          className={`lvl ${i === current ? "is-active" : ""}`}
          onClick={() => open && onPick(i)}
          disabled={!open}
          aria-pressed={i === current}
          aria-label={`Level ${i + 1}: ${lvl.name}${open ? `, ${got} of 3 stars` : ", locked"}`}
          title={lvl.name}
        >
          <span className="lvl-num">{open ? i + 1 : "🔒"}</span>
          <span className="lvl-stars" aria-hidden>
            {"★".repeat(got)}
            <span className="opacity-25">{"★".repeat(3 - got)}</span>
          </span>
        </button>
      );
    })}
  </div>
);

export default LevelPicker;
