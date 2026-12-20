import {
  ClipboardTextIcon,
  LightbulbFilamentIcon,
  PenNibIcon,
  RocketLaunchIcon,
} from "@phosphor-icons/react/ssr";

const steps = [
  {
    number: "1",
    title: "Understand Your Goals",
    description:
      "We talk through your business, audience and what the website needs to achieve.",
    icon: LightbulbFilamentIcon,
    accent: "bg-highlight",
  },
  {
    number: "2",
    title: "Plan Site Structure",
    description:
      "Sitemap, pages, content and features are mapped out before any design starts.",
    icon: ClipboardTextIcon,
    accent: "bg-brand-forest",
  },
  {
    number: "3",
    title: "Design & Develop",
    description:
      "Your site is built in Elementor — on-brand, easy to manage and responsive on every screen.",
    icon: PenNibIcon,
    accent: "bg-highlight",
  },
  {
    number: "4",
    title: "Launch & Optimize",
    description:
      "After testing and handover, I tune speed, on-page SEO and Core Web Vitals.",
    icon: RocketLaunchIcon,
    accent: "bg-brand-forest",
  },
] as const;

/**
 * Working Process — four-step workflow section.
 *
 * Mirrors the reference design: a faded oversized "Work" word behind the
 * centered eyebrow/heading, followed by four alternating step medallions with
 * a short description underneath. A dashed thread links the medallions on
 * desktop, and the medallions lift gently on hover.
 */
export default function Workingprocess() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-background text-foreground"
      aria-labelledby="process-heading"
    >
      <div className="container mx-auto px-5 py-[clamp(48px,5vw,72px)] sm:px-8 lg:px-5">
        <header className="relative mb-10 flex flex-col items-center text-center sm:mb-11 lg:mb-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[54%] bg-gradient-to-b from-foreground/[0.055] via-foreground/[0.035] to-transparent bg-clip-text font-sans text-[clamp(7rem,15vw,13rem)] leading-none font-extrabold tracking-[-0.06em] text-transparent select-none"
          >
            Work
          </span>

          <div className="relative z-10 flex flex-col items-center">
            <p className="m-0 flex items-center gap-3 text-xs leading-none font-bold tracking-[0.18em] text-highlight uppercase sm:text-[13px]">
              <span aria-hidden="true" className="h-px w-9 bg-highlight" />
              Working Process
            </p>

            <h2
              id="process-heading"
              className="m-0 mt-3 text-[clamp(2rem,1.5rem+1.6vw,2.875rem)] leading-tight font-bold tracking-[-0.03em] text-foreground"
            >
              Our Work <em>Process</em>
            </h2>

            <p className="m-0 mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              A clear four-step path from first conversation to a launch-ready
              WordPress site.
            </p>
          </div>
        </header>

        <div className="relative">
          {/* Dashed thread linking the four step medallions on desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[87px] right-[11.5%] left-[11.5%] hidden border-t-2 border-dashed border-foreground/10 lg:block"
          />

          <ol className="relative m-0 grid list-none grid-cols-1 justify-items-center gap-x-8 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const iconFirst = index % 2 === 0;

              return (
                <li
                  key={step.number}
                  className="group flex w-full flex-col items-center text-center"
                >
                  <div className="relative size-[160px] rounded-full bg-brand-sage shadow-[0_24px_44px_-32px_rgba(17,17,17,0.4)] ring-1 ring-foreground/[0.04] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 lg:size-[176px]">
                    <span
                      className={`absolute flex size-[84px] items-center justify-center rounded-full text-brand-white shadow-[0_18px_30px_-18px_rgba(17,17,17,0.55)] transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:size-[96px] ${step.accent} ${
                        iconFirst
                          ? "top-[20px] left-[18px] lg:top-[22px] lg:left-[20px]"
                          : "right-[18px] bottom-[20px] lg:right-[20px] lg:bottom-[22px]"
                      }`}
                    >
                      <Icon
                        aria-hidden="true"
                        size={44}
                        weight="duotone"
                        className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)]"
                      />
                    </span>

                    <span
                      className={`absolute flex size-[44px] items-center justify-center rounded-full border border-border bg-white text-[22px] leading-none font-medium text-foreground/40 shadow-[0_10px_22px_-14px_rgba(17,17,17,0.45)] lg:size-[50px] lg:text-[26px] ${
                        iconFirst
                          ? "right-[10px] bottom-[16px] lg:right-[12px] lg:bottom-[18px]"
                          : "top-[16px] left-[10px] lg:top-[18px] lg:left-[12px]"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3 className="m-0 mt-5 max-w-[17rem] text-lg leading-snug font-bold tracking-[-0.01em] text-foreground lg:mt-6 lg:text-xl">
                    {step.title}
                  </h3>

                  <p className="m-0 mt-2 max-w-[17rem] text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
