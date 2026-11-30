import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import CinematicBackground from "./CinematicBackground";

const TourCard = ({ title, description, link, index, tag, preview }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onClick={() => navigate(link)}
      className="cursor-pointer group"
    >
      <div className="liquid-glass-panel rounded-[28px] p-5 sm:p-6 min-h-[380px] flex flex-col justify-between transition-all duration-300 hover:border-[#d4a373]/50 hover:scale-[1.015]">
        {/* Top Row: Index & Tag */}
        <div className="flex justify-between items-center mb-4">
          <span className="font-mono text-xs text-neutral-400 tracking-widest uppercase">
            0{index + 1}
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#d4a373] border border-[#d4a373]/30 bg-[#d4a373]/10 px-3 py-1 rounded-full">
            {tag}
          </span>
        </div>

        {/* Preview Visual */}
        <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/10 mb-5 bg-black/40">
          {preview ? (
            <img
              src={preview}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/[0.05] to-black/60">
              <div className="w-16 h-16 rounded-full liquid-glass-pill flex items-center justify-center text-[#d4a373]">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-tight group-hover:text-[#e0a96d] transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
            {description}
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-400">
            REAL-TIME 360° + MESH
          </span>
          <button
            type="button"
            className="rounded-full px-5 py-2 text-xs font-mono uppercase tracking-wider font-semibold text-[#e0a96d] border border-[#d4a373]/40 bg-gradient-to-r from-[#d4a373]/15 to-[#b3804d]/25 group-hover:from-[#d4a373] group-hover:to-[#b3804d] group-hover:text-black group-hover:border-[#d4a373] shadow-[0_0_18px_rgba(212,163,115,0.2)] transition-all flex items-center gap-1.5"
          >
            <span>EXPLORE 3D</span>
            <span className="text-[13px] leading-none">↗</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const TourSelection = () => {
  const tours = [
    {
      title: "Haus of Tenet Penthouse",
      description:
        "A highly detailed luxury penthouse virtual tour with dynamic floor mapping.",
      link: "/tour/penthouse",
      tag: "ARCHVIZ · 48 VIEWS",
      preview: "/panoramas/Penthouse/ceo_desk.jpg",
    },
    {
      title: "Classic Office",
      description:
        "A premium 3D visualization of a modern professional office space.",
      link: "/tour/office",
      tag: "INTERIOR · 3D TOUR",
      preview: "/panoramas/ClassicOffice/reception.jpg",
    },
  ];

  return (
    <div className="relative z-0 bg-primary min-h-screen flex flex-col justify-between p-6 sm:p-10">
      <CinematicBackground />

      {/* Top Floating Liquid Glass Bar */}
      <header className="w-full max-w-6xl mx-auto">
        <div className="liquid-glass-pill rounded-full px-5 sm:px-8 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-[#172554]/70 border border-[#3b82f6]/50 flex items-center justify-center font-serif text-[#60a5fa] font-bold text-sm shadow-[0_0_14px_rgba(59,130,246,0.35)]">
              Y
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-white text-base sm:text-lg font-medium tracking-tight leading-none">
                Yaswanth
              </span>
              <span className="text-[9px] font-mono tracking-[0.22em] text-[#a1a1aa] uppercase mt-1">
                UNREAL / 3D
              </span>
            </div>
          </Link>

          <Link
            to="/"
            className="rounded-full px-4 sm:px-5 py-2 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white border border-white/15 bg-white/[0.04] hover:border-[#d4a373]/50 transition-all flex items-center gap-2"
          >
            <span>←</span>
            <span>PORTFOLIO</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto w-full my-auto py-14">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[1.5px] bg-[#d4a373]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a373] font-medium">
              INTERACTIVE EXPERIENCES
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white font-medium tracking-tight">
            Select a 3D{" "}
            <span className="italic font-normal text-[#d4a373]">
              walkthrough.
            </span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {tours.map((tour, index) => (
            <TourCard key={tour.title} index={index} {...tour} />
          ))}
        </div>
      </main>

      {/* Footer Note */}
      <footer className="max-w-6xl mx-auto w-full text-center font-mono text-[10px] tracking-[0.25em] text-neutral-500 uppercase">
        DRAG TO LOOK AROUND · CLICK FLOOR POINTS TO WALK
      </footer>
    </div>
  );
};

export default TourSelection;
