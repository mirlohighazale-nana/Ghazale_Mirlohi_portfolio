type AboutCategory = {
  title: string;
  illustration: string;
} & (
  | { description: string; degree?: never }
  | { description?: never; degree: { title: string; subject: string; school: string; graduation: string } }
);

export const about = {
  heading: "About Me",
  intro: "I'm a multidisciplinary creative and lifelong learner, driven by curiosity and a passion for connecting ideas across different fields.",
  categories: [
    {
      title: "Education",
      illustration: "education",
      degree: {
        title: "Bachelor's Degree",
        subject: "Teaching English as a Foreign Language (TEFL)",
        school: "Islamic Azad University, Najafabad Branch",
        graduation: "Graduated in 2026",
      },
    },
    {
      title: "Leadership & Initiative",
      illustration: "leadership",
      description:
        "As the Director of the English Language Scientific Student Association (ELSSA) at Islamic Azad University, Najafabad Branch, I've gained valuable experience in leadership, team coordination, academic event planning, and digital media management.",
    },
    {
      title: "Media & Communication",
      illustration: "media",
      description:
        "My professional experience includes media management, digital content creation, and strategic communication.",
    },
    {
      title: "Creative Design",
      illustration: "design",
      description:
        "I enjoy transforming ideas into visual experiences through design, visual storytelling, and brand identity.",
    },
    {
      title: "Project Management",
      illustration: "management",
      description: "I enjoy organizing ideas, coordinating teams, and bringing creative and academic projects to life.",
    },
    {
      title: "Gamification",
      illustration: "gamification",
      description:
        "I'm passionate about gamification, game-based learning, and exploring how interactive experiences can make education more engaging and meaningful.",
    },
    {
      title: "AI & Technology",
      illustration: "technology",
      description:
        "I'm currently exploring artificial intelligence, AI-powered workflows, and web development to discover new possibilities for creativity and innovation.",
    },
  ] satisfies AboutCategory[],
};
