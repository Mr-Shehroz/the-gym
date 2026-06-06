export default function AboutSection() {
  return (
    <section id="about" className="bg-[#080808] py-24 md:py-32">
      <div className="max-w-[1440px] px-6 px-5 md:px-8 xl:px-10 mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* Left — copy */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-px bg-yellow-500" />
            <span className="text-yellow-500 text-[11px] font-bold tracking-[4px] uppercase">Est. 1985</span>
          </div>

          <h2
            className="text-[clamp(40px,5vw,68px)] leading-[1] text-white mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            A Cut The Fat<br />
            <span className="italic text-yellow-500">NO FLUFF</span><br />
            Culture Driven<br />
            Concept.
          </h2>

          <p className="text-[#888] text-[15px] leading-[1.8] mb-4">
            THE GYM is among the fastest-growing fitness brands in the United States.
            Currently, THE GYM has <strong className="text-white">nine locations</strong>. Our
            foundation is focused on three basic principles:{" "}
            <strong className="text-yellow-500">Mental Health, Physical Health</strong>, and the
            idea that everyone has{" "}
            <strong className="text-yellow-500">Freedom of Choice</strong>.
          </p>
          <p className="text-[#888] text-[15px] leading-[1.8] mb-8">
            At THE GYM, we believe the best way to achieve mental and physical health is
            through the freedom of choice and a gym culture driven by{" "}
            <strong className="text-yellow-500">YOU!</strong>
          </p>

          {/* Pillars */}
          <div className="grid grid-cols-3 gap-3">
            {["Mental\nHealth", "Physical\nHealth", "Freedom\nof Choice"].map((p) => (
              <div
                key={p}
                className="border border-yellow-500/25 p-3.5 text-center cursor-default group hover:border-yellow-500 hover:bg-yellow-500/5 transition-all duration-300"
              >
                <span className="text-yellow-500 text-[11px] font-bold tracking-[2px] uppercase leading-tight whitespace-pre-line group-hover:text-yellow-400 transition-colors">
                  {p}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image */}
        <div className="relative pt-5 pr-5">
          {/* Main image */}
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80"
            alt="The Gym interior"
            className="w-full h-[500px] object-cover"
            style={{ filter: "brightness(0.65)" }}
          />
          {/* Corner accents */}
          <div className="absolute top-8 left-0 w-6 h-6 border-t-2 border-l-2 border-yellow-500" />
          <div className="absolute bottom-0 right-5 w-6 h-6 border-b-2 border-r-2 border-yellow-500" />

          {/* Floating stat — bottom left */}
          <div className="absolute -bottom-5 -left-5 bg-yellow-500 px-5 py-4">
            <div
              className="text-black leading-none text-5xl"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              9+
            </div>
            <div className="text-black text-[10px] font-bold tracking-[3px] uppercase mt-1">
              Locations
            </div>
          </div>

          {/* Floating stat — top right */}
          <div className="absolute -top-5 right-0 bg-[#1a1a1a] border border-yellow-500/30 px-5 py-4">
            <div
              className="text-yellow-500 leading-none text-5xl"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              40+
            </div>
            <div className="text-[#888] text-[10px] font-bold tracking-[3px] uppercase mt-1">
              Years Strong
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}