import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const education = [
  {
    title: "BSc in Electrical & Electronic Engineering",
    detail:
      "Green University of Bangladesh · 2019–2023 · CGPA 3.44 / 4.00 · Dean's Award / Dean's Honors List",
  },
  {
    title: "Complete WordPress & E-commerce Development",
    detail: "CodeManBD — Certification",
  },
  {
    title: "WordPress Malware Removal",
    detail: "Udemy — Certification",
  },
];

const experience = [
  {
    title: "Jan 2025 — Present",
    detail:
      "WordPress Web Designer — Devwings LLC · Project Basis. Designing and developing WordPress websites, implementing layouts, customizing websites and ensuring responsive experiences across devices.",
  },
  {
    title: "Selected Projects",
    detail:
      "Brandstad Consulting UK · Smiley Foods and Stores · Motorflog — WordPress business, e-commerce and vehicle marketplace websites.",
  },
];

const technicalSkills = [
  { label: "WordPress Development", level: 95 },
  { label: "Elementor Pro", level: 92 },
  { label: "WooCommerce", level: 85 },
  { label: "Speed & On-Page SEO", level: 80 },
] as const;

/* Shared Tailwind recipes for the sticky cards */
const cardBase =
  "relative p-[clamp(24px,3.2vw,42px)] min-[900px]:sticky min-[900px]:top-[100px] before:absolute before:-left-[10px] before:top-[clamp(18px,2vw,26px)] before:h-[clamp(52px,5.2vw,68px)] before:w-[10px] before:content-['']";

const cardTitleClass =
  "m-0 font-display text-[clamp(1.65rem,1.3rem_+_0.8vw,2.15rem)] leading-[1.12] font-normal tracking-[-0.01em] text-inherit";

const stripesClass =
  "mt-4 mb-[22px] h-[14px] bg-[repeating-linear-gradient(118deg,currentColor_0_8px,transparent_8px_18px)]";

const lightCardClass =
  "bg-brand-white text-foreground shadow-[0_26px_54px_-40px_color-mix(in_srgb,var(--color-brand-black)_50%,transparent)] before:bg-highlight";

const entryTitleClass =
  "m-0 font-sans text-[clamp(0.95rem,0.9rem_+_0.18vw,1.06rem)] leading-[1.35] font-bold tracking-[-0.005em] text-inherit";

const entryClass =
  "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-[14px] border-b pb-[18px]";

/**
 * Resume section — sticky editorial intro on the left and three stacking
 * cards on the right (Education & Certification, Professional Experience,
 * Technical Skill). On desktop the right cards are sticky at the same top
 * offset with increasing z-index, so each card slides over and wraps the
 * previous one while scrolling.
 */
