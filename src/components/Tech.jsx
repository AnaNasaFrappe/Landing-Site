import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";

const TechCard = ({ tech, index }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.1, 0.6)}
    whileHover={{ y: -6, scale: 1.05 }}
    className="game-card rounded-2xl p-8 flex flex-col items-center text-center w-[160px] group"
  >
    <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-3xl mb-4 group-hover:border-accent/50 transition-colors">
      {tech.emoji}
    </div>
    <h4 className="font-display font-bold text-white text-lg">{tech.name}</h4>
    <p className="text-muted text-xs mt-2">{tech.description}</p>
  </motion.div>
);

const Tech = () => (
  <>
    <SectionHeading sub="Our Toolkit" title="Built With" align="center" />
    <p className="text-center text-muted mt-6 max-w-lg mx-auto">
      The engines and tools powering every Ananasa adventure.
    </p>
    <div className="mt-14 flex flex-row flex-wrap justify-center gap-6">
      {technologies.map((tech, i) => (
        <TechCard key={tech.name} tech={tech} index={i} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, "tech");
