const ORBS = [
  { className: "ambient-orb ambient-orb--teal", style: { top: "8%", left: "-8%", width: "min(520px, 70vw)", height: "min(520px, 70vw)", animationDelay: "0s" } },
  { className: "ambient-orb ambient-orb--gold", style: { top: "42%", right: "-12%", width: "min(440px, 62vw)", height: "min(440px, 62vw)", animationDelay: "-4s" } },
  { className: "ambient-orb ambient-orb--green", style: { bottom: "12%", left: "18%", width: "min(380px, 55vw)", height: "min(380px, 55vw)", animationDelay: "-7s" } },
  { className: "ambient-orb ambient-orb--teal ambient-orb--soft", style: { top: "62%", right: "22%", width: "min(300px, 45vw)", height: "min(300px, 45vw)", animationDelay: "-11s" } },
];

const DUST = [
  [12, 18], [28, 72], [45, 35], [62, 88], [78, 22], [88, 56], [15, 48], [35, 12],
  [55, 65], [72, 42], [92, 78], [8, 85], [48, 8], [68, 58], [22, 92], [82, 15],
  [38, 52], [58, 28], [18, 62], [95, 38], [42, 82], [75, 68], [5, 32], [52, 45],
];

const AmbientField = () => (
  <div className="ambient-field" aria-hidden>
    <div className="ambient-aurora" />
    <div className="ambient-grid" />
    <div className="ambient-scan" />

    {ORBS.map((orb, i) => (
      <div key={i} className={orb.className} style={orb.style} />
    ))}

    <div className="ambient-dust">
      {DUST.map(([left, top], i) => (
        <span
          key={i}
          className="ambient-dust-mote"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            animationDelay: `${(i % 7) * 0.65}s`,
            animationDuration: `${3.5 + (i % 5) * 0.8}s`,
          }}
        />
      ))}
    </div>
  </div>
);

export default AmbientField;