export default function Education() {
  return (
    <section
      id="resume"
      className="relative isolate scroll-mt-20 bg-brand-sage text-foreground before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:z-0 before:h-[min(440px,70vh)] before:w-[min(560px,70vw)] before:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-brand-black)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-brand-black)_5%,transparent)_1px,transparent_1px)] before:[background-size:46px_46px] before:content-[''] before:[-webkit-mask-image:linear-gradient(to_top_right,#000_12%,transparent_78%)] before:[mask-image:linear-gradient(to_top_right,#000_12%,transparent_78%)]"
      aria-labelledby="resume-heading"
    >
      <div className="container relative z-[1] mx-auto px-5 py-[clamp(72px,9vw,124px)] sm:px-8 lg:px-5">
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[clamp(28px,4vw,44px)] min-[900px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[900px]:gap-[clamp(40px,5vw,76px)]">
          {/* Sticky intro + portrait */}
          <div className="min-w-0 min-[900px]:sticky min-[900px]:top-[100px] min-[900px]:self-start">
            <p className="mt-0 mb-[14px] text-[11px] leading-[1.4] font-bold tracking-[0.18em] text-highlight uppercase">
              My Resume
            </p>

            <h2
              id="resume-heading"
              className="m-0 max-w-[12em] font-display text-[clamp(2.25rem,1.5rem_+_2.6vw,3.75rem)] leading-[1.06] font-normal tracking-[-0.015em] text-foreground"
            >
              Inspired Designs,
              <br />
              Exceptional Results.
            </h2>

            <div className="relative mt-[clamp(26px,3.2vw,38px)] w-full max-w-[440px] after:absolute after:-right-[10px] after:bottom-[clamp(40px,5vw,68px)] after:h-[clamp(52px,5.2vw,68px)] after:w-[10px] after:bg-[color-mix(in_srgb,var(--highlight)_84%,transparent)] after:content-['']">
              <div className="relative h-[clamp(320px,36vw,500px)] w-full overflow-hidden bg-brand-forest">
                <Image
                  src="/images/man-working-at-home-office-back-view-768x512.jpg"
                  alt="Person working at a desk in a home office, seen from behind"
                  fill
                  sizes="(max-width: 899px) 92vw, 38vw"
                  className="object-cover object-center grayscale contrast-[1.12] brightness-[0.96]"
                />
              </div>
            </div>
          </div>

          {/* Stacking cards */}
          <div className="flex min-w-0 flex-col gap-[clamp(18px,2.2vw,26px)]">
            <article
              className={`${cardBase} min-[900px]:z-[1] ${lightCardClass}`}
              aria-labelledby="resume-education-title"
            >
              <h3 id="resume-education-title" className={cardTitleClass}>
                Education &amp; Certification
              </h3>
              <div
                className={`${stripesClass} text-[color-mix(in_srgb,var(--color-brand-black)_10%,transparent)]`}
                aria-hidden="true"
              />

              <div className="flex flex-col gap-[18px]">
                {education.map((item) => (
                  <div
                    key={item.title}
                    className={`${entryClass} border-[color-mix(in_srgb,var(--color-brand-black)_55%,transparent)]`}
                  >
                    <div>
                      <h4 className={entryTitleClass}>{item.title}</h4>
                      <p className="mt-[5px] mb-0 text-[12.5px] leading-[1.65] text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-px shrink-0 text-highlight"
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </article>

            <article
              className={`${cardBase} min-[900px]:z-[2] bg-brand-forest text-brand-white shadow-[0_28px_56px_-38px_color-mix(in_srgb,var(--color-brand-black)_70%,transparent)] before:bg-brand-red-light`}
              aria-labelledby="resume-experience-title"
            >
              <h3 id="resume-experience-title" className={cardTitleClass}>
                Professional Experience
              </h3>
              <div
                className={`${stripesClass} text-[rgb(255_255_255_/_0.14)]`}
                aria-hidden="true"
              />

              <div className="flex flex-col gap-[18px]">
                {experience.map((item) => (
                  <div
                    key={item.title}
                    className={`${entryClass} border-[rgb(255_255_255_/_0.22)]`}
                  >
                    <div>
                      <h4 className={entryTitleClass}>{item.title}</h4>
                      <p className="mt-[5px] mb-0 text-[12.5px] leading-[1.65] text-brand-forest-muted">
                        {item.detail}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-px shrink-0 text-brand-red-light"
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </article>

            <article
              className={`${cardBase} min-[900px]:z-[3] ${lightCardClass}`}
              aria-labelledby="resume-skills-title"
            >
              <h3 id="resume-skills-title" className={cardTitleClass}>
                Technical Skill
              </h3>
              <div
                className={`${stripesClass} text-[color-mix(in_srgb,var(--color-brand-black)_10%,transparent)]`}
                aria-hidden="true"
              />

              <p className="mt-0 mb-6 text-[12.5px] leading-[1.7] text-muted-foreground">
                My day-to-day toolkit for WordPress design and development —
                from Elementor and WooCommerce builds to speed optimization and
                on-page SEO, while expanding into the MERN stack.
              </p>

              <ul className="m-0 grid list-none gap-[18px] p-0">
                {technicalSkills.map((skill) => (
                  <li key={skill.label} className="grid gap-[7px]">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[10.5px] leading-[1.4] font-bold tracking-[0.08em] text-foreground uppercase">
                        {skill.label}
                      </span>
                      <span className="text-[11px] leading-[1.4] font-bold text-highlight tabular-nums">
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      className="h-[6px] overflow-hidden bg-[color-mix(in_srgb,var(--color-brand-black)_9%,transparent)]"
                      role="progressbar"
                      aria-label={skill.label}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <span
                        className="block h-full bg-highlight"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
