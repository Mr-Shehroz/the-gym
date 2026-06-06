type IndustryCard = {
  step: string;
  title: string;
  description: string;
  image: string;
};

const steps: IndustryCard[] = [
  {
    step: "STEP 01",
    title: "The 1st Step",
    image: "/images/gym-crowd.jpg",
    description:
      "Get off the couch and come visit a TG to see what all the Hype is about! It is something you truly need to experience. You won't be let down GUARANTEED!",
  },
  {
    step: "STEP 02",
    title: "The Market",
    image: "/images/gym-market.jpg",
    description:
      "Our Model is so unique. Every community deserves a TG. The world is your playground!",
  },
  {
    step: "STEP 03",
    title: "The Empire",
    image: "/images/gym-empire.jpg",
    description:
      "In Business for yourself but not by yourself. Over 40 years in the making, we have the sauce that will make you and your business the staple of influence within your community!",
  },
];

export default function TakeBackSection() {
  return (
    <section id="business" className="bg-black py-24 md:py-32 relative overflow-hidden">
      {/* Diagonal yellow accent bar top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-px bg-yellow-500" />
            <span className="text-yellow-500 text-xs font-bold tracking-[0.4em] uppercase">
              The Opportunity
            </span>
            <div className="w-12 h-px bg-yellow-500" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white uppercase leading-none">
            Take back{" "}
            <span className="text-yellow-500 [text-shadow:0_0_40px_rgba(234,179,8,0.4)]">
              the industry
            </span>
          </h2>
        </div>

        {/* 3-column cards */}
        <div className="grid md:grid-cols-3 gap-0 border border-white/5">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`group relative flex flex-col overflow-hidden transition-all duration-500 hover:z-10 ${
                i !== steps.length - 1 ? "md:border-r border-white/5" : ""
              }`}
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover brightness-60 group-hover:brightness-75 group-hover:scale-105 transition-all duration-700"
                />
                {/* Step badge */}
                <div className="absolute top-4 left-4 bg-yellow-500 px-3 py-1">
                  <span className="text-black font-black text-xs tracking-widest">
                    {step.step}
                  </span>
                </div>
                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent" />
              </div>

              {/* Content */}
              <div className="flex-1 bg-black p-7 border-t border-yellow-500/10 group-hover:border-yellow-500/40 transition-colors duration-500">
                <h3 className="text-white font-black text-xl uppercase tracking-wide mb-1 group-hover:text-yellow-500 transition-colors duration-300">
                  {step.title}
                </h3>
                <div className="w-8 h-0.5 bg-yellow-500/40 mb-4 group-hover:w-16 group-hover:bg-yellow-500 transition-all duration-500" />
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tagline strip */}
        <div className="mt-12 border border-yellow-500/20 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            <span className="text-white font-bold">40+ years</span> of
            experience in the fitness industry —{" "}
            <span className="text-yellow-500 font-bold">
              Your success is our legacy.
            </span>
          </p>
          <a
            href="#franchise"
            className="shrink-0 border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black font-black text-xs tracking-widest uppercase px-8 py-3 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Start Your Journey →
          </a>
        </div>
      </div>
    </section>
  );
}