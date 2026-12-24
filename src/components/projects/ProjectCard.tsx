"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
};

/**
 * Project card — screenshot on top, then title with the category badge beside
 * it, summary, tech tags and a full-width "View details" button on a soft
 * green panel.
 *
 * Shared by the six-card Selected Work grid on the home page and the full
 * /portfolio listing.
 */
export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-brand-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border/70 bg-brand-sage">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 bg-brand-green-soft bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--color-brand-green)_12%,transparent),transparent_60%)] p-5">
        <h3 className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-[1.08rem] leading-snug font-bold tracking-[-0.02em] text-foreground">
          <span>{project.title}</span>
          <span className="inline-flex shrink-0 items-center rounded-full border border-highlight/20 bg-highlight px-2 py-0.5 text-[9.5px] leading-[1.5] font-bold tracking-[0.08em] text-highlight-foreground uppercase">
            {project.badge}
          </span>
        </h3>

        <p className="m-0 line-clamp-3 text-[13px] leading-6 text-muted-foreground">
          {project.summary}
        </p>

        <ul
          className="m-0 mt-0.5 flex list-none flex-wrap gap-1.5 p-0"
          aria-label="Tech stack"
        >
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-highlight/20 bg-highlight-soft px-2.5 py-1 text-[10.5px] leading-[1.5] font-semibold tracking-[0.04em] text-highlight-strong"
            >
              {tech}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg border border-primary bg-brand-white/80 px-4 py-2.5 text-[11px] leading-[1.4] font-bold tracking-[0.14em] text-primary uppercase transition-colors duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          aria-haspopup="dialog"
          onClick={(event) => onOpen(project, event.currentTarget)}
        >
          View Details
          <ArrowUpRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
