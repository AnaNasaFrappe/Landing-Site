import { LogoMark } from "../../assets";

// A round sticker slapped on the hero: the text ring spins, the pineapple slice stays put.
const DemoSticker = ({ className = "" }) => (
  <a href="#roadmap" className={`demo-sticker ${className}`} aria-label="Playable demo coming May 2027, see the roadmap">
    <svg viewBox="0 0 200 200" className="demo-sticker-ring" aria-hidden>
      <defs>
        <path id="demo-sticker-path" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
      </defs>
      <text>
        <textPath href="#demo-sticker-path" textLength="460">
          playable demo ✦ may 2027 ✦ playable demo ✦ may 2027 ✦
        </textPath>
      </text>
    </svg>
    <img src={LogoMark} alt="" className="demo-sticker-mark" />
  </a>
);

export default DemoSticker;
