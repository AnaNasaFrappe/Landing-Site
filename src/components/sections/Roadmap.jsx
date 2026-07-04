import { motion } from "framer-motion";
import { roadmap } from "../../constants";

const Roadmap = () => (
  <section id="roadmap" className="section-space roadmap-section">
    <div className="page-shell">
      <motion.div
        className="section-head"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="t-label text-teal-bright mb-3">Roadmap</p>
        <h2 className="t-display text-3xl sm:text-5xl lg:text-6xl text-white">Launch Path</h2>
      </motion.div>

      <div className="roadmap-grid grid-gap">
        {roadmap.map((item, i) => (
          <motion.article
            key={item.phase}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -8 }}
            data-cursor="hover"
            className="roadmap-card panel panel-interactive relative h-full"
          >
            <span className="roadmap-phase-num t-display pointer-events-none" aria-hidden>
              {item.phase}
            </span>
            <div className="card-inner">
              <div className="roadmap-card-content">
                <p className="t-label text-gold mb-4 py-1">Phase {item.phase}</p>
                <h3 className="t-display text-3xl text-white py-2">{item.title}</h3>
                <p className="t-label text-fog mt-4 py-1">{item.when}</p>
                <div className="mt-8 py-2 h-1 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-teal to-gold"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(i + 1) * 25}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Roadmap;
