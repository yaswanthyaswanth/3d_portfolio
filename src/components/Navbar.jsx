import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../constants";
import { menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto w-full max-w-6xl liquid-glass-pill rounded-full px-5 sm:px-8 py-3 flex justify-between items-center transition-all duration-300 ${scrolled ? "bg-black/60 shadow-[0_15px_35px_rgba(0,0,0,0.8)]" : ""
          }`}
      >
        {/* Brand / Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <div className="w-9 h-9 rounded-full bg-[#172554]/70 border border-[#3b82f6]/50 flex items-center justify-center font-serif text-[#60a5fa] font-bold text-sm shadow-[0_0_14px_rgba(59,130,246,0.35)] group-hover:scale-105 transition-transform">
            Y
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-white text-base sm:text-lg font-medium tracking-tight leading-none">
              Yaswanth
            </span>
            <span className="text-[9px] font-mono tracking-[0.2em] text-[#a1a1aa] uppercase mt-1">
              AI · UNREAL GENERALIST
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <div className="hidden sm:flex flex-row items-center gap-8 md:gap-10">
          <ul className="list-none flex flex-row gap-6 md:gap-8">
            {navLinks.map((nav, index) => (
              <li
                key={nav.id}
                className={`${active === nav.title ? "text-white" : "text-neutral-400"
                  } hover:text-white font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors flex items-center`}
                onClick={() => setActive(nav.title)}
              >
                <a href={`#${nav.id}`} className="flex items-center">
                  <span className="text-neutral-500 text-[10px] mr-1.5 font-mono">
                    0{index + 1}
                  </span>
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>

          {/* Walkthrough CTA Button */}
          <a
            href={`${import.meta.env.BASE_URL}tour`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="rounded-full px-5 py-2 text-xs font-mono uppercase tracking-wider font-semibold text-[#e0a96d] border border-[#d4a373]/40 bg-gradient-to-r from-[#d4a373]/15 to-[#b3804d]/25 hover:bg-[#d4a373]/30 hover:border-[#d4a373]/75 shadow-[0_0_18px_rgba(212,163,115,0.22)] transition-all flex items-center gap-1.5 whitespace-nowrap active:scale-95">
              <span>WALKTHROUGH</span>
              <span className="text-[13px] leading-none">↗</span>
            </button>
          </a>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="sm:hidden flex items-center gap-3">
          <a
            href={`${import.meta.env.BASE_URL}tour`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider font-semibold text-[#e0a96d] border border-[#d4a373]/40 bg-[#d4a373]/10">
              TOUR ↗
            </button>
          </a>

          <button
            onClick={() => setToggle(!toggle)}
            className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center p-2"
          >
            <img
              src={toggle ? close : menu}
              alt="menu"
              className="w-4 h-4 object-contain filter invert"
            />
          </button>

          {/* Mobile Menu Dropdown */}
          <div
            className={`${!toggle ? "hidden" : "flex"
              } p-5 liquid-glass-panel absolute top-16 right-4 min-w-[170px] z-50 rounded-2xl flex-col gap-3 shadow-2xl`}
          >
            <ul className="list-none flex flex-col gap-3">
              {navLinks.map((nav, index) => (
                <li
                  key={nav.id}
                  className={`font-mono text-xs uppercase tracking-wider cursor-pointer ${active === nav.title ? "text-white" : "text-neutral-400"
                    } hover:text-white`}
                  onClick={() => {
                    setToggle(false);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`} className="flex items-center gap-2">
                    <span className="text-neutral-500 text-[10px]">0{index + 1}</span>
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
