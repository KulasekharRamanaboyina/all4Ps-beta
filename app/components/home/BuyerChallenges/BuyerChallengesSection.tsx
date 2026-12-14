
const challenges = [
  {
    number: "01",
    title: "Complex Products",
    description: "Explaining technical solutions clearly.",
  },
  {
    number: "02",
    title: "Unclear Differentiation",
    description: "Standing out in competitive markets.",
  },
  {
    number: "03",
    title: "Long Buying Cycles",
    description: "Reaching multiple decision-makers.",
  },
  {
    number: "04",
    title: "Low Market Visibility",
    description: "Reaching relevant B2B accounts.",
  },
  {
    number: "05",
    title: "Market Expansion",
    description: "Supporting new-market entry and growth plans.",
  },
];

export default function BuyerChallengesSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0712] py-16 sm:py-20 lg:py-24 text-white">

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(128,0,128,0.14),transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-purple">
            BUYER CHALLENGES
          </p>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Complex B2B Challenges Need{" "}
            <span className="bg-gradient-to-r from-brand-purple to-fuchsia-400 bg-clip-text text-transparent">
              Focused Marketing.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-300 sm:text-base">
            From explaining technical value to reaching the right buying
            teams, all4Ps helps established B2B companies connect market
            strategy with practical marketing execution.
          </p>

        </div>

        {/* Buyer Challenge Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">

          {challenges.map((challenge) => (
            <div
              key={challenge.number}
              className="group relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-purple/50 hover:shadow-[0_8px_30px_rgba(128,0,128,0.12)]"
            >

              {/* Purple Gradient Top Accent */}
              <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-brand-purple via-fuchsia-500 to-purple-400 opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Number */}
              <span className="text-3xl font-bold text-brand-purple/70 transition-all duration-300 group-hover:text-fuchsia-400 group-hover:drop-shadow-[0_0_10px_rgba(192,38,211,0.45)]">
                {challenge.number}
              </span>

              {/* Title */}
              <h3 className="mt-6 text-lg font-bold leading-snug text-white">
                {challenge.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-6 text-gray-400">
                {challenge.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
