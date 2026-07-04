import { motion, useScroll, useTransform } from "framer-motion";

const WarpField = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.08, 1], [0.22, 0.55, 0.85]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const streaks = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${5 + i * 4.8}%`,
    delay: i * 0.12,
    h: 40 + (i % 5) * 30,
  }));

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-[2] overflow-hidden"
      style={{ opacity }}
      aria-hidden
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        {streaks.map((s) => (
          <div
            key={s.id}
            className="warp-streak"
            style={{
              left: s.left,
              height: s.h,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-ink/40" />
    </motion.div>
  );
};

export default WarpField;
