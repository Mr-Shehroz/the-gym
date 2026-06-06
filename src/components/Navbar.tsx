"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
    { label: "The Revolution", href: "#about" },
    { label: "The Business", href: "#why-partner" },
    { label: "History", href: "#timeline" },
    { label: "Locations", href: "#franchise" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? "bg-[#080808]/95 backdrop-blur-md border-b border-yellow-500/15"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-[1440px] mx-auto xl:px-10 px-5 md:px-8 w-full flex items-center justify-between h-16">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="w-9 h-9 rounded-full border-2 border-yellow-500 flex items-center justify-center font-black text-yellow-500 text-sm tracking-wider transition-all duration-300 group-hover:bg-yellow-500 group-hover:text-black"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        TG
                    </div>
                    <span className="text-white text-xl tracking-[3px] uppercase"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        The Gym
                    </span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden lg:flex items-center gap-8 list-none">
                    {navLinks.map((l) => (
                        <li key={l.label}>
                            <Link
                                href={l.href}
                                className="relative text-[#aaa] hover:text-yellow-500 text-[11px] font-bold tracking-[3px] uppercase transition-colors duration-200 group"
                            >
                                {l.label}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-yellow-500 group-hover:w-full transition-all duration-300" />
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <Link
                    href="#signup"
                    className="hidden lg:block bg-yellow-500 hover:bg-yellow-400 text-black font-black text-base tracking-[3px] uppercase px-7 py-2.5 transition-all duration-200 hover:scale-105 active:scale-95"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                    Sign Up
                </Link>

                {/* Mobile toggle */}
                <button className="lg:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)}>
                    <span className={`w-6 h-0.5 bg-yellow-500 transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`w-6 h-0.5 bg-yellow-500 transition-all duration-300 ${open ? "opacity-0" : ""}`} />
                    <span className={`w-6 h-0.5 bg-yellow-500 transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>

                {/* Mobile menu */}
                <div className={`lg:hidden absolute top-16 left-0 right-0 bg-[#080808] border-t border-yellow-500/15 overflow-hidden transition-all duration-300 ${open ? "max-h-80" : "max-h-0"}`}>
                    <ul className="px-10 py-5 flex flex-col gap-5 list-none">
                        {navLinks.map((l) => (
                            <li key={l.label}>
                                <Link href={l.href} onClick={() => setOpen(false)}
                                    className="text-[#aaa] hover:text-yellow-500 text-[11px] font-bold tracking-[3px] uppercase transition-colors duration-200">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link href="#signup"
                                className="inline-block bg-yellow-500 text-black font-black text-base tracking-[3px] uppercase px-7 py-2.5 mt-1"
                                style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                                Sign Up
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}