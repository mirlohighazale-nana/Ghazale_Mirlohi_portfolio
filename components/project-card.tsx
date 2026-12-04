import Image from "next/image";
import { Layers, ZoomIn } from "lucide-react";
import type { Project } from "@/data/projects";
import { withBasePath } from "@/data/site-path";

type Props = {
  project: Project;
  openImage: (project: Project, index: number, trigger: HTMLButtonElement) => void;
};

export function ProjectCard({ project, openImage }: Props) {
  const { slug, title, category, categoryLabel, role, organization, description, tools, link, tags, images, coverImage } = project;

  return (
    <article className="project-card">
      {images?.length ? (
        <div className={`project-artworks${images.length > 1 ? " project-artworks-paired" : ""}`}>
          {images.map(({ caption, ...image }, index) => (
            <figure className="project-artwork" key={image.src}>
              <button
                type="button"
                className="project-artwork-button"
                aria-label={`Enlarge ${caption}`}
                aria-haspopup="dialog"
                onClick={(event) => openImage(project, index, event.currentTarget)}
              >
                <Image
                  {...image}
                  src={withBasePath(image.src)}
                  alt=""
                  sizes={images.length > 1
                    ? "(max-width: 610px) 45vw, (max-width: 960px) 24vw, 175px"
                    : "(max-width: 610px) 90vw, (max-width: 960px) 48vw, 360px"}
                />
                <span className="project-zoom"><ZoomIn size={19} aria-hidden="true" /></span>
              </button>
              {images.length > 1 && <figcaption>{caption}</figcaption>}
            </figure>
          ))}
        </div>
      ) : (
        <div className={`project-cover project-cover--${slug}`} aria-hidden="true">
          {coverImage ? (
            <>
              <span className="project-sparkles project-sparkles--left" />
              <div className="project-cover-frame">
                <Image src={withBasePath(coverImage)} alt="" fill unoptimized />
              </div>
              <span className="project-sparkles project-sparkles--right" />
            </>
          ) : (
            <><Layers size={40} strokeWidth={1.35} /><span className="project-cover-label">{title}</span></>
          )}
        </div>
      )}
      <div className="project-body">
        <p className="project-category">{categoryLabel ?? category}</p>
        <h3>{title}</h3>
        {role && <p className="project-role">{role}</p>}
        {organization && <p className="project-organization">{organization}</p>}
        <p className="project-description">{description}</p>
        {tools?.length ? (
          <p className="project-tools"><strong>Tools</strong> {tools.join(", ")}</p>
        ) : null}
        {tags?.length ? (
          <ul className="project-tags" aria-label="Project topics" role="list">
            {tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        ) : null}
        {link?.href.trim() && (
          <a className="text-link project-link" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label} <span className="visually-hidden">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
