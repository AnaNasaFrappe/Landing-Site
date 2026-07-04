import { motion } from "framer-motion";
import { services, pillars } from "../constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const About = () => (
  <section id="studio" className="relative z-10 py-32 lg:py-48 px-6 sm:px-12 lg:px-20">
    <div className="max-w-[90rem] mx-auto">
      {/* Opening statement */}
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <motion.div {...fadeUp()}>
          <p className="label-caps text-primary-light mb-6">The Studio</p>
          <h2 className="display-lg text-sky">
            The biggest adventures might start at the{" "}
            <em className="text-accent not-italic">smallest scale.</em>
          </h2>
        </motion.div>

        <motion.div {...fadeUp(0.15)} className="lg:pt-12">
          <p className="body-lg">
            Ananasa is an indie game studio building PC games
            that are fun first — and educational by design.
          </p>
          <p className="body-lg mt-6">
            Every title we ship is a playful adventure that gently teaches
            real-world skills without ever feeling like a lesson.
          </p>
          <a href="#games" className="link-cta mt-10 inline-flex">
            Explore our games
          </a>
        </motion.div>
      </div>

      {/* Services — horizontal strip */}
      <motion.div
        {...fadeUp(0.2)}
        className="mt-32 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5"
      >
        {services.map((s, i) => (
          <div
            key={s.title}
            className="bg-surface p-8 lg:p-10 group hover:bg-surface-elevated transition-colors duration-500"
          >
            <span className="label-caps text-primary/50">
              0{i + 1}
            </span>
            <h3 className="font-serif text-2xl text-sky mt-4 group-hover:text-accent transition-colors duration-300">
              {s.title}
            </h3>
            <p className="text-muted text-sm mt-3 leading-relaxed">
              {s.description}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Pillars */}
      <div className="mt-32 lg:mt-48">
        <motion.p {...fadeUp()} className="label-caps text-primary-light mb-16 text-center">
          What we believe
        </motion.p>
        <div className="grid md:grid-cols-3 gap-16 lg:gap-24">
          {pillars.map((p, i) => (
            <motion.div key={p.title} {...fadeUp(i * 0.1)} className="text-center md:text-left">
              <h3 className="font-serif text-3xl text-sky">{p.title}</h3>
              <div className="w-12 h-px bg-primary/40 mt-6 mx-auto md:mx-0" />
              <p className="text-muted text-sm mt-6 leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
