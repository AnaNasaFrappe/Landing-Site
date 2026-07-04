import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnanasaLogo } from "../../assets";

const Preloader = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          setExit(true);
          setTimeout(onDone, 600);
        }, 400);
      }
      setProgress(Math.min(p, 100));
    }, 120);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-ink flex flex-col items-center justify-center gap-8"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.img
            src={AnanasaLogo}
            alt=""
            className="w-20 h-20"
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="w-48 preloader-bar">
            <motion.div
              className="preloader-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="t-label text-fog">{Math.round(progress)}%</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
