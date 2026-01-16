import React, { useMemo } from "react";
import Tilt from "react-parallax-tilt";
import { motion, useReducedMotion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

// 🎨 Brand colors (used only where Tailwind doesn’t suffice)
const COLORS = {
  PRIMARY: "#007E7A",
  ACCENT: "#FFC93C",
  SUCCESS: "#5DBB63",
  LIGHT_BG: "#CAE9FF",
};

// 🃏 Service Card — accessible, branded, performant
const ServiceCard = React.memo(({ index, title, icon }) => {
  const prefersReducedMotion = useReducedMotion();

  // Tilt only if motion is allowed
  const tiltProps = useMemo(() => {
    if (prefersReducedMotion) return null;
    return {
      tiltMaxAngleX: 6,
      tiltMaxAngleY: 6,
      scale: 1.02,
      transitionSpeed: 700,
      glarePosition: "bottom",
      glareBorderRadius: "20px",
      glareMaxOpacity: 0.15,
      gyroscope: false,
      reset: true,
      perspective: 1000,
      className: "xs:w-[250px] w-full",
    };
  }, [prefersReducedMotion]);

  const card = (
    <motion.div
      variants={fadeIn("right", "spring", index * 0.12, 0.6)}
      whileHover={!prefersReducedMotion ? { y: -6 } : {}}
      whileFocus={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className="w-full rounded-[20px] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC93C]"
      tabIndex={0}
      role="region"
      aria-labelledby={`service-title-${index}`}
    >
      <div className="p-[1px] rounded-[20px] bg-gradient-to-br from-[#FFC93C]/50 to-transparent">
        <div className="bg-[#0A192F] rounded-[20px] py-6 px-6 min-h-[260px] flex flex-col items-center text-center">
          <div className="p-4 rounded-2xl mb-4 bg-[#FFC93C]/10">
            <img src={icon} alt="" aria-hidden="true" className="w-14 h-14 object-contain" />
          </div>
          <h3 className="text-[#FFC93C] text-xl font-bold">{title}</h3>
        </div>
      </div>
    </motion.div>
  );

  return tiltProps ? <Tilt {...tiltProps}>{card}</Tilt> : card;
});

// 📄 About Section — structured, padded, animated
const About = () => {
  return (
    <div className={styles.paddingX} > 
      <motion.header
        variants={textVariant()}
        className="text-center sm:text-left mb-6"
      >
        <p className={`${styles.sectionSubText} text-[#FFC93C] font-bold`}>
          Introduction
        </p>
        <h2 className={`${styles.sectionHeadText} text-[#007E7A]`}>
          Overview.
        </h2>
      </motion.header>

      {/* Description */}
      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[18px] max-w-3xl leading-relaxed"
      >
        <p>
          We’re Ananasa Frappe — a passionate indie game studio crafting mobile games that are fun first, educational by design.
        </p>
        <p className="mt-3">
          Every game we build is a playful adventure that gently teaches real-world skills—whether it’s problem-solving, creativity, emotional awareness, or basic coding—without ever feeling like a lesson.
        </p>
 
      </motion.div>

      {/* Services Grid */}
      <motion.div
        variants={fadeIn("up", "spring", 0.3, 0.8)}
        className="mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                index={index}
                title={service.title}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(About, "about");