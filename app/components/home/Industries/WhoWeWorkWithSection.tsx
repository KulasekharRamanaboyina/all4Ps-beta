
export default function WhoWeWorkWithSection() {
  const focusAreas = [
    {
      label: "PRIMARY FOCUS",
      title: "Robotics & Industrial Automation",
      description:
        "Businesses building robotics, automation and advanced industrial solutions.",
    },
    {
      label: "SECONDARY FOCUS",
      title: "Manufacturing & Engineering",
      description:
        "Established companies with complex products and specialised engineering capabilities.",
    },
    {
      label: "SELECTIVE FOCUS",
      title: "B2B SaaS & Technology",
      description:
        "Technology firms selling specialised solutions to business buyers.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0B0712] py-16 sm:py-20 lg:py-24 text-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(128,0,128,0.16),transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-purple">
            WHO WE WORK WITH
          </p>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            B2B Marketing Built for{" "}
            <span className="bg-gradient-to-r from-brand-purple to-fuchsia-400 bg-clip-text text-transparent">
              Complex Products and Buying Teams.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-300 sm:text-base">
            We work primarily with robotics and industrial automation
            businesses, support established manufacturing and engineering
            companies, and selectively partner with B2B SaaS and technology
            firms selling complex solutions.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {focusAreas.map((area) => (
            <div
              key={area.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0712] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/40"
            >
              {/* Purple gradient top border */}
              <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-brand-purple via-fuchsia-500 to-purple-400" />

              <span className="text-xs font-bold tracking-[0.15em] text-fuchsia-400">
                {area.label}
              </span>

              <h3 className="mt-5 text-xl font-bold leading-snug text-white sm:text-2xl">
                {area.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
