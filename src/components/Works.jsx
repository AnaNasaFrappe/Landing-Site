import { useRef } from "react";
import { motion } from "framer-motion";
import { projects } from "../constants";

const Works = () => {
  const containerRef = useRef(null);

  return (
    <section id="games" ref={containerRef} className="relative z-10 py-32 lg:py-48 overflow-hidden">
      <div className="px-6 sm:px-12 lg:px-20 max-w-[90rem] mx-auto mb-16 lg:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="label-caps text-primary-light mb-6">Our Games</p>
          <h2 className="display-lg text-sky max-w-3xl">
            Worlds waiting to be <em className="text-accent not-italic">explored.</em>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal scroll gallery */}
      <div className="h-scroll pb-8">
        {projects.map((project, i) => (
          <article
            key={project.name}
            className="h-scroll-item group relative"
          >
            <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-surface-elevated border border-white/5">
              {/* Abstract art panel */}
              <div className="absolute inset-0">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    project.locked
                      ? "from-[#0a1420] to-[#030810]"
                      : "from-[#007E7A]/40 via-[#005a57]/20 to-[#030810]"
                  }`}
                />
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `radial-gradient(circle at ${30 + i * 20}% ${40 + i * 10}%, rgba(255,201,60,0.3), transparent 50%)`,
                  }}
                />
                {project.locked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="step-num">?</span>
                  </div>
                )}
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-10 bg-gradient-to-t from-surface via-surface/20 to-transparent">
                <span className="label-caps text-accent mb-3">{project.status}</span>
                <h3 className="font-serif text-4xl sm:text-5xl text-sky">{project.name}</h3>
                <p className="text-accent/80 font-serif text-xl mt-2 italic">{project.tagline}</p>
                <p className="text-muted text-sm mt-4 leading-relaxed max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="label-caps text-primary-light/70 text-[0.6rem]">
                      {tag}
                    </span>
                  ))}
                </div>
                {!project.locked && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-cta mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    View Project
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="px-6 sm:px-12 lg:px-20 max-w-[90rem] mx-auto mt-12">
        <p className="label-caps text-muted">Drag or scroll to explore →</p>
      </div>
    </section>
  );
};

export default Works;
