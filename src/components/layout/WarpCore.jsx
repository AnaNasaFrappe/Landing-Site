import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import WarpEngine from "./WarpEngine";

const BoostMeter = ({ progress }) => {
  const [val, setVal] = useState(0);
  useEffect(() => progress.on("change", (v) => setVal(Math.round(v * 100))), [progress]);
  return <>{val}%</>;
};

const WarpCore = () => {
  const { scrollYProgress } = useScroll();
  const velocity = useVelocity(scrollYProgress);
  const smoothV = useSpring(velocity, { stiffness: 180, damping: 26 });

  const coreY = useTransform(scrollYProgress, [0, 1], ["58vh", "10vh"]);
  const coreScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.05]);
  const ringSpeed = useTransform(smoothV, [0, 0.02], [0.5, 2.2]);
  const glowIntensity = useTransform(smoothV, [0, 0.004, 0.022], [0.2, 0.55, 1]);
  const hudOpacity = useTransform(scrollYProgress, [0, 0.04, 1], [0, 1, 1]);
  const trailOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.65, 0.5, 0.15, 0]);
  const fxGlow = useTransform(scrollYProgress, (v) => 1 - v);

  const [gemSpin, setGemSpin] = useState(0.7);
  const [gemGlow, setGemGlow] = useState(0.35);
  const [scrollVal, setScrollVal] = useState(0);

  useEffect(() => {
    const unsubSpeed = ringSpeed.on("change", (s) => setGemSpin(0.45 + Math.max(s, 0.2) * 0.55));
    const unsubGlow = glowIntensity.on("change", (g) => setGemGlow(g));
    const unsubScroll = scrollYProgress.on("change", (v) => setScrollVal(v));
    return () => {
      unsubSpeed();
      unsubGlow();
      unsubScroll();
    };
  }, [ringSpeed, glowIntensity, scrollYProgress]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[6] hidden xl:block" aria-hidden>
      <motion.div
        className="warp-companion"
        style={{ y: coreY, scale: coreScale }}
      >
        <div className="warp-engine-stage">
          <motion.div
            className="warp-trail"
            style={{ opacity: trailOpacity }}
            aria-hidden
          />

          <motion.div className="warp-engine-fx-glow" style={{ opacity: fxGlow }} aria-hidden />

          <WarpEngine spinSpeed={gemSpin} glow={gemGlow} scroll={scrollVal} />
        </div>

        <motion.div className="warp-hud" style={{ opacity: hudOpacity }}>
          <div className="warp-hud-ring" aria-hidden>
            <svg viewBox="0 0 36 36" className="warp-hud-ring-svg">
              <defs>
                <linearGradient id="warpHudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00c4be" />
                  <stop offset="50%" stopColor="#ffc93c" />
                  <stop offset="100%" stopColor="#5dbb63" />
                </linearGradient>
              </defs>
              <circle cx="18" cy="18" r="15.5" className="warp-hud-ring-track" />
              <motion.circle
                cx="18"
                cy="18"
                r="15.5"
                className="warp-hud-ring-fill"
                fill="none"
                stroke="url(#warpHudGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                transform="rotate(-90 18 18)"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
          </div>
          <div className="warp-hud-body">
            <span className="warp-hud-label">Warp Drive</span>
            <span className="warp-hud-value">
              <BoostMeter progress={scrollYProgress} />
            </span>
            <span className="warp-hud-sub">Constructing Ananasa core</span>
          </div>
          <div className="warp-hud-scan" aria-hidden />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default WarpCore;
