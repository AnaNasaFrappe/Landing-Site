import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AnanasaLogo } from "../assets";

const navItems = [
  { label: "Studio", href: "#studio" },
  { label: "Games", href: "#games" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Contact", href: "#join" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surface/80 backdrop-blur-xl border-b border-white/5 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="px-6 sm:px-12 lg:px-20 flex items-center justify-between max-w-[90rem] mx-auto">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 group"
          >
            <img
              src={AnanasaLogo}
              alt="Ananasa"
              className="w-9 h-9 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
            />
            <span className="label-caps text-sky hidden sm:block tracking-[0.3em]">
              Ananasa
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="label-caps text-muted hover:text-sky transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
            <a href="#join" className="btn-outline !py-3 !px-5 !text-[0.65rem]">
              Early Access
            </a>
          </nav>

          <button
            className="md:hidden label-caps text-sky"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-surface flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-8 right-8 label-caps text-muted"
              onClick={() => setMenuOpen(false)}
            >
              Close
            </button>
            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="display-md text-sky hover:text-accent transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
