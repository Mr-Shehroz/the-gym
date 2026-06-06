// components/HeroSection.tsx
"use client";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative pt-20 min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Gym Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6">
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-2 rounded-full font-bold text-sm tracking-wider">
                EST. 1985
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 leading-tight">
              THE GYM is a cut the fat{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                NO FLUFF
              </span>
              , culture driven concept
            </h1>

            <p className="text-lg md:text-xl text-slate-700 mb-8 leading-relaxed max-w-3xl mx-auto">
              THE GYM is among the fastest-growing fitness brands in the United States!
              Currently, THE GYM has nine locations. Our foundation is focused on three
              basic principles: Mental Health, Physical Health, and the idea that
              everyone has Freedom of Choice.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                DISCOVER MORE
              </button>
              <button className="bg-white text-slate-900 border-2 border-slate-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-900 hover:text-white transition-all duration-300">
                OPEN A GYM
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-slate-300"
          >
            {[
              { value: "40+", label: "Years Experience" },
              { value: "9+", label: "Locations" },
              { value: "10k+", label: "Members" },
              { value: "100%", label: "Commitment" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-orange-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}