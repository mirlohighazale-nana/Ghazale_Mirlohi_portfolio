"use client";

import { useRef, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { ProjectLightbox } from "@/components/project-lightbox";
import { projectCategories, projects, type Project, type ProjectArtwork, type ProjectCategory } from "@/data/projects";

const all = "All Projects";
const filters = [all, ...projectCategories] as const;

export function ProjectGallery() {
  const [filter, setFilter] = useState<ProjectCategory | typeof all>(all);
  const [viewing, setViewing] = useState<{ title: string; images: ProjectArtwork[]; index: number } | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const visible = filter === all ? projects : projects.filter((project) => project.category === filter);

  function openImage(project: Project, index: number, trigger: HTMLButtonElement) {
    if (!project.images?.[index]) return;
    opener.current = trigger;
    setViewing({ title: project.title, images: project.images, index });
  }

  function closeImage() {
    setViewing(null);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  function stepImage(offset: number) {
    setViewing((current) => current && ({
      ...current,
      index: (current.index + offset + current.images.length) % current.images.length,
    }));
  }

  return (
    <section className="container section" id="projects" aria-labelledby="projects-title">
      <header className="projects-heading">
        <p className="eyebrow">A glimpse into my work</p>
        <h2 className="section-heading" id="projects-title">Selected Projects &amp; Creative Work</h2>
        <p className="projects-intro">A collection of my work across design, education, media, and technology.</p>
      </header>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            aria-controls="project-results"
            className="project-filter"
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="project-grid" id="project-results" key={filter}>
        {visible.map((project) => <ProjectCard key={project.slug} project={project} openImage={openImage} />)}
      </div>
      {viewing && <ProjectLightbox {...viewing} onStep={stepImage} onClose={closeImage} />}
    </section>
  );
}
