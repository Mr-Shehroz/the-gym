// components/WhyPartnerSection.tsx
"use client";
import { motion } from "framer-motion";
import { Clock, Users, Scroll, DollarSign } from "lucide-react";

export default function WhyPartnerSection() {
  const features = [
    {
      icon: Clock,
      title: "The History",
      description:
        "The TG brand is different, we are woven into the DNA of American bodybuilding. Our history takes us back to a time when gyms weren't ruled by Investment Bankers and life revolved around the weight room! 💪",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Users,
      title: "The Movement",
      description:
        "Our members & Brand partners are the secret sauce that bond our communities together! With over 40 years of experience in the fitness industry, We know what it takes to WIN! and WIN BIG!!",
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: Scroll,
      title: "The Promise",
      description:
        "We are ambassadors of freedom. We believe in maintaining the power of choice for our Brand partners. With that being said we used the United States Constitution as template for Freedom within YOUR business.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: DollarSign,
      title: "The Bi-Product",
      description:
        "With Culture comes Community, with community comes connection, with connection comes influence. You will become the centerpiece for your community, and with that the flood gates of opportunity will open!",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Why should I partner with{" "}
            <span className="text-orange-500">THE GYM?</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 border border-slate-100"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Contact Us Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}