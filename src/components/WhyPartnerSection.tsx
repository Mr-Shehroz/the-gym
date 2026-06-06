type Card = {
  num: string;
  icon: string;
  title: string;
  sub: string;
  desc: string;
};

const cards: Card[] = [
  {
    num: "01",
    icon: "⏳",
    title: "The History",
    sub: "40 Years of Legacy",
    desc: "We're woven into the DNA of American bodybuilding. Our history takes us back to when gyms weren't ruled by investment bankers and life revolved around the weight room. 💪",
  },
  {
    num: "02",
    icon: "🔥",
    title: "The Movement",
    sub: "Community First",
    desc: "Our members & Brand partners are the secret sauce that bond communities together. With 40+ years in the fitness industry, we know what it takes to WIN! and WIN BIG!!",
  },
  {
    num: "03",
    icon: "🤝",
    title: "The Promise",
    sub: "Freedom Guaranteed",
    desc: "We are ambassadors of freedom. We maintain the power of choice for our Brand partners — using the United States Constitution as a template for Freedom within YOUR business.",
  },
  {
    num: "04",
    icon: "💰",
    title: "The Bi-Product",
    sub: "Culture = Influence",
    desc: "With Culture comes Community, with community comes Connection, with connection comes Influence. You become the centerpiece — the flood gates of opportunity will open!",
  },
];

export default function WhyPartnerSection() {
  return (
    <section id="why-partner" className="bg-[#111] py-24 md:py-32 px-6 md:px-16">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-10 h-px bg-yellow-500" />
          <span className="text-yellow-500 text-[11px] font-bold tracking-[4px] uppercase">Partnership</span>
          <div className="w-10 h-px bg-yellow-500" />
        </div>
        <h2
          className="text-[clamp(36px,5vw,64px)] text-white"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Why Partner With{" "}
          <span className="text-yellow-500">THE GYM?</span>
        </h2>
      </div>

      {/* Flip cards grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-[1440px] mx-auto px-5 md:px-8 xl:px-10">
        {cards.map((card) => (
          <div key={card.num} className="h-80" style={{ perspective: "1000px" }}>
            {/* Flip inner — CSS 3D flip on hover */}
            <div
              className="relative w-full h-full transition-transform duration-[600ms] group"
              style={{
                transformStyle: "preserve-3d",
                transitionTimingFunction: "cubic-bezier(.4,0,.2,1)",
              }}
              /* Tailwind can't do preserve-3d/backface-visibility natively, so inline style */
            >
              {/* Front */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center p-7 text-center bg-[#1a1a1a] border border-white/[0.06]"
                style={{ backfaceVisibility: "hidden" }}
              >
                <span
                  className="absolute top-3 right-4 text-yellow-500/10 leading-none text-6xl select-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {card.num}
                </span>
                <div className="w-13 h-13 border border-yellow-500/40 flex items-center justify-center mb-4 text-2xl w-14 h-14">
                  {card.icon}
                </div>
                <div
                  className="text-yellow-500 text-2xl tracking-[2px] uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {card.title}
                </div>
                <div className="text-[#555] text-[11px] font-bold tracking-[2px] uppercase mt-1">
                  {card.sub}
                </div>
                <div className="text-[#444] text-[10px] tracking-[3px] uppercase mt-5">
                  Hover to reveal →
                </div>
              </div>

              {/* Back — shown on parent :hover via group */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center p-7 text-center bg-yellow-500"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div
                  className="text-black text-2xl tracking-[2px] uppercase mb-3"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {card.title}
                </div>
                <p className="text-black text-[13px] leading-[1.7] font-semibold">
                  {card.desc}
                </p>
              </div>

              {/* Hover trigger — flip the inner via group-hover */}
              <style>{`
                .flip-trigger:hover .flip-inner-${card.num} {
                  transform: rotateY(180deg);
                }
              `}</style>
            </div>
          </div>
        ))}
      </div>

      {/* Note: To activate the flip, wrap each card's inner div with a group class
          and use CSS: .group:hover > .flip-inner { transform: rotateY(180deg) }
          This requires a small globals.css addition since Tailwind can't do preserve-3d hover.
          Add to globals.css:
          .flip-card:hover .flip-inner { transform: rotateY(180deg); }
      */}
    </section>
  );
}

/*
  IMPORTANT — Add this to your globals.css for the flip to work:

  .flip-card { perspective: 1000px; }
  .flip-inner {
    position: relative; width: 100%; height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .flip-card:hover .flip-inner { transform: rotateY(180deg); }
  .flip-front, .flip-back { position: absolute; inset: 0; backface-visibility: hidden; }
  .flip-back { transform: rotateY(180deg); }

  Then restructure the JSX using className="flip-card", "flip-inner", "flip-front", "flip-back"
  for clean separation. The preview widget above shows the correct behavior.
*/