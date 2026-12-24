import Image from "next/image";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/saifulanik191",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
  },
];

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
            Website Designer and Developer · Dhaka, BD
          </p>

          <h1
            id="hero-title"
            className="max-w-4xl text-4xl leading-[1.12] font-bold tracking-[-2px] text-foreground sm:text-5xl lg:text-6xl xl:text-[68px]"
          >
            Designer & developer
            <br />
            <span className="font-display font-normal italic">
              with a clear reason
            </span>
            <br />
            to exist.
          </h1>

          <p className="mt-8 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            Build modern WordPress websites and web applications using React and
            Next.js, combining frontend design with backend functionality to
            solve real-world business problems.
          </p>

          {/* Hero Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#work"
              className="inline-flex items-center gap-8 bg-primary px-6 py-4 text-xs font-bold text-primary-foreground transition-all duration-300 hover:bg-primary/90"
            >
              Explore My Work
              <span className="text-lg ">↓</span>
            </a>

            <a
              href="/saiful-islam-resume.pdf"
              download
              className="group inline-flex items-center gap-2 border-b border-foreground pb-2 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Download CV
              <span className=" text-red-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </div>

          {/* Social Media Links */}
          <div className="mt-7 flex items-center gap-4">
            {/* <span className="text-[12px] font-bold tracking-[1.5px] text-[#000000] uppercase">
              Follow
            </span> */}

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex size-8 items-center justify-center border border-border text-[#447A60] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon size={14} />
                </a>
              );
            })}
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
          <p className="absolute top-1/2 -left-30 hidden -translate-y-1/2 -rotate-90 text-[10px] font-bold tracking-[2px] text-red-600 uppercase xl:block">
            Design · Build · Refine
          </p>

          {/* Hero Note */}
          <div className="absolute -bottom-4 -left-4 flex flex-col gap-2 bg-primary px-5 py-4 text-primary-foreground sm:-left-8 sm:px-7 sm:py-5">
            <strong className="text-[10px] tracking-wider">01 / 02</strong>

            <span className="text-xs leading-5 font-medium">
              - Design · Build · Refine
              <br />- Find · Think · Solve
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
