"use client";
import { useState, useEffect } from "react";

type Slide = { step: string; title: string; desc: string; image: string };

const slides: Slide[] = [
  {
    step: "Step 01",
    title: "The 1st Step",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    desc: "Get off the couch and come visit a TG to see what all the Hype is about. You won't be let down — GUARANTEED!",
  },
  {
    step: "Step 02",
    title: "The Market",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80",
    desc: "Our Model is so unique. Every community deserves a TG. The world is your playground!",
  },
  {
    step: "Step 03",
    title: "The Empire",
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80",
    desc: "In Business for yourself but not by yourself. 40+ years in the making — we have the sauce that will make you the staple of your community!",
  },
  {
    step: "Step 04",
    title: "The Culture",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    desc: "40 years of culture, community, and iron. This isn't just a gym — it's a movement that changes lives daily.",
  },
  {
    step: "Step 05",
    title: "The Win",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80",
    desc: "We know what it takes to WIN! Join the fastest-growing fitness brand in the United States and build something legendary.",
  },
];

const VISIBLE = 3;

export default function TakeBackSection() {
  const [current, setCurrent] = useState(0);
  const maxIndex = slides.length - VISIBLE;

  function goTo(n: number) {
    setCurrent(Math.max(0, Math.min(n, maxIndex)));
  }

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [maxIndex]);

  return (
    <section id="take-back" className="bg-[#111] py-24 md:py-32">
      {/* Header */}
      <div className="text-center mb-12 px-6">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-10 h-px bg-yellow-500" />
          <span className="text-yellow-500 text-[11px] font-bold tracking-[4px] uppercase">The Opportunity</span>
          <div className="w-10 h-px bg-yellow-500" />
        </div>
        <h2
          className="text-[clamp(36px,6vw,72px)] text-white"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Take Back The{" "}
          <span className="text-yellow-500">Industry</span>
        </h2>
      </div>

      {/* Slider viewport */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{
            transform: `translateX(-${(100 / VISIBLE) * current}%)`,
            transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.step}
              className="min-w-[33.333%] px-3 flex-shrink-0"
            >
              <div className="relative overflow-hidden group bg-[#1a1a1a]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-80 object-cover transition-all duration-700 group-hover:scale-105"
                  style={{ filter: "brightness(0.55)" }}
                />
                {/* Step badge */}
                <div
                  className="absolute top-5 left-5 bg-yellow-500 px-3.5 py-1 text-black text-sm tracking-[3px] uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {slide.step}
                </div>
                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                  <span
                    className="block text-white text-[28px] tracking-[2px] uppercase leading-tight"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {slide.title}
                  </span>
                  <p className="text-[#aaa] text-[13px] leading-relaxed mt-1.5">
                    {slide.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-5 mt-9 px-6">
        <button
          onClick={() => goTo(current - 1)}
          className="w-12 h-12 border border-yellow-500/40 bg-transparent text-yellow-500 text-xl flex items-center justify-center transition-all duration-200 hover:bg-yellow-500 hover:text-black hover:border-yellow-500"
          aria-label="Previous slide"
        >
          ←
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-[3px] transition-all duration-300 ${
                i === current ? "bg-yellow-500 w-10" : "bg-white/15 w-6"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(current + 1)}
          className="w-12 h-12 border border-yellow-500/40 bg-transparent text-yellow-500 text-xl flex items-center justify-center transition-all duration-200 hover:bg-yellow-500 hover:text-black hover:border-yellow-500"
          aria-label="Next slide"
        >
          →
        </button>
      </div>
    </section>
  );
}