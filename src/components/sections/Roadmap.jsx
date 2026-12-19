import { roadmap } from "../../constants";
import SectionHeading from "../ui/SectionHeading";
import Doodle from "../ui/Doodle";

const accents = ["#FFD93D", "#3DE3E3", "#4CBF4C", "#F28C0F"];
const tilts = [-1.2, 0.8, -0.6, 1.1];

const Roadmap = () => (
  <section id="roadmap" className="section-space page-shell">
    <SectionHeading
      center
      title="From first sketch to launch day."
      aside="Re-World's playable demo lands in May 2027. Here's the road, and where we're standing on it."
    />

    <div className="relative">
      <Doodle name="route" className="roadmap-route" preserve="none" strokeWidth={4} />
      <ol className="roadmap-grid grid-gap relative">
        {roadmap.map((item, i) => (
          <li
            key={item.phase}
            className={`roadmap-item is-${item.status}`}
            style={{ "--accent": accents[i], "--tilt": `${tilts[i]}deg` }}
          >
            <div className="roadmap-node-row">
              <span className="roadmap-node t-display">
                {item.status === "done" ? <Doodle name="check" className="w-7 h-7" strokeWidth={4} label="Done" /> : item.phase}
              </span>
              {item.status === "now" && (
                <p className="hand roadmap-here">
                  <Doodle name="arrowLeft" className="roadmap-here-arrow" />
                  we're here!
                </p>
              )}
            </div>
            <article className="roadmap-card taped">
              <p className={`roadmap-when ${item.status === "next" ? "t-display" : ""}`}>{item.when}</p>
              <h3 className="t-display text-2xl text-ink mt-1">{item.title}</h3>
              <p className="text-sm font-semibold mt-1 text-fog">{item.subtitle}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {item.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-sm text-mist leading-snug">
                    <Doodle
                      name={item.status === "done" ? "check" : "sparkle"}
                      className="h-4 w-4 shrink-0 mt-0.5 text-ink"
                      strokeWidth={2}
                    />
                    {pt}
                  </li>
                ))}
              </ul>
              {item.status === "next" && <p className="hand roadmap-circle-note">mark your calendar!</p>}
            </article>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Roadmap;
