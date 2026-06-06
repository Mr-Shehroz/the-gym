// components/FranchiseSection.tsx
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function FranchiseSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    role: "",
    capital: "",
    timeline: "",
    interest: "",
    callTime: "",
    agreeTransactional: false,
    agreeMarketing: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! We'll contact you soon.");
  };

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Gym Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
              Want to open a <span className="text-orange-500">gym?</span>
            </h2>

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-8 border border-white/20">
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80"
                alt="Motivational"
                className="w-full h-64 object-cover rounded-2xl mb-6 grayscale hover:grayscale-0 transition-all duration-500"
              />
              <p className="text-white text-center font-bold text-lg">
                "How bad do you want it?"
              </p>
            </div>

            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Some people talk about leaving the world a better place, some people
              take action and make the world a better place!
            </p>

            <ul className="space-y-4">
              {[
                "40+ years of brand authority",
                "Proven franchise model",
                "Full support from day one",
                "Exclusive territory protection",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Get Started Today
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                    placeholder="State"
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Role / Experience? (Owner, Operator, Investor)
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                >
                  <option value="">Select...</option>
                  <option value="owner">Owner</option>
                  <option value="operator">Operator</option>
                  <option value="investor">Investor</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  How much capital do you have to invest?
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  value={formData.capital}
                  onChange={(e) =>
                    setFormData({ ...formData, capital: e.target.value })
                  }
                >
                  <option value="">Select...</option>
                  <option value="50-100k">$50-100K</option>
                  <option value="100-200k">$100-200K</option>
                  <option value="200k+">$200K+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  What timeline are you considering for opening?
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  value={formData.timeline}
                  onChange={(e) =>
                    setFormData({ ...formData, timeline: e.target.value })
                  }
                >
                  <option value="">Select...</option>
                  <option value="3months">Within 3 months</option>
                  <option value="6months">3-6 months</option>
                  <option value="1year">6-12 months</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Why are you interested in licensing with The Gym?
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  value={formData.interest}
                  onChange={(e) =>
                    setFormData({ ...formData, interest: e.target.value })
                  }
                >
                  <option value="">Select...</option>
                  <option value="movement">Love The Movement You Guys Are Pushing</option>
                  <option value="brand">Brand Recognition</option>
                  <option value="community">Community Focus</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Best time for a Phone Call?
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                  value={formData.callTime}
                  onChange={(e) =>
                    setFormData({ ...formData, callTime: e.target.value })
                  }
                >
                  <option value="">Select...</option>
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                </select>
              </div>

              <div className="space-y-3 pt-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 text-orange-500 rounded border-slate-300 focus:ring-orange-500"
                    checked={formData.agreeTransactional}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        agreeTransactional: e.target.checked,
                      })
                    }
                  />
                  <span className="text-sm text-slate-600">
                    By checking this box, I consent to receive transactional
                    messages about my account, orders, or services.
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 text-orange-500 rounded border-slate-300 focus:ring-orange-500"
                    checked={formData.agreeMarketing}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        agreeMarketing: e.target.checked,
                      })
                    }
                  />
                  <span className="text-sm text-slate-600">
                    By checking this box, I consent to receive marketing and
                    promotional messages including special offers, discounts,
                    and new product updates.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-4 rounded-xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                Submit
              </button>

              <p className="text-xs text-slate-500 text-center">
                <a href="#" className="underline hover:text-orange-500">
                  Privacy Policy
                </a>{" "}
                |{" "}
                <a href="#" className="underline hover:text-orange-500">
                  Terms of Service
                </a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}