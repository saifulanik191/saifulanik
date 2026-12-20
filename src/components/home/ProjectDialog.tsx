"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ExternalLink, X } from "lucide-react";
import { TechIcon } from "./TechIcons";
import {
  projectCategories,
  type Project,
} from "@/lib/projects";

type ProjectDialogProps = {
  project: Project;
  onClose: () => void;
};

/**
 * Project details dialog (opens from a card's "View details" button).
 *
 * Rendered in a portal on <body>, styled as a forest panel to match the
 * brand's dark surfaces. Left side: website screenshot. Right side:
 * description, key features, tech stack and live/GitHub links.
 *
 * Accessible dialog behaviour: focuses the close button on open, traps Tab
 * inside the dialog, closes on Escape or backdrop click, and locks page
 * scroll while open.
 */
export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const categoryLabel =
    projectCategories.find((category) => category.id === project.category)
      ?.label ?? project.category;

  return createPortal(
    <div
      className="project-dialog-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="project-dialog-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        {/* Left: website screenshot */}
        <div className="project-dialog-media">
          <span className="project-dialog-ring" aria-hidden="true" />
          <div className="project-dialog-frame">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 899px) 92vw, 560px"
            />
          </div>
        </div>

        {/* Right: project information */}
        <div className="project-dialog-content">
          <p className="project-dialog-eyebrow">
            {categoryLabel} <span aria-hidden="true">·</span> {project.badge}
          </p>
          <h2 id="project-dialog-title" className="project-dialog-title">
            {project.title}
          </h2>

          <div className="project-dialog-section">
            <h3 className="project-dialog-label">Description</h3>
            <p className="project-dialog-description">{project.description}</p>
          </div>

          <div className="project-dialog-section">
            <h3 className="project-dialog-label">Key Features</h3>
            <ul className="project-dialog-features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="project-dialog-section">
            <h3 className="project-dialog-label">Tech Stack</h3>
            <ul className="project-dialog-tech">
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>

          <div className="project-dialog-actions">
            <a
              className="project-dialog-action project-dialog-action-primary"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Live Site
            </a>

            {project.githubUrl ? (
              <a
                className="project-dialog-action"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <TechIcon name="github" className="size-4" />
                {project.githubLabel ?? "Source Code"}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
