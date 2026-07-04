import { marqueeItems } from "../../constants";

const Marquee = () => {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden border-y border-white/5 py-5 bg-panel/40">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="flex items-center shrink-0 px-10 t-label text-fog/60">
            {item}
            <span className="ml-8 text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
