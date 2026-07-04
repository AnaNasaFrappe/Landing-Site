import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { games } from "../../constants";
import useMediaQuery from "../../hooks/useMediaQuery";

const GameCard = ({ game, index }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const card = (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      data-cursor="hover"
      className={`panel panel-interactive relative overflow-hidden h-full min-h-[200px] sm:min-h-[220px] ${
        game.featured ? "min-h-[260px] sm:min-h-[300px] md:min-h-[340px]" : ""
      }`}
      onClick={() => !game.locked && window.open(game.link, "_blank")}
    >
      <div className={`absolute inset-0 ${game.featured ? "mesh-teal" : "mesh-gold"}`} />

      {/* Decorative rings */}
      <div
        className="absolute -right-10 -top-10 w-36 h-36 rounded-full border border-white/5"
        style={{ borderColor: `${game.color}30` }}
      />
      <div
        className="absolute -right-5 -top-5 w-24 h-24 rounded-full border"
        style={{ borderColor: `${game.color}20` }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between card-inner">
        <div className="flex justify-between items-start py-1">
          <span className="pill" style={{ borderColor: `${game.color}40`, color: game.color }}>
            {game.status}
          </span>
          {!game.locked && (
            <span className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
          )}
        </div>

        <div className="py-2">
          <h3
            className={`t-display text-white py-1 ${game.featured ? "text-3xl sm:text-4xl md:text-5xl" : "text-2xl sm:text-3xl"}`}
          >
            {game.name}
          </h3>
          <p className="text-fog mt-2 py-0.5 text-sm sm:text-base font-medium">{game.hook}</p>
          <div className="flex flex-wrap gap-2 mt-3 py-0.5">
            {game.tags.map((t) => (
              <span key={t} className="pill text-fog/70">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {game.locked && (
        <div className="absolute inset-0 backdrop-blur-[2px] bg-ink/20 flex items-center justify-center">
          <span className="t-display text-5xl text-white/10">?</span>
        </div>
      )}
    </motion.article>
  );

  if (isMobile) {
    return <div className={game.featured ? "md:col-span-2" : ""}>{card}</div>;
  }

  return (
    <Tilt
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      scale={1.02}
      transitionSpeed={400}
      glareEnable
      glareMaxOpacity={0.08}
      glareColor={game.color}
      className={game.featured ? "md:col-span-2" : ""}
    >
      {card}
    </Tilt>
  );
};

const Games = () => (
  <section id="games" className="section-space page-shell">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="section-head flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8"
    >
      <div>
        <p className="t-label text-teal-bright mb-3">Portfolio</p>
        <h2 className="t-display text-3xl sm:text-5xl lg:text-6xl text-white">Our Games</h2>
      </div>
      <span className="t-label text-fog hidden sm:block">01 — 02</span>
    </motion.div>

    <div className="grid md:grid-cols-3 grid-gap auto-rows-fr">
      {games.map((game, i) => (
        <GameCard key={game.id} game={game} index={i} />
      ))}
    </div>
  </section>
);

export default Games;
