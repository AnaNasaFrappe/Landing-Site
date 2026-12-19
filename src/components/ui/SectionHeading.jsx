const SectionHeading = ({ title, aside, center = false }) => (
  <div
    className={`section-head flex flex-col gap-6 ${
      center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
    }`}
  >
    <h2 className={`t-display text-4xl sm:text-5xl lg:text-6xl text-ink text-balance ${center ? "max-w-3xl" : "max-w-2xl"}`}>
      {title}
    </h2>
    {aside && <p className="text-fog text-base sm:text-lg leading-relaxed max-w-sm">{aside}</p>}
  </div>
);

export default SectionHeading;
