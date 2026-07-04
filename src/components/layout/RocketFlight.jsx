import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

const ScrollAltitude = ({ progress }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    return progress.on("change", (v) => setVal(Math.round(v * 1000)));
  }, [progress]);
  return <>{val.toString().padStart(4, "0")}</>;
};

const WarpLine = ({ left, progress, velocity }) => {
  const y = useTransform(progress, [0, 1], ["100vh", "-20vh"]);
  const opacity = useTransform(velocity, [0, 0.005, 0.02], [0, 0.35, 0.7]);
  const height = useTransform(velocity, [0, 0.02], [40, 180]);

  return (
    <motion.div className="warp-line" style={{ left, y, opacity, height }} />
  );
};

const RocketFlight = () => {
  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 400, damping: 40 });

  const rocketY = useTransform(scrollYProgress, [0, 1], ["78vh", "8vh"]);
  const rocketRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-12, 0, 8]);
  const rocketScale = useTransform(scrollYProgress, [0, 0.3, 1], [0.7, 1, 1.15]);
  const flameScale = useTransform(smoothVelocity, [0, 0.003, 0.02], [0.6, 1.4, 2.8]);
  const flameOpacity = useTransform(smoothVelocity, [0, 0.001, 0.02], [0.3, 0.9, 1]);
  const flameHeight = useTransform(flameScale, (s) => `${20 + s * 40}px`);
  const hudOpacity = useTransform(scrollYProgress, [0, 0.05, 1], [0, 1, 1]);

  const [lines] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${8 + i * 7.5}%`,
    }))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[6] hidden lg:block" aria-hidden>
      {lines.map((line) => (
        <WarpLine
          key={line.id}
          left={line.left}
          progress={scrollYProgress}
          velocity={smoothVelocity}
        />
      ))}

      <motion.div
        className="absolute right-[clamp(2rem,6vw,5rem)] flex flex-col items-center"
        style={{ y: rocketY, rotate: rocketRotate, scale: rocketScale }}
      >
        <svg
          className="rocket-ship w-12 h-16"
          viewBox="0 0 48 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M24 4 L38 52 L24 46 L10 52 Z" fill="#007E7A" stroke="#00C4BE" strokeWidth="1.5" />
          <path d="M24 46 L24 58" stroke="#FFC93C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="28" r="6" fill="#FFC93C" opacity="0.9" />
          <path d="M10 52 L4 58 M38 52 L44 58" stroke="#5DBB63" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <motion.div
          className="rocket-flame w-3 rounded-full origin-top mt-1"
          style={{ height: flameHeight, opacity: flameOpacity, scaleY: flameScale }}
        />

        <motion.span className="t-label text-teal-bright/70 mt-3 block" style={{ opacity: hudOpacity }}>
          ALT
        </motion.span>
        <motion.span className="font-mono text-[0.6rem] text-gold tabular-nums" style={{ opacity: hudOpacity }}>
          <ScrollAltitude progress={scrollYProgress} />
        </motion.span>
      </motion.div>
    </div>
  );
};

export default RocketFlight;
