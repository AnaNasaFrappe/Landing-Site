import { useEffect } from "react";
import Lenis from "lenis";

const NAV_OFFSET = -96;

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    // Respect users who asked the OS for less motion: keep native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    document.documentElement.classList.add("lenis");

    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, { offset: NAV_OFFSET });
    };

    document.addEventListener("click", onAnchorClick);

    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      document.documentElement.classList.remove("lenis");
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return children;
};

export default SmoothScroll;
