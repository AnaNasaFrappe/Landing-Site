import { motion } from "framer-motion";
import { pillars } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";

const Feedbacks = () => (
  <section className="py-20 px-6 sm:px-16 max-w-7xl mx-auto">
    <SectionHeading
      sub="Our Philosophy"
      title="Why Ananasa?"
      align="center"
    />
    <p className="text-center text-muted mt-6 max-w-xl mx-auto">
      Three pillars guide every game we ship.
    </p>

    <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
      {pillars.map((pillar, i) => (
        <motion.div
          key={pillar.title}
          variants={fadeIn("up", "spring", i * 0.12, 0.6)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
          className="glass-panel rounded-2xl p-8 text-center relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-success opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="text-5xl block mb-5 animate-float" style={{ animationDelay: `${i * 0.5}s` }}>
            {pillar.emoji}
          </span>
          <h3 className="font-display font-black text-xl text-accent mb-3">
            {pillar.title}
          </h3>
          <p className="text-muted text-sm leading-relaxed">{pillar.description}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Feedbacks;
