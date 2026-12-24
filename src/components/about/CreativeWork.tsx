import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const creativeWorks = [
  {
    number: "01",
    title: "Bonsai Art",
    category: "LIVING SCULPTURES",
    description:
      "Shaping miniature trees with patience, creativity, and a deep appreciation for nature.",
    image: "/images/creative-work/bonsai.jpg",
    className: "lg:col-span-2",
  },
  {
    number: "02",
    title: "Miniature Landscapes",
    category: "NATURE IN MINIATURE",
    description:
      "Creating tiny natural worlds inspired by mountains, forests, and peaceful landscapes.",
    image: "/images/creative-work/landscape.jpg",
    className: "",
  },
  {
    number: "03",
    title: "Terrariums",
    category: "TINY ECOSYSTEMS",
    description:
      "Designing small green ecosystems that bring a little piece of nature indoors.",
    image: "/images/creative-work/terrarium.jpg",
    className: "",
  },
  {
    number: "04",
    title: "Indoor Green Spaces",
    category: "GREEN LIVING",
    description:
      "Bringing natural elements into everyday spaces through thoughtful indoor plant arrangements.",
    image: "/images/creative-work/indoor-setup.jpg",
    className: "lg:col-span-2",
  },
];

export default function CreativeWork() {
  return (
    <section
      id="creative-work"
      className="relative overflow-hidden bg-[#F3F8F4] py-20 sm:py-24 lg:py-28"
      aria-labelledby="creative-heading"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-5">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-[10px] font-bold tracking-[2px] text-[#E52B35] uppercase sm:text-xs">
              Beyond the Screen · My Creative Side
            </p>

            <h2
              id="creative-heading"
              className="text-4xl leading-tight font-bold tracking-[-1.5px] text-[#202124] sm:text-5xl lg:text-6xl"
            >
              A little world of
              <br />
              <span className="font-display font-normal italic text-[#347653]">
                creativity & nature.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#646B65] sm:text-base">
            Beyond web development, I find inspiration in nature. From miniature
            landscapes to living art, I love creating things that bring
            imagination and nature together.
          </p>
        </div>

        {/* Creative Work Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {creativeWorks.map((work) => (
            <article key={work.number} className={`group ${work.className}`}>
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E5ECE5]">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute top-4 left-4 text-xs font-bold tracking-wider text-white">
                  {work.number} / 04
                </span>

                <span className="absolute right-4 bottom-4 grid size-10 translate-y-2 place-items-center rounded-full bg-white text-[#E52B35] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              {/* Content */}
              <div className="pt-5">
                <p className="mb-2 text-[9px] font-bold tracking-[1.5px] text-[#347653] uppercase">
                  {work.category}
                </p>

                <h3 className="mb-2 text-xl font-bold tracking-tight text-[#202124] transition-colors duration-300 group-hover:text-[#E52B35]">
                  {work.title}
                </h3>

                <p className="max-w-md text-sm leading-6 text-[#646B65]">
                  {work.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#347653]/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#646B65]">
            Creating with nature, learning through every little detail.
          </p>

          <span className="text-xs font-bold tracking-wider text-[#347653]">
            NATURE · ART · CREATIVITY
          </span>
        </div>
      </div>
    </section>
  );
}
