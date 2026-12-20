import Image from "next/image";

const tags = [
  "Bonsai",
  "Terrariums",
  "Indoor Plants",
  "Miniature Landscapes",
  "Nature Art",
];

export default function AboutSaiful() {
  return (
    <section className="about-saiful" aria-labelledby="about-title">
      <div className="about-saiful-media">
        <Image
          src="/images/saiful-hero-banner.jpg"
          alt="Saiful Anik standing in front of a brick wall"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 50vw"
        />
      </div>

      <div className="about-saiful-panel">
        <div className="about-saiful-content">
          <p className="about-saiful-eyebrow">04 / Beyond the screen</p>

          <h1 id="about-title" className="about-saiful-title">
            Creating small
            <br />
            <em>worlds.</em>
          </h1>

          <blockquote className="about-saiful-quote">
            “I enjoy creating small worlds with the same patience and attention
            to detail that I bring to digital experiences.”
          </blockquote>

          <p className="about-saiful-text">
            Nature, bonsai, terrariums, miniature landscapes, and handmade
            creative work are an essential part of how I observe, compose, and
            make.
          </p>

          <ul className="about-saiful-tags" aria-label="Interests">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
