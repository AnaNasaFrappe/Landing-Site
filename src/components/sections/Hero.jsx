import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ComputersCanvas from "../canvas/Computers";
import { heroTags } from "../../constants";
import Marquee from "../ui/Marquee";
import Doodle from "../ui/Doodle";
import DemoSticker from "../ui/DemoSticker";
import useMediaQuery from "../../hooks/useMediaQuery";

const ease = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease },
});

const Hero = () => {
  const ref = useRef(null);
  const [dragging, setDragging] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const copyOp = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden">

      <div className="relative z-10 page-shell pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-24 min-h-[100dvh] flex items-center">
        <div className="w-full grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-12 lg:gap-16 xl:gap-20 items-center">
          <motion.div style={{ y: copyY, opacity: copyOp }} className="order-2 lg:order-1 text-center lg:text-left">

            <motion.h1
              {...rise(0.15)}
              className="t-display text-[clamp(2.9rem,7.2vw,6rem)] leading-[0.98] text-ink"
            >
              Playful worlds.
              <br />
              <span className="marker">
                Real skills.
                <Doodle name="marker" className="marker-swoosh" strokeWidth={22} delay={0.9} preserve="none" />
              </span>
            </motion.h1>

            <motion.p
              {...rise(0.25)}
              className="text-fog text-lg sm:text-xl leading-relaxed mt-7 max-w-xl mx-auto lg:mx-0"
            >
              Ananasa Frappe builds PC games that are fun first and quietly brilliant underneath, sharpening
              problem-solving, creativity and emotional awareness without ever feeling like a lesson.
            </motion.p>

            <motion.div {...rise(0.35)} className="flex flex-wrap gap-3 mt-10 justify-center lg:justify-start">
              <a href="#games" className="btn btn-gold">
                Meet Re-World
              </a>
              <a href="#connect" className="btn btn-ghost">
                Get early access
              </a>
            </motion.div>

            <motion.ul {...rise(0.45)} className="flex flex-wrap gap-2.5 mt-10 justify-center lg:justify-start">
              {heroTags.map((t) => (
                <li key={t} className="pill text-fog">
                  {t}
                </li>
              ))}
            </motion.ul>

            <motion.p {...rise(0.55)} className="hand hero-signoff">
              fun first, the learning sneaks in
              <Doodle name="sparkle" className="hero-signoff-heart" fill="#ffd93d" delay={1.4} strokeWidth={2.5} />
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1, ease }}
            className="order-1 lg:order-2 w-full max-w-[22rem] sm:max-w-xl lg:max-w-none mx-auto"
          >
            <p className="hand hero-note" aria-hidden>
              psst... give it a spin!
              <Doodle name="arrowDown" className="hero-note-arrow" delay={1.2} />
            </p>
            <div
              className="stage canvas-zone w-full"
              onPointerDown={() => setDragging(true)}
              onPointerUp={() => setDragging(false)}
              onPointerLeave={() => setDragging(false)}
            >
              <div className="stage-canvas">
                <ComputersCanvas />
              </div>
              <DemoSticker className="hero-sticker" />
              <p className={`stage-hint ${dragging ? "opacity-0" : ""}`}>
                {isMobile ? "Touch to spin, pinch to zoom" : "Drag to spin, scroll to zoom"}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <Marquee />
    </section>
  );
};

export default Hero;
