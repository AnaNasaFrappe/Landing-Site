import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "../constants";

const Experience = () => {
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section id="roadmap" className="relative z-10 py-32 lg:py-48 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[90rem] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24"
        >
          <div>
            <p className="label-caps text-primary-light mb-6">Launch Quest</p>
            <h2 className="display-lg text-sky">
              Our path to{" "}
              <em className="text-accent not-italic">launch.</em>
            </h2>
            <p className="body-lg mt-8 max-w-md">
              Four phases. One mission. Bringing Re-World to players worldwide.
            </p>
          </div>

          {/* Step selector */}
          <div className="flex flex-col gap-2">
            {experiences.map((e, i) => (
              <button
                key={e.step}
                onClick={() => setActive(i)}
                className={`flex items-center gap-6 p-4 text-left transition-all duration-300 border-l-2 ${
                  active === i
                    ? "border-accent bg-white/[0.02]"
                    : "border-transparent hover:border-primary/30"
                }`}
              >
                <span
                  className={`font-serif text-2xl transition-colors ${
                    active === i ? "text-accent" : "text-primary/30"
                  }`}
                >
                  {e.step}
                </span>
                <div>
                  <p className={`font-medium ${active === i ? "text-sky" : "text-muted"}`}>
                    {e.title}
                  </p>
                  <p className="text-muted text-xs mt-0.5">{e.date}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Active step detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-20 lg:mt-32 border-t border-white/5 pt-16 grid lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-4">
              <span className="step-num">{exp.step}</span>
            </div>
            <div className="lg:col-span-8">
              <p className="label-caps text-accent mb-4">{exp.subtitle}</p>
              <h3 className="font-serif text-4xl text-sky">{exp.title}</h3>
              <p className="label-caps text-muted mt-4">{exp.date}</p>
              <ul className="mt-10 space-y-4">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex gap-4 text-muted text-sm leading-relaxed">
                    <span className="text-primary shrink-0">—</span>
                    {point}
                  </li>
                ))}
              </ul>
              {active < experiences.length - 1 && (
                <button
                  onClick={() => setActive(active + 1)}
                  className="link-cta mt-12"
                >
                  Continue reading
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Experience;
