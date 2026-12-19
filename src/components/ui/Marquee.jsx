import { marqueeItems } from "../../constants";
import { LogoMark } from "../../assets";

const Band = ({ items, className }) => (
  <div className={`marquee ${className}`}>
    <div className="marquee-track">
      {[...items, ...items].map((item, i) => (
        <span key={i} className="marquee-item">
          {item}
          <img src={LogoMark} alt="" />
        </span>
      ))}
    </div>
  </div>
);

// Two strips of tape crossed over each other, running in opposite directions.
const Marquee = () => (
  <div className="marquee-cross" aria-hidden>
    <Band items={[...marqueeItems].reverse()} className="marquee-under" />
    <Band items={marqueeItems} className="marquee-over" />
  </div>
);

export default Marquee;
