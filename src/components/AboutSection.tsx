export default function AboutSection() {
  return (
    <section id="about" className="bg-black py-24 md:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-[repeating-linear-gradient(135deg,transparent,transparent_60px,rgba(234,179,8,0.02)_60px,rgba(234,179,8,0.02)_61px)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — text */}
        <div>
          {/* Label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-yellow-500" />
            <span className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase">
              Est. 1985
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight uppercase">
            A cut the fat{" "}
            <span className="text-yellow-500 [text-shadow:0_0_30px_rgba(234,179,8,0.3)]">
              NO FLUFF
            </span>
            ,{" "}
            <span className="italic text-gray-300">culture driven</span>{" "}
            concept.
          </h2>

          <div className="mt-8 space-y-4 text-gray-400 text-base leading-relaxed">
            <p>
              THE GYM is among the fastest-growing fitness brands in the United
              States! Currently, THE GYM has nine locations. Our foundation is
              focused on three basic principles:{" "}
              <span className="text-yellow-500 font-semibold">
                Mental Health, Physical Health
              </span>
              , and the idea that everyone has{" "}
              <span className="text-yellow-500 font-semibold">
                Freedom of Choice
              </span>
              .
            </p>
            <p>
              We believe and advocate these principles to improve the lives of
              the people we serve. We have stood with these principals since day{" "}
              <span className="text-white font-bold">ONE</span>.
            </p>
            <p>
              At THE GYM, we believe the best way to achieve mental and physical
              health is through the freedom of choice and a gym culture that is
              driven by{" "}
              <span className="text-yellow-500 font-black uppercase">YOU!</span>
            </p>
          </div>

          {/* Three pillars */}
          <div className="mt-10 grid grid-cols-3 gap-4">
            {["Mental Health", "Physical Health", "Freedom of Choice"].map(
              (pillar) => (
                <div
                  key={pillar}
                  className="border border-yellow-500/30 p-3 text-center group hover:border-yellow-500 hover:bg-yellow-500/5 transition-all duration-300"
                >
                  <span className="text-yellow-500 text-xs font-bold tracking-wide uppercase leading-tight block group-hover:text-yellow-400">
                    {pillar}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Right — image collage */}
        <div className="relative">
          {/* Main image */}
          <div className="relative overflow-hidden">
            <img
              src="/images/gym-interior.jpg"
              alt="The Gym Interior"
              className="w-full h-80 lg:h-96 object-cover brightness-75"
            />
            {/* Yellow corner accent */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-yellow-500" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-yellow-500" />
          </div>

          {/* Stat cards floating */}
          <div className="absolute -bottom-6 -left-6 bg-yellow-500 p-5 shadow-2xl">
            <p className="text-black font-black text-4xl leading-none">9+</p>
            <p className="text-black font-bold text-xs tracking-widest uppercase mt-1">
              Locations
            </p>
          </div>

          <div className="absolute -top-6 -right-6 bg-black border border-yellow-500/40 p-5 shadow-2xl">
            <p className="text-yellow-500 font-black text-4xl leading-none">
              40+
            </p>
            <p className="text-gray-400 font-bold text-xs tracking-widest uppercase mt-1">
              Years Strong
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}