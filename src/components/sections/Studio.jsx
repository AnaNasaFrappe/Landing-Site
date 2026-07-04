import { motion } from "framer-motion";
import { studioPillars } from "../../constants";

const Studio = () => (
  <section id="studio" className="section-space page-shell">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="section-head"
    >
      <p className="t-label text-teal-bright mb-4">Studio</p>
      <h2 className="t-display text-3xl sm:text-5xl lg:text-6xl text-white max-w-xl">
        Fun first.<br />
        <span className="text-green">Always.</span>
      </h2>
    </motion.div>

    <div className="grid sm:grid-cols-3 grid-gap">
      {studioPillars.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -6 }}
          className="panel panel-interactive panel-loose relative overflow-hidden group"
        >
          <div
            className="absolute top-0 left-0 w-full h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
            style={{ background: p.color }}
          />
          <div className="card-inner">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center p-4"
              style={{ background: `${p.color}18`, border: `1px solid ${p.color}35` }}
            >
              <div
                className="w-7 h-7 rounded-full"
                style={{ background: p.color, boxShadow: `0 0 24px ${p.color}60` }}
              />
            </div>
            <h3 className="t-display text-2xl text-white py-2">{p.title}</h3>
          </div>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="studio-banner panel panel-loose overflow-hidden relative min-h-[240px] flex items-center justify-center mesh-teal"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[300px] h-[300px] border border-teal/20 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-[200px] h-[200px] border border-gold/15 rounded-full"
      />
      <p className="relative t-display text-xl sm:text-2xl md:text-4xl text-white/90 text-center px-6 sm:px-8 py-6">
        PC · Educational · Indie
      </p>
    </motion.div>
  </section>
);

export default Studio;
