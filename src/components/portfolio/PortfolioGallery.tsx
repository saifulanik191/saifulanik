"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  projects,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectDialog from "@/components/home/ProjectDialog";

type FilterId = "all" | ProjectCategory;

const filters: readonly { id: FilterId; label: string }[] = [
  { id: "all", label: "All Projects" },
  ...projectCategories,
];

/**
 * Full portfolio gallery with category filters (All / WordPress / Next.js).
 * Uses the same ProjectCard design and details dialog as the home page grid.
 */
export default function PortfolioGallery() {
  const [active, setActive] = useState<FilterId>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = filters.findIndex((filter) => filter.id === active);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % filters.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + filters.length) % filters.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = filters.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = filters[nextIndex];
    setActive(next.id);
    document.getElementById(`portfolio-tab-${next.id}`)?.focus();
  }

  function openProject(project: Project, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelected(project);
  }

  function closeProject() {
    setSelected(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  const items =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

  const activeLabel =
    filters.find((filter) => filter.id === active)?.label ?? "All Projects";

  return (
    <div className="mt-10 sm:mt-12">
      <div
        className="flex flex-wrap justify-center gap-2.5"
        role="tablist"
        aria-label="Project categories"
        onKeyDown={handleTabKeyDown}
      >
        {filters.map((filter) => {
          const isActive = active === filter.id;
          const count =
            filter.id === "all"
              ? projects.length
              : projects.filter(
                  (project) => project.category === filter.id,
                ).length;

          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              id={`portfolio-tab-${filter.id}`}
              aria-selected={isActive}
              aria-controls="portfolio-grid"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(filter.id)}
              className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs leading-[1.2] font-bold tracking-[0.1em] uppercase transition-all duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/15"
                  : "border-border bg-white text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {filter.label}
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

      <div
        id="portfolio-grid"
        role="tabpanel"
        aria-labelledby={`portfolio-tab-${active}`}
        className="mt-9"
      >
        <h2 className="sr-only">{activeLabel}</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={openProject}
            />
          ))}
        </div>
      </div>

      {selected ? (
        <ProjectDialog project={selected} onClose={closeProject} />
      ) : null}
    </div>
  );
}
