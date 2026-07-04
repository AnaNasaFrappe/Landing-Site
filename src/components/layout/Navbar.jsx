import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AnanasaLogo } from "../../assets";
import { nav } from "../../constants";
import useMediaQuery from "../../hooks/useMediaQuery";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isCompactNav = useMediaQuery("(max-width: 1023px)");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (!isCompactNav) setOpen(false);
  }, [isCompactNav]);

  useEffect(() => {
    document.body.style.overflow = open && isCompactNav ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, isCompactNav]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className={`nav-header fixed left-0 right-0 z-[500] px-3 sm:px-4 lg:px-0 transition-all duration-500 ${
          scrolled ? "top-2 sm:top-4" : "top-3 sm:top-6"
        }`}
      >
        <nav className={`nav-bar ${scrolled ? "nav-bar-scrolled" : ""}`}>
          <Link
            to="/"
            data-cursor="hover"
            onClick={() => {
              setOpen(false);
              window.scrollTo({ top: 0 });
            }}
            className="nav-brand"
          >
            <img src={AnanasaLogo} alt="Ananasa" className="nav-logo" />
            <span className="t-label text-mist hidden sm:block tracking-[0.2em]">Ananasa</span>
          </Link>

          <span className="nav-divider hidden lg:block" aria-hidden />

          <div className="hidden lg:flex nav-links flex-1 justify-center">
            {nav.map((item, i) => (
              <span key={item.id} className="flex items-center">
                {i > 0 && <span className="nav-dot" aria-hidden />}
                <a href={`#${item.id}`} data-cursor="hover" className="nav-link">
                  {item.label}
                </a>
              </span>
            ))}
          </div>

          <span className="nav-divider hidden lg:block" aria-hidden />

          <a href="#connect" data-cursor="hover" className="btn btn-gold nav-cta hidden lg:inline-flex">
            Join
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="nav-toggle"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((v) => !v);
            }}
          >
            <span className={`nav-toggle-line ${open ? "is-open" : ""}`} />
            <span className={`nav-toggle-line ${open ? "is-open" : ""}`} />
            <span className={`nav-toggle-line ${open ? "is-open" : ""}`} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && isCompactNav && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="nav-mobile-overlay"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="nav-mobile-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="nav-mobile-head">
                <img src={AnanasaLogo} alt="Ananasa" className="w-10 h-10" />
                <button
                  type="button"
                  className="nav-mobile-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  Close
                </button>
              </div>

              <div className="nav-mobile-links">
                {nav.map((item, i) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                    className="nav-mobile-link"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>

              <a
                href="#connect"
                onClick={() => setOpen(false)}
                className="btn btn-gold w-full mt-auto"
              >
                Join
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
