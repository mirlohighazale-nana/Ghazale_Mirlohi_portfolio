export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PortfolioLink = {
  label: string;
  href: string;
};

export const profile = {
  name: "Ghazale Mirlohi",
  initials: "GM",
  tagline: "Beyond Boundaries, Driven by Curiosity.",
  intro:
    "An English Language Teaching graduate exploring how technology and gamification can make learning English more engaging.",
  portrait: null as PortfolioImage | null, // Add an approved portrait.
};
