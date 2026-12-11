import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen mx-auto overflow-hidden flex flex-col justify-between pt-28 pb-10 sm:py-0 sm:justify-center">
      {/* Main Content Container */}
      <div className={`relative z-10 max-w-7xl mx-auto ${styles.paddingX} w-full flex flex-col justify-center`}>
        <div className="max-w-2xl mt-6 sm:mt-12">
          {/* Kicker & Title */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-[1.5px] bg-[#d4a373] shrink-0" />
              <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#d4a373] font-medium">
                AI-Integrated Junior Unreal Generalist
              </span>
            </div>
            <p className="mt-1.5 pl-8 font-mono text-[11px] sm:text-xs tracking-[0.12em] text-neutral-300/90 leading-relaxed">
              Blender | Unreal Engine | MCP | AI Workflows | Architectural Visualization
            </p>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="font-serif text-[42px] sm:text-[76px] lg:text-[96px] text-white font-medium leading-[1.02] tracking-tight drop-shadow-[0_10px_25px_rgba(0,0,0,0.7)]"
          >
            Worlds that <br />
            <span className="text-[#f5f5f7]">feel </span>
            <span className="italic font-normal text-[#d4a373] drop-shadow-[0_0_35px_rgba(212,163,115,0.3)]">
              real.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-5 text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl font-light"
          >
            I specialize in 3D modeling, texturing and game development with
            Unreal Engine and Unity — building immersive environments and
            game-ready assets that hold up close.
          </motion.p>

          {/* Bottom Liquid Glass Metadata Pill */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-8 liquid-glass-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center gap-6 sm:gap-10 max-w-lg"
          >
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400">
                Based in
              </p>
              <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                Bangalore, IN
              </p>
            </div>
            <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400">
                Focus
              </p>
              <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                Unreal / Environment
              </p>
            </div>
            <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400">
                Status
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#e0a96d] mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to work
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3D Canvas: stacked below text on mobile, full-screen background on sm+ */}
      <div className="relative w-full h-[380px] mt-4 sm:mt-0 sm:absolute sm:inset-0 sm:h-full pointer-events-auto z-0 opacity-90">
        <ComputersCanvas />
      </div>

      {/* Vertical Side Tracker (Left Edge) */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left items-center gap-3 z-10 pointer-events-none">
        <span className="font-mono text-[10px] tracking-[0.28em] text-neutral-500 uppercase">
          PORTFOLIO — 2026
        </span>
        <div className="w-10 h-[1px] bg-neutral-700" />
      </div>

      {/* Bottom Scroll Indicator */}
      <div className={`relative z-10 max-w-7xl mx-auto ${styles.paddingX} w-full mt-4 sm:mt-16`}>
        <a href="#about" className="inline-flex items-center gap-2 group">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-neutral-500 uppercase group-hover:text-neutral-300 transition-colors">
            SCROLL |
          </span>
          <div className="w-6 h-[1px] bg-neutral-700 group-hover:w-10 group-hover:bg-[#d4a373] transition-all" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
