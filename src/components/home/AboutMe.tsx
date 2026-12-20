import Image from "next/image";

/** Points taken from the CV (skills and recent projects). */
const highlights = [
  "Business, e-commerce & vehicle marketplace websites",
  "Elementor Pro, WooCommerce & Figma-to-WordPress builds",
  "Speed optimization, Core Web Vitals & on-page SEO",
];

export default function AboutMe() {
  return (
    <section id="about" className="about-me" aria-labelledby="about-heading">
      <div className="container mx-auto px-5 about-me-inner sm:px-8 lg:px-5">
        <div className="about-me-media">
          <div className="about-me-portrait">
            <Image
              src="/images/saiful-hero-banner.jpg"
              alt="Saiful Anik, WordPress website designer and developer in Dhaka, Bangladesh"
              fill
              sizes="(max-width: 1023px) 80vw, 420px"
            />
          </div>
          <p className="about-me-badge">2 Years Experience</p>
        </div>

        <div className="about-me-content">
          <p className="about-me-eyebrow">About Me</p>

          <div className="about-me-heading">
            <h2 id="about-heading" className="about-me-title">
              I am more than just a
              <br />
              <span className="about-me-title-accent">
                WordPress developer.
              </span>
            </h2>
          </div>

          <p className="about-me-text">
            I&apos;m Saiful Anik, a WordPress website designer and developer
            based in Dhaka, Bangladesh. I design and build responsive business
            and WooCommerce websites with Elementor Pro, HTML5, CSS3 and
            JavaScript — from the first layout to launch and client revisions.
          </p>

          <ul className="about-me-list">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <a className="about-me-button" href="#work">
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}
