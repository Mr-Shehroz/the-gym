"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "THE REVOLUTION", href: "#revolution" },
  { label: "THE BUSINESS", href: "#business" },
  { label: "THE LOCATIONS", href: "#locations" },
  { label: "THE COLLECTION", href: "#collection" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full border-2 border-yellow-500 flex items-center justify-center group-hover:bg-yellow-500 transition-colors duration-300">
            <span className="text-yellow-500 group-hover:text-black font-black text-sm transition-colors duration-300">
              TG
            </span>
          </div>
          <span className="text-white font-black text-lg tracking-widest uppercase">
            The Gym
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-gray-400 hover:text-yellow-500 text-xs font-bold tracking-widest uppercase transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-500 group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="#signup"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-black text-xs tracking-widest uppercase px-6 py-2.5 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            SIGN UP
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-yellow-500 transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`w-6 h-0.5 bg-yellow-500 transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-0.5 bg-yellow-500 transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-black border-t border-yellow-500/20 overflow-hidden transition-all duration-300 ${open ? "max-h-96" : "max-h-0"}`}
      >
        <ul className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-yellow-500 text-xs font-bold tracking-widest uppercase transition-colors duration-200 block py-1"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#signup"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-black text-xs tracking-widest uppercase px-6 py-2.5 inline-block mt-2 transition-colors duration-200"
            >
              SIGN UP
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}