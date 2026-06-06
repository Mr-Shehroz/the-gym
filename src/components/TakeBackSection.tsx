// components/TakeBackSection.tsx
"use client";
import { motion } from "framer-motion";

export default function TakeBackSection() {
  const steps = [
    {
      title: "The 1st Step",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
      description:
        "Get off the couch and come visit a TG to see what all the Hype is about! It is something you truly need to experience. You won't be let down GUARANTEED!",
    },
    {
      title: "The Market",
      image:
        "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80",
      description:
        "Our Model is so unique. Every community deserves a TG. The world is your playground!",
    },
    {
      title: "The Empire",
      image:
        "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=600&q=80",
      description:
        "In Business for yourself but not by yourself. Over 40 years in the making, we have the sauce that will make you and your business the staple of influence within your community!",
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">
            Take back the <span className="text-orange-500">industry</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-xl mb-6">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <span className="inline-block bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-1 rounded-full text-sm font-bold mb-3">
                    STEP 0{index + 1}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">
                {step.title}
              </h3>
              <p className="text-slate-600 text-center leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}