export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background image overlay — replace src with your actual gym image */}
      <div className="absolute inset-0">
        <img
          src="/images/gym-hero.jpg"
          alt="The Gym"
          className="w-full h-full object-cover opacity-40"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black" />
        {/* Diagonal stripe accent */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_40px,rgba(234,179,8,0.03)_40px,rgba(234,179,8,0.03)_41px)]" />
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Triangle logo mark */}
        <div className="mb-8 relative">
          <div
            className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center relative"
            style={{
              clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
              background:
                "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
              border: "none",
            }}
          >
            {/* Triangle border via outline triangle */}
          </div>
          {/* Overlay triangle with border effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 200 200"
              className="w-48 h-48 md:w-64 md:h-64"
              fill="none"
            >
              <polygon
                points="100,8 4,192 196,192"
                fill="#111"
                stroke="#EAB308"
                strokeWidth="3"
              />
              {/* Inner ring */}
              <polygon
                points="100,22 14,186 186,186"
                fill="none"
                stroke="#EAB308"
                strokeWidth="1"
                opacity="0.4"
              />
              {/* TG monogram */}
              <text
                x="100"
                y="148"
                textAnchor="middle"
                fill="#EAB308"
                fontSize="42"
                fontWeight="900"
                fontFamily="Impact, Arial Black, sans-serif"
                letterSpacing="2"
              >
                TG
              </text>
              {/* 1985 */}
              <text
                x="100"
                y="168"
                textAnchor="middle"
                fill="#EAB308"
                fontSize="12"
                fontWeight="700"
                fontFamily="Arial, sans-serif"
                letterSpacing="4"
              >
                1985
              </text>
              {/* BODY BUILDING arc text - simplified */}
              <text
                x="100"
                y="108"
                textAnchor="middle"
                fill="#EAB308"
                fontSize="9"
                fontWeight="700"
                fontFamily="Arial, sans-serif"
                letterSpacing="3"
              >
                BODY BUILDING
              </text>
            </svg>
          </div>
        </div>

        {/* THE GYM wordmark */}
        <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-black text-white tracking-tighter leading-none uppercase">
          THE{" "}
          <span className="text-yellow-500 [text-shadow:0_0_40px_rgba(234,179,8,0.5)]">
            GYM
          </span>
        </h1>

        {/* Est line */}
        <div className="mt-4 flex items-center gap-4">
          <div className="w-16 h-px bg-yellow-500" />
          <span className="text-yellow-500 text-sm font-bold tracking-[0.4em] uppercase">
            Est. 1985
          </span>
          <div className="w-16 h-px bg-yellow-500" />
        </div>

        {/* Tagline */}
        <p className="mt-8 text-gray-300 text-base md:text-lg font-light tracking-widest uppercase max-w-md">
          Culture Driven · Freedom of Choice
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#about"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-black text-sm tracking-widest uppercase px-10 py-4 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            DISCOVER MORE
          </a>
          <a
            href="#franchise"
            className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black font-black text-sm tracking-widest uppercase px-10 py-4 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            OPEN A GYM
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-yellow-500/60 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <svg
          className="w-4 h-4 text-yellow-500/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {/* Bottom edge cut */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}