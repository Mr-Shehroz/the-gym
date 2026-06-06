export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080808]">
      {/* BG image — swap with your local /public/images/gym-hero.jpg */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80')",
          filter: "brightness(0.35)",
        }}
      />
      {/* Gradient fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/30 via-[#080808]/10 to-[#080808]" />
      {/* Grid texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,185,79,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(232,185,79,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-px bg-yellow-500" />
          <span className="text-yellow-500 text-[11px] font-bold tracking-[5px] uppercase">
            Est. 1985 · Culture Driven · Freedom of Choice
          </span>
          <div className="w-10 h-px bg-yellow-500" />
        </div>

        {/* Title */}
        <h1
          className="text-[clamp(80px,14vw,160px)] leading-[0.9] text-white"
          style={{ fontFamily: "'Bebas Neue', sans-serif", textShadow: "0 0 80px rgba(232,185,79,0.2)" }}
        >
          THE
          <br />
          <span className="text-yellow-500" style={{ textShadow: "0 0 60px rgba(232,185,79,0.4)" }}>
            GYM
          </span>
        </h1>

        <p className="mt-5 text-[#aaa] text-[clamp(13px,2vw,17px)] tracking-[6px] uppercase font-normal">
          No Fluff. No Nonsense. Just Iron.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex gap-4 justify-center flex-wrap">
          <a
            href="#about"
            className="bg-yellow-500 hover:bg-yellow-400 text-black text-lg tracking-[3px] uppercase px-10 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(232,185,79,0.4)]"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Discover More
          </a>
          <a
            href="#franchise"
            className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black text-lg tracking-[3px] uppercase px-10 py-3.5 transition-all duration-200 hover:-translate-y-0.5"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Open A Gym
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-yellow-500/50 text-[9px] tracking-[4px] uppercase">Scroll</span>
        <div className="w-5 h-5 border-r-2 border-b-2 border-yellow-500/50 rotate-45" />
      </div>
    </section>
  );
}