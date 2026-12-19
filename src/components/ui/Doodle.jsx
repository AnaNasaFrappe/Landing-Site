import { useId } from "react";
import { motion } from "framer-motion";

// Hand-drawn strokes, drawn slightly off on purpose. Each entry: viewBox + one or more pen strokes.
const DOODLES = {
  arrow: ["0 0 100 100", ["M10 10 C 34 2, 66 12, 74 36 S 78 68, 66 86", "M52 76 C 58 80, 62 84, 66 88 C 70 82, 76 76, 82 72"]],
  arrowLeft: ["0 0 120 60", ["M114 14 C 86 6, 52 8, 34 26 S 18 44, 12 48", "M10 32 C 11 38, 12 44, 12 50 C 18 49, 25 48, 32 48"]],
  arrowDown: ["0 0 60 100", ["M40 6 C 18 20, 14 44, 26 62 S 34 82, 28 92", "M16 80 C 20 84, 24 88, 28 94 C 32 88, 36 84, 42 80"]],
  underline: ["0 0 200 24", ["M4 14 C 44 7, 84 16, 124 10 S 182 8, 196 12", "M14 19 C 66 14, 124 20, 188 15"]],
  marker: ["0 0 200 40", ["M6 26 C 50 18, 98 30, 150 22 S 190 20, 196 24"]],
  circle: ["0 0 200 80", ["M104 7 C 42 3, 6 22, 10 42 C 14 66, 72 76, 122 72 C 172 68, 197 50, 190 30 C 183 10, 130 2, 84 11"]],
  star: ["0 0 50 50", ["M25 4 L31 18 L46 19.5 L34.5 29 L39 45 L25 36 L11.5 44.5 L16 29 L4 19 L19.5 18 Z"]],
  sparkle: ["0 0 50 50", ["M25 4 C 26 18, 30 23, 46 25 C 30 27, 26 32, 25 46 C 24 32, 20 27, 4 25 C 20 23, 24 18, 25 4 Z"]],
  heart: ["0 0 50 50", ["M25 44 C 8 32, 2 20, 10 11 C 17 4, 24 9, 25 15 C 27 8, 35 4, 41 10 C 49 19, 42 32, 25 44 Z"]],
  leaf: ["0 0 50 50", ["M7 43 C 9 18, 24 6, 44 6 C 44 28, 30 43, 7 43 Z", "M8 42 C 18 31, 26 22, 37 13"]],
  check: ["0 0 50 50", ["M6 26 C 12 30, 16 36, 19 43 C 26 27, 34 14, 46 6"]],
  pineapple: ["0 0 50 50", ["M25 20 C 14 20, 11 30, 13 38 C 15 46, 35 46, 37 38 C 39 30, 36 20, 25 20 Z", "M17 27 L 33 39 M33 27 L 17 39 M21 22 L 35 34 M29 22 L 15 34", "M25 20 C 22 14, 18 11, 14 10 C 19 9, 23 12, 25 16 C 26 10, 29 6, 33 5 C 31 10, 28 14, 25 20"]],
  strawberry: ["0 0 50 50", ["M25 46 C 13 38, 8 28, 11 20 C 14 14, 36 14, 39 20 C 42 28, 37 38, 25 46 Z", "M19 25 L 20 26 M30 24 L 31 25 M24 31 L 25 32 M18 35 L 19 36 M31 34 L 32 35", "M14 18 C 18 13, 22 15, 25 12 C 28 15, 32 13, 36 18 M25 12 C 25 9, 26 6, 28 4"]],
  face: ["0 0 50 50", ["M25 5 C 13 5, 5 13, 5 25 C 5 37, 13 45, 25 45 C 37 45, 45 37, 45 25 C 45 13, 37 5, 25 5 Z", "M17 19 C 18 21, 18 22, 17 23 M33 19 C 34 21, 34 22, 33 23", "M15 30 C 20 37, 30 37, 35 30"]],
  cup: ["0 0 50 50", ["M12 16 L 38 16 L 34 46 L 16 46 Z", "M10 16 C 10 11, 18 8, 25 8 C 32 8, 40 11, 40 16", "M26 8 L 30 2 L 38 2", "M15 27 C 21 29, 29 25, 36 27"]],
  route: ["0 0 1000 60", ["M8 34 C 120 10, 210 54, 335 30 S 545 8, 665 32 S 880 54, 992 24"]],
};

/**
 * A hand-drawn doodle that draws itself the first time it scrolls into view.
 * Three things sell the pen look: a wobble filter on the lines, a second faint pass
 * over each outline, and `fill` colour laid on like marker that slips past the lines.
 */
const Doodle = ({ name, className = "", strokeWidth = 3, fill, delay = 0, preserve, label }) => {
  const [viewBox, strokes] = DOODLES[name];
  const id = useId().replace(/:/g, "");
  const [, , w] = viewBox.split(" ").map(Number);
  const slip = w * 0.09; // how far the marker colour misses the outline
  const pen = { pathLength: { delay, duration: 0.7, ease: [0.65, 0, 0.35, 1] } };
  const line = (i, extra) => ({
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, margin: "-40px" },
    transition: { pathLength: { ...pen.pathLength, delay: delay + i * 0.35 + (extra ?? 0) } },
  });
  const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" };

  return (
    <svg
      viewBox={viewBox}
      className={`doodle ${className}`}
      preserveAspectRatio={preserve}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      overflow="visible"
    >
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency={4 / w} numOctaves="2" seed={name.length} />
          <feDisplacementMap in="SourceGraphic" scale={w * 0.075} />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>
        {fill && (
          <motion.path
            d={strokes[0]}
            fill={fill}
            transform={`translate(${slip} ${slip * 0.7}) rotate(-7 ${w / 2} ${w / 2})`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: delay + 0.55, duration: 0.25 }}
          />
        )}
        {strokes.map((d, i) => (
          <motion.path key={i} d={d} {...stroke} strokeWidth={strokeWidth} {...line(i)} />
        ))}
        {/* second, lighter pass: the pen goes over the outline again, not quite on top */}
        {strokes.map((d, i) => (
          <motion.path
            key={`again-${i}`}
            d={d}
            {...stroke}
            strokeWidth={Math.max(1, strokeWidth * 0.55)}
            opacity={0.7}
            transform={`translate(${-w * 0.035} ${w * 0.04})`}
            {...line(i, 0.25)}
          />
        ))}
      </g>
    </svg>
  );
};

export default Doodle;
