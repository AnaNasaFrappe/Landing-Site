import { studioPillars } from "../../constants";
import SectionHeading from "../ui/SectionHeading";
import Doodle from "../ui/Doodle";

const Studio = () => (
  <section id="studio" className="section-space page-shell">
    <SectionHeading
      title="Fun first. Always."
      aside="We're Ananasa Frappe: a passionate indie studio crafting games that are fun first and educational by design."
    />

    {/* Type-led rows instead of an icon-card trio. */}
    <dl className="pillar-list">
      {studioPillars.map((p) => (
        <div key={p.title} className="pillar-row" style={{ "--accent": p.color }}>
          <dt className="t-display pillar-title">
            <Doodle name={p.doodle} className="pillar-doodle" fill={p.color} strokeWidth={2.5} />
            {p.title}
          </dt>
          <dd className="text-fog text-lg leading-relaxed">{p.body}</dd>
        </div>
      ))}
    </dl>

    <blockquote className="studio-quote panel panel-loose">
      <span className="studio-quote-mark" aria-hidden>
        “
      </span>
      <p className="t-display text-2xl sm:text-3xl lg:text-[2.6rem] leading-[1.2] text-ink text-balance relative">
        Every game we build is a playful adventure that gently teaches real-world skills, without
        ever feeling like a lesson.
      </p>
      <footer className="hand studio-sign relative">with love, the Ananasa Frappe team</footer>
    </blockquote>
  </section>
);

export default Studio;
