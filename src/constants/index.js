import {
  unity,
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  SecondGame,
  GooglePlay,
  mongodb,
  git,
  figma,
  docker,
  meta,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  FirstGameLogo,
} from "../assets/";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Mobile Games",
    icon: web,
  },
  {
    title: "Educational Games",
    icon: web,
  },
  {
    title: "Ananasa World",
    icon: mongodb,
  },
  {
    title: "Re-World",
    icon: mongodb,
  },
];

const technologies = [
  {
    name: "git",
    icon: git,
  },
  {
    name: "Unity",
    icon: unity,
  },

  {
    name: "figma",
    icon: figma,
  },

];

const experiences = [
  {
    title: "Foundation",
    icon: mongodb,
    company_name: "Pre-Production Marketing Setup",
    iconBg: "#383E56",
    date: "Dec 2025 - Jan 2026",
    points: [
      "Define target market & player personas.",
      "Secure domain + social handles (Discord, TikTok, X, YouTube)",
      "Develop logo, icon, early key art.",
    ],
  },
  {
    title: "Community & Content Build-Up",
    company_name: "Awareness Seeding",
    icon: mongodb,
    iconBg: "#E6DEDD",
    date: "Feb 2026 - April 2026",
    points: [
      "Open Discord & social channels.",
      "Post short devlog clips weekly (TikTok, YouTube Shorts).",
      "Collect newsletter sign-ups for early access.",
    ],
  },
  {
    title: "Soft Launch Prep",
    company_name: "Testing Foundations",
    icon: mongodb,
    iconBg: "#383E56",
    date: "May 2026 - July 2026",
    points: [
      "Finalize gameplay loop polish.",
      "Build first playable closed beta",
      "Identify test regions.",
    ],
  },
  {
    title: "Global Launch Prep",
    company_name: "Optimization & Hype Build",
    icon: mongodb,
    iconBg: "#E6DEDD",
    date: "Aug 2026 - Oct 2026",
    points: [
      "Create cinematic gameplay trailer.",
      "Start pre-registration campaign on Google Play.",
      "Post daily countdown content (Eras, power-ups, weapons).",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Re-World",
    description:
      "Our First Game.",
    tags: [
      {
        name: "Google Play",
        color: "blue-text-gradient",
      },
      {
        name: "Mobile",
        color: "green-text-gradient",
      },
      {
        name: "Roguelike",
        color: "pink-text-gradient",
      },
    ],
    image: FirstGameLogo,
    source_code_link: "https://play.google.com/store/games",
  },
  {
    name: "TBA",
    description:
      "Comming Soon.",
    tags: [
      {
        name: "Comming soon",
        color: "blue-text-gradient",
      },

    ],
    image: SecondGame,
    source_code_link: "https://play.google.com/store/games",
  },

];

export { services, technologies, experiences, testimonials, projects };