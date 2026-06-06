"use client";

import { useState } from "react";

type FormData = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  role: string;
  capital: string;
  timeline: string;
  interest: string;
  callTime: string;
  agreeTransactional: boolean;
  agreeMarketing: boolean;
};

const initialForm: FormData = {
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
};

export default function FranchiseSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const target = e.target;
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      setForm((prev) => ({ ...prev, [target.name]: target.checked }));
    } else {
      setForm((prev) => ({ ...prev, [target.name]: target.value }));
    }
  }

  function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    // Replace with your actual form submission logic
    setSubmitted(true);
  }

  return (
    <section
      id="franchise"
      className="relative py-24 md:py-32 bg-zinc-950 overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        <img
          src="/images/gym-bg-dark.jpg"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-zinc-950/80" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_60px,rgba(234,179,8,0.02)_60px,rgba(234,179,8,0.02)_61px)]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-8 xl:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-yellow-500" />
              <span className="text-yellow-500 text-xs font-bold tracking-[0.3em] uppercase">
                Franchise
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight uppercase">
              Want to{" "}
              <span className="block text-yellow-500 [text-shadow:0_0_40px_rgba(234,179,8,0.4)]">
                open a gym?
              </span>
            </h2>

            {/* Mascot/illustration area */}
            <div className="mt-8 relative w-48 h-48">
              <div className="w-full h-full rounded-full border border-yellow-500/20 flex items-center justify-center bg-yellow-500/5">
                <svg
                  viewBox="0 0 100 100"
                  className="w-28 h-28 opacity-80"
                  fill="none"
                >
                  {/* Simplified strongman silhouette */}
                  <circle cx="50" cy="22" r="10" fill="#EAB308" opacity="0.9" />
                  <rect x="38" y="34" width="24" height="28" rx="4" fill="#EAB308" opacity="0.9"/>
                  <rect x="20" y="36" width="16" height="8" rx="3" fill="#EAB308" opacity="0.7"/>
                  <rect x="64" y="36" width="16" height="8" rx="3" fill="#EAB308" opacity="0.7"/>
                  <rect x="38" y="62" width="10" height="22" rx="3" fill="#EAB308" opacity="0.9"/>
                  <rect x="52" y="62" width="10" height="22" rx="3" fill="#EAB308" opacity="0.9"/>
                  {/* Dumbbell left */}
                  <rect x="10" y="35" width="4" height="10" rx="1" fill="#EAB308"/>
                  <rect x="8" y="33" width="8" height="3" rx="1" fill="#EAB308"/>
                  <rect x="8" y="43" width="8" height="3" rx="1" fill="#EAB308"/>
                  {/* Dumbbell right */}
                  <rect x="86" y="35" width="4" height="10" rx="1" fill="#EAB308"/>
                  <rect x="84" y="33" width="8" height="3" rx="1" fill="#EAB308"/>
                  <rect x="84" y="43" width="8" height="3" rx="1" fill="#EAB308"/>
                </svg>
              </div>
              <div className="absolute -top-2 -right-2 bg-yellow-500 px-2 py-1">
                <span className="text-black font-black text-xs">HOW BAD?</span>
              </div>
            </div>

            <p className="mt-8 text-gray-400 leading-relaxed text-sm max-w-sm">
              Some people talk about leaving the world a better place, some
              people take action and make the world a better place!
            </p>

            {/* Bullet promises */}
            <ul className="mt-6 space-y-3">
              {[
                "40+ years of brand authority",
                "Proven franchise model",
                "Full support from day one",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-500 shrink-0" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — form */}
          <div className="bg-black border border-white/10 p-8">
            {submitted ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-yellow-500 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-white font-black text-2xl uppercase mb-2">
                  You're In!
                </h3>
                <p className="text-gray-400 text-sm">
                  We'll be in touch shortly to discuss your journey.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-white font-black text-lg uppercase tracking-wide mb-6 border-b border-white/10 pb-4">
                  Get Started Today
                </h3>

                {/* Full Name */}
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white placeholder-gray-600 text-sm px-4 py-3 outline-none transition-colors duration-200"
                  />
                </div>

                {/* Phone + Email */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone"
                      className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white placeholder-gray-600 text-sm px-4 py-3 outline-none transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email"
                      className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white placeholder-gray-600 text-sm px-4 py-3 outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                {/* City + State */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white placeholder-gray-600 text-sm px-4 py-3 outline-none transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      placeholder="State"
                      className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white placeholder-gray-600 text-sm px-4 py-3 outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                {/* Role */}
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                    Your Role / Experience
                  </label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
                  >
                    <option value="" className="text-gray-600">
                      Owner, Operator, Investor
                    </option>
                    <option value="owner">Owner</option>
                    <option value="operator">Operator</option>
                    <option value="investor">Investor</option>
                  </select>
                </div>

                {/* Capital */}
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                    How Much Capital To Invest?
                  </label>
                  <select
                    name="capital"
                    value={form.capital}
                    onChange={handleChange}
                    className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
                  >
                    <option value="">$50–200K+ Ready To Invest</option>
                    <option value="50-100k">$50K – $100K</option>
                    <option value="100-200k">$100K – $200K</option>
                    <option value="200k+">$200K+</option>
                  </select>
                </div>

                {/* Timeline */}
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                    Timeline for Opening?
                  </label>
                  <select
                    name="timeline"
                    value={form.timeline}
                    onChange={handleChange}
                    className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
                  >
                    <option value="">Select a timeline</option>
                    <option value="3months">Within 3 months</option>
                    <option value="6months">3–6 months</option>
                    <option value="1year">6–12 months</option>
                    <option value="1year+">1 year+</option>
                  </select>
                </div>

                {/* Interest */}
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                    Why Interested in The Gym?
                  </label>
                  <select
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                    className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
                  >
                    <option value="">"Love The Movement You Guys Are Pushing"</option>
                    <option value="brand">Love the brand</option>
                    <option value="community">Community focus</option>
                    <option value="investment">Investment opportunity</option>
                  </select>
                </div>

                {/* Call Time */}
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-widest font-bold block mb-1">
                    Best Time for a Phone Call?
                  </label>
                  <select
                    name="callTime"
                    value={form.callTime}
                    onChange={handleChange}
                    className="w-full bg-zinc-900 border border-white/10 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
                  >
                    <option value="">Morning, Afternoon, Evening</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                  </select>
                </div>

                {/* Checkboxes */}
                <div className="space-y-3 pt-2">
                  <label className="flex gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="agreeTransactional"
                      checked={form.agreeTransactional}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 accent-yellow-500 cursor-pointer"
                    />
                    <span className="text-gray-500 text-xs leading-relaxed group-hover:text-gray-400 transition-colors">
                      By checking this box, I consent to receive transactional
                      messages about my account, appointments, or services.
                      Message & data rates may apply. Reply HELP or STOP to
                      opt-out.
                    </span>
                  </label>
                  <label className="flex gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="agreeMarketing"
                      checked={form.agreeMarketing}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 accent-yellow-500 cursor-pointer"
                    />
                    <span className="text-gray-500 text-xs leading-relaxed group-hover:text-gray-400 transition-colors">
                      By checking this box, I consent to receive marketing
                      messages including special offers, discounts, and updates.
                      Message & data rates may apply. Reply HELP or STOP to
                      opt-out.
                    </span>
                  </label>
                </div>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-black text-sm tracking-widest uppercase py-4 mt-2 transition-all duration-200 hover:scale-[1.02] active:scale-95"
                >
                  Submit — Let's Build Together
                </button>

                {/* Legal links */}
                <div className="flex gap-4 justify-center pt-2">
                  <a href="/privacy" className="text-gray-600 hover:text-gray-400 text-xs underline transition-colors">
                    Privacy Policy
                  </a>
                  <span className="text-gray-700 text-xs">|</span>
                  <a href="/terms" className="text-gray-600 hover:text-gray-400 text-xs underline transition-colors">
                    Terms of Service
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}