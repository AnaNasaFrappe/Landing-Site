import React from "react";

// Brand colors
const COLORS = {
  primary: "#007E7A",
  accent: "#FFC93C",
  success: "#5DBB63",
};

// Static data
const SOCIALS = [
  { name: "Twitter", url: "https://twitter.com/yourhandle", icon: "𝕏" },
  { name: "Instagram", url: "https://instagram.com/yourhandle", icon: "📸" },
  { name: "LinkedIn", url: "https://linkedin.com/company/yourhandle", icon: "in" },
  { name: "Discord", url: "https://discord.gg/yourserver", icon: "🎮" },
];

const QUICK_LINKS = ["Home", "About", "Games", "Blog"];
const LEGAL_LINKS = ["Privacy Policy", "Terms of Service", "Cookie Policy"];

const Footer = () => {
  return (
    <footer
      className="bg-[#0A192F] text-white py-12"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2
              className="text-2xl font-black"
              style={{ color: COLORS.accent }}
            >
              Ananasa Frappe
            </h2>

            <p className="mt-3 text-[#A0B3C6] max-w-md leading-relaxed">
              Crafting playful mobile games that teach real-world skills—
              without ever feeling like a lesson.
            </p>

            <div className="flex gap-4 mt-6">
              {SOCIALS.map(({ name, url, icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-10 h-10 rounded-full flex items-center justify-center
                             bg-[#007E7A]/20 hover:bg-[#007E7A]
                             transition-colors"
                >
                  <span className="text-lg font-bold">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <FooterSection title="Quick Links" color={COLORS.primary}>
            {QUICK_LINKS.map((item) => (
              <FooterLink key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </FooterLink>
            ))}
          </FooterSection>

          {/* Legal */}
          <FooterSection title="Legal" color={COLORS.primary}>
            {LEGAL_LINKS.map((item) => (
              <FooterLink
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                hoverColor="hover:text-[#5DBB63]"
              >
                {item}
              </FooterLink>
            ))}
          </FooterSection>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1E2D40] mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-[#A0B3C6]">
              © 2025 Ananasa Frappe. All rights reserved.
            </p>

          </div>
        </div>
      </div>
    </footer>
  );
};



const FooterSection = ({ title, color, children }) => (
  <div>
    <h3
      className="text-lg font-bold mb-4"
      style={{ color }}
    >
      {title}
    </h3>
    <ul className="space-y-2 text-[#A0B3C6]">
      {children}
    </ul>
  </div>
);

const FooterLink = ({ href, children, hoverColor = "hover:text-[#FFC93C]" }) => (
  <li>
    <a
      href={href}
      className={`transition-colors ${hoverColor}`}
    >
      {children}
    </a>
  </li>
);

export default Footer;
