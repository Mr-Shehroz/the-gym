type PartnerCard = {
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
};

const cards: PartnerCard[] = [
  {
    label: "01",
    title: "The History",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <circle cx="20" cy="20" r="18" stroke="#EAB308" strokeWidth="1.5" />
        <path d="M14 20c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 14v6l3 3" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="2" fill="#EAB308"/>
      </svg>
    ),
    description:
      "The TG brand is different. We are woven into the DNA of American bodybuilding. Our history takes us back to a time when gyms weren't ruled by investment bankers and life revolved around the weight room. 💪",
  },
  {
    label: "02",
    title: "The Movement",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <circle cx="20" cy="20" r="18" stroke="#EAB308" strokeWidth="1.5" />
        <path d="M12 28c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="20" cy="16" r="4" stroke="#EAB308" strokeWidth="1.5"/>
        <path d="M26 22l4-2M14 22l-4-2" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    description:
      "Our members & Brand partners are the secret sauce that bond our communities together! With over 40 years of experience in the fitness industry, we know what it takes to WIN! and WIN BIG!!",
  },
  {
    label: "03",
    title: "The Promise",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <rect x="8" y="10" width="24" height="20" rx="2" stroke="#EAB308" strokeWidth="1.5"/>
        <path d="M13 20l4 4 10-8" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    description:
      "We are ambassadors of freedom. We believe in maintaining the power of choice for our Brand partners. We use the United States Constitution as a template for Freedom within YOUR business.",
  },
  {
    label: "04",
    title: "The Bi-Product",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <circle cx="20" cy="20" r="18" stroke="#EAB308" strokeWidth="1.5"/>
        <path d="M20 10v4M20 26v4M10 20h4M26 20h4" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="5" stroke="#EAB308" strokeWidth="1.5"/>
        <path d="M15 15l3 3M22 22l3 3M25 15l-3 3M13 22l3 3" stroke="#EAB308" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
      </svg>
    ),
    description:
      "With Culture comes Community, with community comes Connection, with connection comes Influence. You will become the centerpiece for your community, and with that the flood gates of opportunity will open!",
  },
];

export default function WhyPartnerSection() {
  return (
    <section
      id="revolution"
      className="bg-zinc-950 py-24 md:py-32 relative overflow-hidden"
    >
      {/* Diagonal background strip */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_80px,rgba(234,179,8,0.015)_80px,rgba(234,179,8,0.015)_81px)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-px bg-yellow-500" />
            <span className="text-yellow-500 text-xs font-bold tracking-[0.4em] uppercase">
              Partnership
            </span>
            <div className="w-12 h-px bg-yellow-500" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase leading-tight">
            Why should I partner{" "}
            <span className="text-yellow-500 [text-shadow:0_0_30px_rgba(234,179,8,0.3)]">
              with THE GYM?
            </span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group relative bg-black border border-white/5 hover:border-yellow-500/40 p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(234,179,8,0.1)]"
            >
              {/* Number accent */}
              <span className="absolute top-6 right-6 text-yellow-500/10 font-black text-6xl leading-none group-hover:text-yellow-500/20 transition-colors duration-500 select-none">
                {card.label}
              </span>

              {/* Icon */}
              <div className="mb-5 p-3 border border-yellow-500/20 inline-flex group-hover:border-yellow-500/60 transition-colors duration-300">
                {card.icon}
              </div>

              {/* Title */}
              <h3 className="text-yellow-500 font-black text-xl uppercase tracking-wide mb-3">
                {card.title}
              </h3>

              {/* Divider */}
              <div className="w-10 h-0.5 bg-yellow-500/40 mb-4 group-hover:w-20 group-hover:bg-yellow-500 transition-all duration-500" />

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <a
            href="#franchise"
            className="inline-flex items-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-black font-black text-sm tracking-widest uppercase px-10 py-4 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Contact Us Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}