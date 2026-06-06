// components/AboutSection.tsx
"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="revolution" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
            THE GYM is a cut the fat{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
              NO FLUFF
            </span>
            ,<br />
            culture driven concept <span className="text-orange-500">Est. 1985.</span>
          </h2>

          {/* First Paragraph */}
          <p className="text-lg text-slate-700 mb-6 leading-relaxed max-w-4xl mx-auto">
            THE GYM is among the <strong className="text-slate-900">fastest-growing fitness brands</strong> in the United States! 
            Currently, THE GYM has <strong className="text-orange-500">nine locations</strong>. Our foundation is focused on three 
            basic principles: <strong className="text-slate-900">Mental Health</strong>, <strong className="text-slate-900">Physical Health</strong>, 
            and the idea that everyone has <strong className="text-orange-500">Freedom of Choice</strong>. We believe and advocate 
            these principles to improve the lives of the people we serve. We have stood with these principals since day ONE.
          </p>

          {/* Second Paragraph */}
          <p className="text-lg text-slate-700 mb-12 leading-relaxed max-w-4xl mx-auto">
            At THE GYM, we believe the best way to achieve mental and physical health is through the 
            <strong className="text-orange-500"> freedom of choice</strong> and a gym culture that is driven by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 font-bold">
              YOU!
            </span>
          </p>

          {/* Image with Logo Overlay */}
          <div className="relative mt-12">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-300/50">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80"
                alt="THE GYM Interior"
                className="w-full h-[500px] object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* TG Logo Overlay */}
              <div className="absolute bottom-0 left-0 p-8">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-2xl transform -translate-y-1/2">
                  <span className="text-6xl md:text-7xl font-black text-white">TG</span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-60" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-60" />
          </div>

          {/* Three Principles Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-20">
            {[
              {
                title: "Mental Health",
                icon: "🧠",
                color: "from-blue-500 to-blue-600",
              },
              {
                title: "Physical Health",
                icon: "💪",
                color: "from-red-500 to-pink-600",
              },
              {
                title: "Freedom of Choice",
                icon: "✨",
                color: "from-orange-500 to-amber-500",
              },
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-orange-500/30 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${principle.color} flex items-center justify-center mb-4 text-3xl`}
                >
                  {principle.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {principle.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}