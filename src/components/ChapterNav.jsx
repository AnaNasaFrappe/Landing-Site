import { useEffect, useState } from "react";
import { chapters } from "../constants";

const ChapterNav = () => {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="chapter-rail" aria-label="Chapter navigation">
      {chapters.map((ch) => (
        <a
          key={ch.id}
          href={`#${ch.id}`}
          className={`chapter-dot ${active === ch.id ? "active" : ""}`}
          aria-label={ch.label}
          aria-current={active === ch.id ? "true" : undefined}
        >
          <span className="chapter-dot-num">{ch.num}</span>
          <span className="chapter-dot-indicator" />
        </a>
      ))}
    </nav>
  );
};

export default ChapterNav;
