type SkillGroup = {
  title: string;
  illustration: string;
  skills: string[];
  note?: string;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Creative & Design",
    illustration: "design",
    skills: ["Visual design", "Visual storytelling", "Brand identity"],
  },
  {
    title: "Media & Marketing",
    illustration: "media",
    skills: ["Content management", "Digital content creation", "Strategic communication"],
  },
  {
    title: "Leadership & Management",
    illustration: "leadership",
    skills: ["Team coordination", "Project organization", "Academic event management"],
  },
  {
    title: "Education & Learning",
    illustration: "education",
    skills: ["English language teaching", "Educational activity design", "Exploring game-based learning"],
  },
  {
    title: "AI & Technology",
    illustration: "technology",
    skills: ["Artificial intelligence", "AI-powered workflows", "Web development"],
    note: "Currently exploring",
  },
];

export const toolGroups = [
  {
    title: "Design & Creativity",
    tools: [
      { name: "Canva", logo: "canva.svg" },
      { name: "Adobe Photoshop", logo: "photoshop.svg" },
    ],
  },
  {
    title: "Productivity & Collaboration",
    tools: [
      { name: "Microsoft Word", logo: "word.svg" },
      { name: "Excel", logo: "excel.svg" },
      { name: "PowerPoint", logo: "powerpoint.svg" },
      { name: "Google Docs", logo: "google-docs.png" },
      { name: "Google Sheets", logo: "google-sheets.png" },
    ],
  },
  {
    title: "Artificial Intelligence",
    tools: [
      { name: "ChatGPT", logo: "chatgpt.svg" },
      { name: "Claude", logo: "claude.svg" },
      { name: "Gemini", logo: "gemini.svg" },
      { name: "DeepSeek", logo: "deepseek.svg" },
      { name: "Grok", logo: "grok.svg" },
    ],
  },
  {
    title: "Development",
    note: "Currently Learning",
    tools: [{ name: "Next.js", logo: "nextjs.svg" }],
  },
];
