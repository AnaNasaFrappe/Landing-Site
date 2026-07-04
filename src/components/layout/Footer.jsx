import { motion } from "framer-motion";
import { nav, socials } from "../../constants";
import { AnanasaLogo } from "../../assets";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const FooterLink = ({ href, children, external = false, index = 0, className = "" }) => (
  <motion.a
    href={href}
    custom={index}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-40px" }}
    whileHover={{ x: 4, color: external ? "#00c4be" : "#ffffff" }}
    transition={{ type: "spring", stiffness: 400, damping: 28 }}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    data-cursor="hover"
    className={`footer-link ${className}`}
  >
    <span>{children}</span>
    {external && <span className="footer-link-arrow" aria-hidden>↗</span>}
  </motion.a>
);

const Footer = () => (
  <footer className="site-footer border-t border-white/5 mt-16">
    <div className="page-shell site-footer-inner">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 sm:gap-14 lg:gap-20">
        <motion.div
          className="max-w-sm"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={AnanasaLogo}
            alt="Ananasa"
            className="h-10 w-auto opacity-90 mb-6"
            whileHover={{ scale: 1.05, rotate: 3 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          />
          <p className="t-label text-teal-bright mb-3">Ananasa</p>
          <p className="text-fog text-sm leading-relaxed">
            Playful worlds. Real skills. An indie studio building PC games that teach through play.
          </p>
          <p className="t-label text-fog/50 mt-8">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:flex sm:flex-row gap-8 sm:gap-12 lg:gap-24 w-full sm:w-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.08, duration: 0.55 }}
          >
            <p className="t-label text-gold mb-6">Navigate</p>
            <div className="flex flex-col gap-4">
              {nav.map((n, i) => (
                <FooterLink key={n.id} href={`#${n.id}`} index={i}>
                  {n.label}
                </FooterLink>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.14, duration: 0.55 }}
          >
            <p className="t-label text-gold mb-6">Social</p>
            <div className="flex flex-col gap-4">
              {socials.map((s, i) => (
                <FooterLink key={s.label} href={s.href} external index={i}>
                  {s.label}
                </FooterLink>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
