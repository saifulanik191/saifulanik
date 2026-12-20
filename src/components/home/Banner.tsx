import Image from "next/image";

export default function Banner() {
  return (
    <section
      className="container mx-auto px-5 py-16 sm:px-8 sm:py-20 lg:px-5 lg:py-24"
      aria-labelledby="hero-title"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Hero Content */}
        <div className="relative">
          <p className="mb-6 text-[10px] font-bold tracking-[2px] text-primary uppercase sm:text-xs">
            WordPress Website Designer · Dhaka, BD
          </p>

          <h1
            id="hero-title"
            className="max-w-2xl text-4xl leading-[1.12] font-bold tracking-[-2px] text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Web experiences
            <br />
            <span className="font-display font-normal italic">
              with a clear reason
            </span>
            <br />
            to exist.
          </h1>

          <p className="mt-8 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            I design and develop WordPress websites that make complex services
            easier to understand, products easier to find, and the next step
            obvious.
          </p>

          {/* Hero Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#work"
              className="inline-flex items-center gap-8 bg-primary px-6 py-4 text-xs font-bold text-primary-foreground transition-all duration-300 hover:bg-primary/90"
            >
              Explore selected work
              <span className="text-lg">↓</span>
            </a>

            <a
              href="/saiful-islam-resume.pdf"
              download
              className="group inline-flex items-center gap-2 border-b border-foreground pb-2 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Download CV
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* Portrait */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
            <Image
              src="/images/saiful-hero-banner.jpg"
              alt="Saiful Anik, WordPress Website Designer and Developer"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover object-center"
            />
          </div>

          {/* Circular Badge */}
          <div className="absolute -top-5 -right-4 grid size-20 place-items-center rounded-full border border-border bg-background shadow-sm sm:-right-5 sm:size-24">
            <span className="font-display text-2xl italic text-primary">
              SA
            </span>
          </div>

          {/* Vertical Label */}
          <p className="absolute top-1/2 -left-10 hidden -translate-y-1/2 -rotate-90 text-[9px] font-bold tracking-[2px] text-foreground uppercase xl:block">
            Design · Build · Refine
          </p>

          {/* Hero Note */}
          <div className="absolute -bottom-4 -left-4 flex flex-col gap-2 bg-primary px-5 py-4 text-primary-foreground sm:-left-8 sm:px-7 sm:py-5">
            <strong className="text-[10px] tracking-wider">01 / 03</strong>

            <span className="text-xs leading-5 font-medium">
              Built around
              <br />
              real-world use
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
