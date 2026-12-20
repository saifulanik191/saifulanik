import type { Metadata } from "next";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: {
    absolute: "Portfolio | Saiful Anik - WordPress & Next.js Projects",
  },
  description:
    "Browse Saiful Anik's portfolio of WordPress, WooCommerce and Next.js projects — business websites, e-commerce stores and full-stack web applications.",
  path: "/portfolio",
  keywords: [
    "Saiful Anik portfolio",
    "WordPress developer portfolio",
    "WooCommerce website examples",
    "Next.js developer projects",
    "Elementor Pro projects",
    "WordPress website designer Bangladesh",
  ],
});

export default function PortfolioPage() {
  return (
    <main className="bg-background text-foreground">
      <section
        className="container mx-auto px-5 py-[clamp(56px,6.5vw,88px)] sm:px-8 lg:px-5"
        aria-labelledby="portfolio-heading"
      >
        <header className="flex flex-col items-center text-center">
          <p className="relative m-0 mb-5 inline-flex items-center rounded-full border border-highlight/40 bg-white px-4.5 py-1.5 text-[11px] leading-[1.4] font-bold tracking-[0.16em] text-highlight-strong uppercase before:absolute before:top-1/2 before:right-[calc(100%_+_12px)] before:h-px before:w-[clamp(20px,6vw,72px)] before:-translate-y-1/2 before:bg-highlight/40 before:content-[''] after:absolute after:top-1/2 after:left-[calc(100%_+_12px)] after:h-px after:w-[clamp(20px,6vw,72px)] after:-translate-y-1/2 after:bg-highlight/40 after:content-['']">
            Portfolio
          </p>

          <h1
            id="portfolio-heading"
            className="m-0 max-w-[820px] text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.035em] text-balance text-foreground"
          >
            All projects, built with{" "}
            <em className="font-display text-[1.08em] font-normal italic tracking-[-0.01em] text-highlight">
              purpose
            </em>
          </h1>

          <p className="m-0 mt-4.5 max-w-[680px] text-[clamp(0.9375rem,2.2vw,1.0625rem)] leading-[1.75] text-muted-foreground">
            Business websites, WooCommerce stores and full-stack web
            applications — explore every project I have designed and developed
            with WordPress and Next.js.
          </p>
        </header>

        <PortfolioGallery />
      </section>
    </main>
  );
}
