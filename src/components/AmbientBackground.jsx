import { StarsCanvas } from "./canvas";

const AmbientBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none">
    <div className="absolute inset-0 bg-gradient-to-b from-[#030810] via-[#051018] to-[#030810]" />
    <StarsCanvas />
    <div className="absolute inset-0 vignette" />
  </div>
);

export default AmbientBackground;
