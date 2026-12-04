"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import type { ProjectArtwork } from "@/data/projects";
import { withBasePath } from "@/data/site-path";

type Props = {
  title: string;
  images: ProjectArtwork[];
  index: number;
  onStep: (offset: number) => void;
  onClose: () => void;
};

export function ProjectLightbox({ title, images, index, onStep, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { caption, ...image } = images[index];
  const imagePath = withBasePath(image.src);

  useEffect(() => {
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      closeButton.current?.focus();
    }
  }, []);

  function handleKeyboard(event: KeyboardEvent<HTMLDialogElement>) {
    if (images.length < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      onStep(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <dialog
      className="project-lightbox"
      ref={dialog}
      aria-labelledby="lightbox-title"
      onClose={onClose}
      onKeyDown={handleKeyboard}
    >
      <div className="lightbox-inner">
        <header className="lightbox-header">
          <h2 id="lightbox-title">{title}</h2>
          <button
            ref={closeButton}
            className="lightbox-button"
            type="button"
            aria-label="Close image viewer"
            onClick={() => dialog.current?.close()}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </header>
        <figure className="lightbox-figure">
          <div className="lightbox-image">
            <Image {...image} src={imagePath} unoptimized />
          </div>
          <figcaption aria-live="polite">
            {caption}
            {images.length > 1 && <span>{index + 1} of {images.length}</span>}
          </figcaption>
        </figure>
        <div className="lightbox-actions">
          {images.length > 1 && (
            <button type="button" className="lightbox-button" aria-label="Previous image" onClick={() => onStep(-1)}>
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
          )}
          <a className="text-link" href={imagePath} target="_blank" rel="noopener noreferrer">
            Open original <span className="visually-hidden">(opens in a new tab)</span>
          </a>
          {images.length > 1 && (
            <button type="button" className="lightbox-button" aria-label="Next image" onClick={() => onStep(1)}>
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
