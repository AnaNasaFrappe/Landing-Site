import { motion } from "framer-motion";
import { nav, socials } from "../../constants";
import { Logo } from "../../assets";
import Doodle from "../ui/Doodle";

const FooterLink = ({ href, children, external = false, className = "" }) => (
  <motion.a
    href={href}
    whileHover={{ x: 4 }}
    transition={{ type: "spring", stiffness: 400, damping: 28 }}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
   
    className={`footer-link ${className}`}
  >
    <span>{children}</span>
    {external && <span className="footer-link-arrow" aria-hidden>↗</span>}
  </motion.a>
);

const Footer = () => (
  <footer className="site-footer">
    <div className="page-shell site-footer-inner">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 sm:gap-14 lg:gap-20">
        <div
          className="max-w-sm"
        >
          <img src={Logo} alt="Ananasa Frappe" className="footer-logo" />
          <p className="hand footer-thanks">
            thanks for scrolling all the way down!
            <Doodle name="sparkle" className="footer-thanks-spark" fill="#ffd93d" strokeWidth={2} />
          </p>
          <p className="text-fog leading-relaxed">
            Playful worlds. Real skills. An indie studio building PC games that teach through play.
          </p>
          <p className="t-label text-fog mt-8">
            © {new Date().getFullYear()} Ananasa Frappe. All rights reserved.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-row gap-8 sm:gap-12 lg:gap-24 w-full sm:w-auto">
          <div
          >
            <p className="t-label text-ink mb-6">Navigate</p>
            <div className="flex flex-col gap-4">
              {nav.map((n) => (
                <FooterLink key={n.id} href={`#${n.id}`}>
                  {n.label}
                </FooterLink>
              ))}
            </div>
          </div>

          <div
          >
            <p className="t-label text-ink mb-6">Social</p>
            <div className="flex flex-col gap-4">
              {socials.map((s) => (
                <FooterLink key={s.label} href={s.href} external>
                  {s.label}
                </FooterLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
