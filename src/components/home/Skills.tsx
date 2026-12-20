"use client";

import { useState, type KeyboardEvent } from "react";

import { TechIcon, type TechIconName } from "./TechIcons";

/**
 * Skills & Expertise section — interactive tech-stack tabs.
 *
 * Categories and tools follow the stack Saiful works with: WordPress builds
 * (Elementor, WooCommerce, HTML, CSS, PHP), frontend (HTML, CSS, Tailwind,
 * JavaScript, TypeScript, React, Next.js), backend (Next.js, Node.js, Express,
 * TypeScript, JWT), databases (MongoDB, MySQL), tools (VS Code, Git, GitHub,
 * Figma, Canva) and AI skills (ChatGPT / Codex, Claude, Lovable, Vercel).
 *
 * Every tab panel is rendered in the DOM (inactive ones use `hidden`) so the
 * full skill list stays crawlable and accessible.
 */
type CategoryId =
  | "wordpress"
  | "frontend"
  | "backend"
  | "database"
  | "tools"
  | "ai";

type Tech = {
  name: string;
  icon: TechIconName;
};

type SkillCategory = {
  id: CategoryId;
  label: string;
  items: readonly Tech[];
};

const categories: readonly SkillCategory[] = [
  {
    id: "wordpress",
    label: "WordPress",
    items: [
      { name: "WordPress", icon: "wordpress" },
      { name: "Elementor", icon: "elementor" },
      { name: "WooCommerce", icon: "woocommerce" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "PHP", icon: "php" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Next.js", icon: "nextdotjs" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express.js", icon: "express" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JWT", icon: "jsonwebtokens" },
    ],
  },
  {
    id: "database",
    label: "Database",
    items: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL", icon: "mysql" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "VS Code", icon: "visualstudiocode" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Figma", icon: "figma" },
      { name: "Canva", icon: "canva" },
    ],
  },
  {
    id: "ai",
    label: "AI Skill",
    items: [
      { name: "ChatGPT / Codex", icon: "openai" },
      { name: "Claude", icon: "claude" },
      { name: "Lovable", icon: "lovable" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState<CategoryId>("wordpress");

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = categories.findIndex(
      (category) => category.id === active,
    );
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % categories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = categories[nextIndex];
    setActive(next.id);
    document.getElementById(`skills-tab-${next.id}`)?.focus();
  }

  return (
    <section id="skills" className="skills" aria-labelledby="skills-heading">
      <div className="container mx-auto px-5 skills-inner sm:px-8 lg:px-5">
        <header className="skills-header">
          <p className="skills-eyebrow">Tech Stack</p>
          <h2 id="skills-heading" className="skills-title">
            Technologies I <em>Know</em>
          </h2>
          <p className="skills-intro">
            The tools I use to design, build and ship fast, findable websites —
            from WordPress and WooCommerce to the MERN stack and AI-assisted
            workflows.
          </p>
        </header>

        <div
          className="skills-tabs"
          role="tablist"
          aria-label="Skill categories"
          onKeyDown={handleTabKeyDown}
        >
          {categories.map((category) => {
            const isActive = active === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`skills-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`skills-panel-${category.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`skills-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActive(category.id)}
              >
                <span className="skills-tab-mark" aria-hidden="true" />
                {category.label}
              </button>
            );
          })}
        </div>

        {categories.map((category) => (
          <div
            key={category.id}
            id={`skills-panel-${category.id}`}
            role="tabpanel"
            aria-labelledby={`skills-tab-${category.id}`}
            hidden={active !== category.id}
            className="skills-panel"
          >
            <h3 className="sr-only">{category.label} technologies</h3>
            <ul className="skills-tech-grid">
              {category.items.map((item) => (
                <li key={item.name} className="skills-tech-card">
                  <span className="skills-tech-icon" aria-hidden="true">
                    <TechIcon
                      name={item.icon}
                      className="skills-tech-icon-svg"
                    />
                  </span>
                  <span className="skills-tech-name">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
