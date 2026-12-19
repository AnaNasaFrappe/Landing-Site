import { ReWorldCover, NextGameCover } from "../assets";

export const nav = [
  { id: "games", label: "Games" },
  { id: "play", label: "Play" },
  { id: "studio", label: "Studio" },
  { id: "roadmap", label: "Roadmap" },
  { id: "connect", label: "Connect" },
];

export const marqueeItems = [
  "Problem-solving",
  "Creativity",
  "Emotional awareness",
  "Basic coding",
  "Roguelike",
  "Indie studio",
  "Play first",
];

export const heroTags = ["PC games", "Roguelike", "Learn through play"];

// shortcut: Re-World copy is drafted from its tags + key art; have the team confirm before launch.
export const games = [
  {
    id: "re-world",
    name: "Re-World",
    hook: "Rebuild. Survive.",
    description:
      "A PC roguelike set in a sun-scorched empire of gold and stone. Every run reshapes the world, so you learn to read it, adapt, and plan a few moves ahead.",
    tags: ["Roguelike", "PC", "In development"],
    image: ReWorldCover,
    alt: "Re-World key art: a golden cliffside empire at sunset with airships overhead",
    cta: { label: "Follow development", href: "#connect" },
  },
  {
    id: "tba",
    name: "Project ???",
    hook: "Something sunny is brewing.",
    description: "Our next world is under wraps. Subscribe and you'll be first to see it.",
    tags: ["Secret"],
    image: NextGameCover,
    locked: true,
    cta: { label: "Notify me", href: "#connect" },
  },
];

export const studioPillars = [
  {
    title: "Play first",
    doodle: "star",
    body: "If it isn't fun in the first minute, it doesn't ship. Joy is the hook; learning rides along.",
    color: "#FFD93D",
  },
  {
    title: "Learn naturally",
    doodle: "leaf",
    body: "Problem-solving, creativity and emotional awareness are baked into the mechanics, never bolted on as quizzes.",
    color: "#4CBF4C",
  },
  {
    title: "Indie heart",
    doodle: "heart",
    body: "A small team with big ideas, building in the open with our community every step of the way.",
    color: "#3DE3E3",
  },
];

// status drives the look: done, now (we're here), next (the demo), later.
// shortcut: the points under each phase are drafts; have the team confirm them.
export const roadmap = [
  {
    phase: "01",
    status: "done",
    title: "Foundation",
    when: "Done",
    subtitle: "Who we are and what we make",
    points: ["Studio identity & logo", "Re-World concept & key art", "This website & its mini-games"],
  },
  {
    phase: "02",
    status: "now",
    title: "Building Re-World",
    when: "Right now",
    subtitle: "Heads down, making the game",
    points: ["Core gameplay loop", "Art & first levels", "Early-access list is open"],
  },
  {
    phase: "03",
    status: "next",
    title: "Playable demo",
    when: "May 2027",
    subtitle: "Your first hands-on run",
    points: ["Public demo on PC", "Play it, tell us what you think", "Your feedback shapes the full game"],
  },
  {
    phase: "04",
    status: "later",
    title: "Full launch",
    when: "Date to be announced",
    subtitle: "After the demo",
    points: ["Polish from demo feedback", "More worlds to rebuild", "Launch trailer"],
  },
];

// shortcut: generic platform homepages; swap in the studio's real profile URLs.
export const socials = [
  { label: "X", href: "https://x.com" },
  { label: "Discord", href: "https://discord.com" },
  { label: "YouTube", href: "https://youtube.com" },
];
