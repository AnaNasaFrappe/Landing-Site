import { motion } from "framer-motion";
import { textVariant } from "../../utils/motion";
import { styles } from "../../styles";

const SectionHeading = ({ sub, title, align = "left", light = false }) => (
  <motion.div
    variants={textVariant()}
    className={`${align === "center" ? "text-center" : "text-left"}`}
  >
    {sub && (
      <p className={`${styles.sectionSubText} mb-3`}>{sub}</p>
    )}
    <h2
      className={`${styles.sectionHeadText} ${
        light ? "ananasa-text-gradient" : "text-white"
      }`}
    >
      {title}
    </h2>
    <div
      className={`section-divider mt-6 ${
        align === "center" ? "mx-auto w-32" : "w-24"
      }`}
    />
  </motion.div>
);

export default SectionHeading;
