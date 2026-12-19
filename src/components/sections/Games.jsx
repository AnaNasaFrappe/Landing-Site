import { games } from "../../constants";
import SectionHeading from "../ui/SectionHeading";
import Doodle from "../ui/Doodle";
import Icon from "../ui/Icon";

const FeaturedGame = ({ game }) => (
  <article
    className="game-feature group"
  >
    <div className="game-feature-media">
      <span className="tape tape-tl" aria-hidden />
      <span className="tape tape-br" aria-hidden />
      <img src={game.image} alt={game.alt} loading="lazy" className="game-feature-img" />
      <div className="game-feature-shade" aria-hidden />
    </div>

    <div className="game-feature-body">
      <p className="hand game-note">
        <Doodle name="arrowLeft" className="game-note-arrow" />
        building this one right now!
      </p>
      <h3 className="t-display text-5xl sm:text-6xl xl:text-7xl text-ink">{game.name}</h3>
      <p className="text-straw-deep text-xl font-semibold -mt-2">{game.hook}</p>
      <p className="text-fog text-base sm:text-lg leading-relaxed">{game.description}</p>
      <ul className="flex flex-wrap gap-2">
        {game.tags.map((t) => (
          <li key={t} className="pill">
            {t}
          </li>
        ))}
      </ul>
      <a href={game.cta.href} className="btn btn-gold group/btn self-start mt-2">
        {game.cta.label}
      </a>
    </div>
  </article>
);

const LockedGame = ({ game }) => (
  <article
    className="game-locked group"
  >
    <img src={game.image} alt="" loading="lazy" className="game-locked-img" />
    <div className="game-locked-shade" aria-hidden />
    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7 sm:p-10">
      <div className="flex items-start gap-5">
        <span className="game-locked-icon">
          <Icon name="lock" className="h-6 w-6" />
        </span>
        <div>
          <h3 className="t-display text-3xl sm:text-4xl text-ink">
            {game.name} <span className="hand game-secret">shh... top secret</span>
          </h3>
          <p className="text-rind-deep font-semibold mt-1">{game.hook}</p>
          <p className="text-fog mt-2 max-w-md">{game.description}</p>
        </div>
      </div>
      <a href={game.cta.href} className="btn btn-ghost shrink-0">
        {game.cta.label}
      </a>
    </div>
  </article>
);

const Games = () => (
  <section id="games" className="section-space page-shell">
    <SectionHeading
      title={
        <>
          Worlds worth getting lost in.
        </>
      }
      aside="Every Ananasa Frappe game is built to be picked up in a minute and remembered for a lot longer."
    />

    <div className="flex flex-col grid-gap">
      {games.map((game) =>
        game.locked ? <LockedGame key={game.id} game={game} /> : <FeaturedGame key={game.id} game={game} />
      )}
    </div>
  </section>
);

export default Games;
