const Footer = () => (
  <footer className="relative z-10 border-t border-white/5 py-12 px-6 sm:px-12 lg:px-20">
    <div className="max-w-[90rem] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
      <div>
        <p className="label-caps text-sky tracking-[0.3em]">Ananasa Frappe</p>
        <p className="text-muted text-xs mt-2">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>

      <div className="flex flex-wrap gap-8">
        {[
          { label: "Studio", href: "#studio" },
          { label: "Games", href: "#games" },
          { label: "Roadmap", href: "#roadmap" },
          { label: "Join", href: "#join" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="label-caps text-muted hover:text-accent transition-colors text-[0.65rem]"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex gap-6">
        {["X", "Discord", "YouTube"].map((s) => (
          <a
            key={s}
            href="#"
            className="label-caps text-muted hover:text-sky transition-colors text-[0.6rem]"
          >
            {s}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
