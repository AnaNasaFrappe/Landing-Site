import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ComputersCanvas } from "../canvas";
import { stats } from "../../constants";
import Marquee from "../ui/Marquee";
import useMediaQuery from "../../hooks/useMediaQuery";

const Hero = () => {
  const ref = useRef(null);
  const [dragging, setDragging] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const copyOp = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[115dvh] overflow-hidden">
      <div className="absolute inset-0 scifi-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-0 holo-radial pointer-events-none" />
      <div className="blob w-[700px] h-[700px] bg-teal/12 -top-60 -left-60 pointer-events-none" />
      <div className="blob w-[500px] h-[500px] bg-gold/8 bottom-20 -right-40 pointer-events-none" style={{ animationDelay: "-5s" }} />

      <div className="relative z-10 page-shell hero-shell-mobile pt-28 sm:pt-32 lg:pt-32 pb-36 sm:pb-44 min-h-[100dvh] sm:min-h-[115dvh] flex flex-col">
        <div className="flex-1 grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-12 sm:gap-16 lg:gap-28 xl:gap-32 items-center">
          <motion.div
            style={{ y: copyY, opacity: copyOp }}
            className="pointer-events-none order-2 lg:order-1 hero-copy hero-copy-split text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.7 }}
              className="t-display hero-title text-[clamp(2.75rem,12vw,8rem)] text-white"
            >
              ANA<span className="text-gold">NASA</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.15 }}
              className="text-fog text-base sm:text-lg lg:text-xl mt-2 sm:mt-4 max-w-md mx-auto lg:mx-0 py-2"
            >
              Playful worlds. Real skills.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="btn-group pointer-events-auto justify-center lg:justify-start"
            >
              <a href="#games" data-cursor="hover" className="btn btn-gold">Play</a>
              <a href="#connect" data-cursor="hover" className="btn btn-ghost">Join</a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.45 }}
              className="stat-row justify-center lg:justify-start"
            >
              {stats.map((s) => (
                <div key={s.label} className="stat-item">
                  <p className="t-display text-3xl text-gold">{s.value}</p>
                  <p className="t-label text-fog mt-2">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="order-1 lg:order-2 hero-stage-wrap hero-stage-mobile w-full max-w-full mx-auto"
          >
            <div
              className={`holo-stage holo-stage--mobile canvas-zone w-full ${dragging ? "is-dragging" : ""}`}
              onPointerDown={() => setDragging(true)}
              onPointerUp={() => setDragging(false)}
              onPointerLeave={() => setDragging(false)}
            >
              <div className="holo-ring holo-ring-outer" />
              <div className="holo-ring holo-ring-inner" />
              <span className="holo-corner holo-corner-tl" />
              <span className="holo-corner holo-corner-tr" />
              <span className="holo-corner holo-corner-bl" />
              <span className="holo-corner holo-corner-br" />
              <div className="holo-canvas-wrap">
                <ComputersCanvas />
              </div>
              <div className="holo-scanline" />
              <div className={`holo-hint ${dragging ? "opacity-0" : ""}`}>
                <span className="holo-hint-dot" />
                <span className="t-label text-gold holo-hint-text">
                  {isMobile ? "Touch · Pinch · Explore" : "Drag · Zoom · Explore"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.2 }}
        className="scroll-hint absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="t-label text-teal-bright/50">Ignite scroll</span>
        <div className="scroll-beam" />
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 z-20">
        <Marquee />
      </div>
    </section>
  );
};

export default Hero;
