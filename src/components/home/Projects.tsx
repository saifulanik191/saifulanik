"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getProjectsByCategory,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectDialog from "./ProjectDialog";

/** Each home tab shows a compact 3 × 2 grid; /portfolio lists every project. */
const HOME_PROJECT_LIMIT = 6;

/**
 * Selected Work — tabbed six-project home grid (3 columns × 2 rows on desktop).
 *
 * WordPress and Next.js tabs filter the cards by category. Cards share the
 * ProjectCard design: screenshot on top with the category badge, and a
 * soft-green panel with title, summary, tech tags and a "View Details" button
 * that opens the project dialog. "View All Projects" links to /portfolio.
 *
 * Both tab panels stay in the DOM (inactive one uses `hidden`) so the project
 * list stays crawlable and accessible.
 */
export default function Projects() {
  const [active, setActive] = useState<ProjectCategory>("wordpress");
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = projectCategories.findIndex(
      (category) => category.id === active,
    );
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % projectCategories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + projectCategories.length) %
        projectCategories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = projectCategories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = projectCategories[nextIndex];
    setActive(next.id);
    document.getElementById(`projects-tab-${next.id}`)?.focus();
  }

  function openProject(project: Project, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelected(project);
  }

  function closeProject() {
    setSelected(null);
    // Wait for the dialog to unmount, then return focus to the card button.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  return (
    <section
      id="work"
      className="relative scroll-mt-20 bg-background text-foreground"
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto px-5 py-[clamp(64px,7.5vw,104px)] sm:px-8 lg:px-5">
        <header className="flex flex-col items-center text-center">
          <p className="relative m-0 mb-5 inline-flex items-center rounded-full border border-highlight/40 bg-white px-4.5 py-1.5 text-[11px] leading-[1.4] font-bold tracking-[0.16em] text-highlight-strong uppercase before:absolute before:top-1/2 before:right-[calc(100%_+_12px)] before:h-px before:w-[clamp(20px,6vw,72px)] before:-translate-y-1/2 before:bg-highlight/40 before:content-[''] after:absolute after:top-1/2 after:left-[calc(100%_+_12px)] after:h-px after:w-[clamp(20px,6vw,72px)] after:-translate-y-1/2 after:bg-highlight/40 after:content-['']">
            Selected Work
          </p>

          <h2
            id="projects-heading"
            className="m-0 max-w-[760px] text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-foreground"
          >
            Projects that deliver{" "}
            <em className="font-display text-[1.08em] font-normal italic tracking-[-0.01em] text-highlight">
              results
            </em>
          </h2>

          <p className="m-0 mt-4.5 max-w-[660px] text-[clamp(0.9375rem,2.2vw,1.0625rem)] leading-[1.75] text-muted-foreground">
            A selection of business, e-commerce and full-stack websites built
            with WordPress and Next.js — from client stores to complete web
            applications.
          </p>
        </header>

        <div
          className="mt-8 flex flex-wrap justify-center gap-2.5 sm:mt-10"
          role="tablist"
          aria-label="Project categories"
          onKeyDown={handleTabKeyDown}
        >
          {projectCategories.map((category) => {
            const isActive = active === category.id;
            const count = Math.min(
              getProjectsByCategory(category.id).length,
              HOME_PROJECT_LIMIT,
            );

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`projects-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`projects-panel-${category.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(category.id)}
                className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs leading-[1.2] font-bold tracking-[0.1em] uppercase transition-all duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/15"
                    : "border-border bg-white text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {category.label}
                <span
                  className={`inline-grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[10px] leading-none font-bold tracking-normal ${
                    isActive
                      ? "bg-white/20 text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {projectCategories.map((category) => {
          const items = getProjectsByCategory(category.id).slice(
            0,
            HOME_PROJECT_LIMIT,
          );

          return (
            <div
              key={category.id}
              id={`projects-panel-${category.id}`}
              role="tabpanel"
              aria-labelledby={`projects-tab-${category.id}`}
              hidden={active !== category.id}
              className="mt-8 sm:mt-10"
            >
              <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {items.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    onOpen={openProject}
                  />
                ))}
              </div>
            </div>
          );
        })}

        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            href="/portfolio"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-white px-7 py-3 text-[11px] leading-[1.4] font-bold tracking-[0.16em] text-primary uppercase transition-colors duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          >
            View All Projects
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {selected ? (
        <ProjectDialog project={selected} onClose={closeProject} />
      ) : null}
    </section>
  );
}
