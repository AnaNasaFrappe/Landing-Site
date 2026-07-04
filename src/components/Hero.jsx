import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ComputersCanvas } from "./canvas";
import { heroChapters } from "../constants";

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section
      id="intro"
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-end overflow-hidden"
    >
      {/* Immersive 3D layer */}
      <motion.div
        style={{ scale: canvasScale, opacity: canvasOpacity }}
        className="absolute inset-0 z-0"
      >
        <ComputersCanvas />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-transparent to-surface/60" />
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 px-6 sm:px-12 lg:px-20 pb-32 pt-40 max-w-[90rem] mx-auto w-full"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="label-caps text-primary-light mb-8"
        >
          Ananasa Frappe · Indie Game Studio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="display-xl text-sky max-w-5xl"
        >
          Playful worlds.
          <br />
          <em className="text-accent not-italic">Real skills.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="body-lg max-w-xl mt-8"
        >
          We craft mobile games where fun comes first — and learning happens
          without anyone noticing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-12 flex flex-wrap gap-6"
        >
          <a href="#games" className="btn-fill">
            Discover Games
          </a>
          <a href="#studio" className="btn-outline">
            Our Studio
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom chapter picker — From Fauna style */}
      <div className="relative z-10 border-t border-white/5 mx-6 sm:mx-12 lg:mx-20">
        <div className="max-w-[90rem] mx-auto py-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex items-end gap-4">
            <div className="scroll-line hidden sm:block" />
            <p className="scroll-hint sm:block hidden">
              Scroll to discover
            </p>
            <p className="label-caps text-muted sm:hidden">Scroll to discover</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {heroChapters.map((ch) => (
              <a
                key={ch.num}
                href={ch.href}
                className="group flex flex-col gap-1"
              >
                <span className="label-caps text-primary/60 group-hover:text-accent transition-colors">
                  {ch.num}
                </span>
                <span className="text-sky text-sm font-medium group-hover:text-accent transition-colors">
                  {ch.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
