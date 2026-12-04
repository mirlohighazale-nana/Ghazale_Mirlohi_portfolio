import type { PortfolioImage, PortfolioLink } from "./portfolio";

export const projectCategories = [
  "Graphic Design",
  "Educational Design",
  "Media Management",
  "Web Development",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectArtwork = PortfolioImage & { caption: string };

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel?: string;
  description: string;
  role?: string;
  organization?: string;
  tools?: string[];
  tags?: string[];
  link?: PortfolioLink;
  images?: ProjectArtwork[];
  coverImage?: string;
};

export const projects: Project[] = [
  {
    slug: "academic-posters",
    title: "Academic Event Poster Design",
    category: "Graphic Design",
    description:
      "A collection of promotional posters designed for academic webinars, educational courses, and student association events, combining visual storytelling, typography, and effective information hierarchy.",
    tools: ["Canva", "Adobe Photoshop"],
    link: { label: "Explore More Designs", href: "https://t.me/un_elssa" },
    images: [
      {
        src: "/projects/tefl-graduate-studies-webinar.png",
        width: 6400,
        height: 6400,
        caption: "TEFL Graduate Studies & MA Entrance Exam Webinar",
        alt: "Persian-language TEFL graduate studies and entrance exam webinar poster with blue and lavender typography and an illustrated speaker portrait.",
      },
      {
        src: "/projects/writing-skills-course.png",
        width: 6400,
        height: 6400,
        caption: "Writing Skills Course — Basic Level",
        alt: "Basic-level Writing Skills Course poster with English and Persian text, a writing roadmap, and an illustration of a student reading.",
      },
    ],
  },
  {
    slug: "worksheet",
    title: "English Learning Worksheet",
    category: "Educational Design",
    description:
      "A visually engaging English language worksheet designed for young learners, combining illustrated classroom objects, simple grammatical structures, and guided practice to support vocabulary acquisition and language learning.",
    tools: ["Canva", "Adobe Photoshop"],
    tags: ["TEFL", "Materials Development", "Visual Learning", "Educational Design"],
    images: [
      {
        src: "/projects/english-learning-worksheet.png",
        width: 1120,
        height: 786,
        caption: "English Learning Worksheet",
        alt: "Illustrated worksheet that models ‘What's this?’ and ‘It's a pen,’ with guided practice for a pen, notebook, bag, and pencil.",
      },
    ],
  },
  {
    slug: "flashcards",
    title: "Educational Vocabulary Flashcards",
    category: "Educational Design",
    description:
      "A set of illustrated English vocabulary flashcards designed to make learning classroom objects more engaging, accessible, and memorable for young learners.",
    tools: ["Canva", "Adobe Photoshop"],
    tags: ["Vocabulary Learning", "Materials Development", "Visual Learning", "TEFL"],
    images: [
      {
        src: "/projects/vocabulary-flashcards.png",
        width: 1120,
        height: 787,
        caption: "Educational Vocabulary Flashcards",
        alt: "Eight illustrated flashcards labeled Notebook, Pen, Pencil, Book, Bag, Eraser, Marker, and Paper.",
      },
    ],
  },
  {
    slug: "park",
    title: "Najafabad Science & Technology Park — LinkedIn Management",
    category: "Media Management",
    categoryLabel: "LinkedIn Content",
    coverImage: "/projects/nstp-logo.png",
    role: "Content Coordinator",
    description:
      "I managed digital content for Najafabad Science and Technology Park’s LinkedIn page, from planning and scheduling posts to uploading them. I edited materials for clarity and engagement and made sure each post aligned with the park’s goals and branding.",
    tools: ["LinkedIn"],
    link: {
      label: "View LinkedIn Page",
      href: "https://linkedin.com/company/natechpark",
    },
  },
  {
    slug: "association",
    title: "ELSSA: Leadership & Digital Media",
    category: "Media Management",
    categoryLabel: "Association Leadership",
    coverImage: "/projects/elssa-logo.png",
    organization: "English Language Scientific Student Association",
    role: "Founder",
    description:
      "Founded the English Language Scientific Student Association and led academic and creative initiatives through team coordination, educational event planning, digital media management, promotional design, and content creation.",
    link: { label: "Explore Association Activities", href: "https://t.me/un_elssa" },
    tags: ["Leadership", "Event Management", "Content Creation", "Social Media Management", "Graphic Design"],
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio Website",
    category: "Web Development",
    coverImage: "/projects/browser-doodle.svg",
    description:
      "A responsive personal portfolio website developed using Next.js and AI-assisted development, designed to showcase my multidisciplinary background, professional experiences, creative work, and ongoing learning journey.",
    tools: ["Next.js"],
    tags: ["Next.js", "Responsive Design", "AI-Assisted Development", "UI Design"],
    // Add a repository link when the public URL is available.
  },
];
