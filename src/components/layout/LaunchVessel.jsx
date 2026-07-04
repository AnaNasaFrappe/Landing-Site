import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

const Altitude = ({ progress }) => {
  const [val, setVal] = useState(0);
  useEffect(() => progress.on("change", (v) => setVal(Math.round(v * 1000))), [progress]);
  return <>{val.toString().padStart(4, "0")}</>;
};

const LaunchVessel = () => {
  const { scrollYProgress } = useScroll();
  const velocity = useVelocity(scrollYProgress);
  const smoothV = useSpring(velocity, { stiffness: 300, damping: 35 });

  const shipY = useTransform(scrollYProgress, [0, 1], ["72vh", "12vh"]);
  const shipX = useTransform(scrollYProgress, [0, 0.5, 1], [0, -8, 0]);
  const tilt = useTransform(scrollYProgress, [0, 0.5, 1], [0, -2, 4]);
  const glow = useTransform(smoothV, [0, 0.008, 0.03], [0.4, 0.85, 1]);
  const flameH = useTransform(smoothV, [0, 0.008, 0.03], [28, 56, 100]);
  const flameMid = useTransform(flameH, (h) => h * 0.75);
  const flameCore = useTransform(flameH, (h) => h * 0.45);
  const flameOp = useTransform(smoothV, [0, 0.005, 0.03], [0.5, 0.9, 1]);
  const trailOp = useTransform(smoothV, [0, 0.01, 0.03], [0, 0.6, 1]);
  const hudOp = useTransform(scrollYProgress, [0, 0.04, 1], [0, 1, 1]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[6] hidden xl:block" aria-hidden>
      <motion.div
        className="absolute right-[clamp(3rem,7vw,6rem)] flex flex-col items-center"
        style={{ y: shipY, x: shipX, rotate: tilt }}
      >
        <motion.div className="vessel-trail" style={{ opacity: trailOp, height: flameH }} />

        <div className="vessel-body">
          <div className="vessel-nose" />
          <div className="vessel-hull">
            <div className="vessel-window" />
            <div className="vessel-stripe" />
          </div>
          <div className="vessel-fin vessel-fin-left" />
          <div className="vessel-fin vessel-fin-right" />
        </div>

        <motion.div className="vessel-flame-wrap" style={{ opacity: flameOp }}>
          <motion.div className="vessel-flame vessel-flame-outer" style={{ height: flameH }} />
          <motion.div className="vessel-flame vessel-flame-mid" style={{ height: flameMid }} />
          <motion.div className="vessel-flame vessel-flame-core" style={{ height: flameCore }} />
        </motion.div>

        <motion.div className="vessel-halo" style={{ opacity: glow }} />

        <motion.div className="vessel-hud" style={{ opacity: hudOp }}>
          <span className="t-label text-teal-bright/80">Velocity</span>
          <span className="vessel-hud-value"><Altitude progress={scrollYProgress} /></span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LaunchVessel;
