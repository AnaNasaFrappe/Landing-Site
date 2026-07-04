import { useEffect, useState } from "react";

const CursorGlow = () => {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed z-[1] w-[500px] h-[500px] rounded-full opacity-[0.04] blur-[120px] transition-transform duration-[400ms] ease-out hidden lg:block"
      style={{
        background: "radial-gradient(circle, #007E7A, #FFC93C)",
        transform: `translate(${pos.x - 250}px, ${pos.y - 250}px)`,
      }}
      aria-hidden
    />
  );
};

export default CursorGlow;
