const stats = [
  { value: "2", label: ["Years of", "Experience"] },
  { value: "03", label: ["Featured", "Projects"] },
  { value: "15+", label: ["Skills &", "Tools"] },
  { value: "3.44", label: ["CGPA", "BSc in EEE"] },
] as const;

export default function Stats() {
  return (
    <section
      className="border-y border-[#347653]/10 bg-[#F3F8F4]"
      aria-labelledby="stats-heading"
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-5">
        <h2 id="stats-heading" className="sr-only">
          Education, skills and experience at a glance
        </h2>

        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <li
              key={stat.value}
              className={`group relative flex items-center gap-4 py-8 sm:gap-5 sm:py-10 lg:justify-center lg:py-12 ${
                index !== 0
                  ? "border-l border-[#347653]/15 pl-5 sm:pl-8"
                  : "pl-0"
              } ${index === 0 ? "lg:pl-0" : ""} ${
                index === 2 || index === 3
                  ? "border-t border-[#347653]/15 lg:border-t-0"
                  : ""
              }`}
            >
              <span className="h-10 w-1 shrink-0 rounded-full bg-[#E52B35] transition-all duration-300 group-hover:h-14" />

              <div className="min-w-0">
                <span className="block font-sans text-3xl font-extrabold tracking-tight text-[#202124] transition-colors duration-300 group-hover:text-[#E52B35] sm:text-4xl lg:text-[42px]">
                  {stat.value}
                </span>

                <span className="mt-1.5 block font-sans text-xs font-medium leading-relaxed tracking-wide text-gray-600 sm:text-sm">
                  {stat.label.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
