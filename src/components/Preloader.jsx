import React, { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = () => {
  const { progress } = useProgress();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If progress reaches 100 or a minimum time has passed to ensure smooth transition
    if (progress === 100) {
      const timeout = setTimeout(() => setLoading(false), 800);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.17, 1] }}
          className="fixed inset-0 z-[9999] bg-[#020203] flex flex-col justify-center items-center overflow-hidden select-none"
        >
          {/* Subtle Graded Architectural Background */}
          <img
            src="/panoramas/Penthouse/garden_area.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center opacity-20 filter brightness-50 contrast-125 saturate-50 scale-105"
          />

          {/* Cinematic Radial Vignette & Shade Band */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,2,3,0.35)_0%,rgba(2,2,3,0.92)_70%,#020203_100%)]" />
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Corner Cinematic Frame Markers */}
          <div className="absolute top-6 left-6 sm:top-10 sm:left-10 font-mono text-[10px] tracking-[0.28em] text-neutral-500 uppercase">
            PORTFOLIO — 2026
          </div>
          <div className="absolute top-6 right-6 sm:top-10 sm:right-10 font-mono text-[10px] tracking-[0.28em] text-[#d4a373]/80 uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373] animate-pulse" />
            REAL-TIME 3D
          </div>

          {/* Center Liquid Glass Loading Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 liquid-glass-panel rounded-[32px] px-10 py-10 sm:px-14 sm:py-12 flex flex-col items-center max-w-sm w-[90%]"
          >
            {/* Orbital Rings + Monogram */}
            <div className="relative w-24 h-24 mb-7 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-white/15 border-t-[#d4a373] border-r-[#d4a373]/40"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
                className="absolute inset-2.5 rounded-full border border-white/10 border-b-[#e0a96d]/70"
              />
              <div className="w-12 h-12 rounded-full bg-[#172554]/60 border border-[#3b82f6]/40 flex items-center justify-center font-serif text-[#60a5fa] font-bold text-xl shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                Y
              </div>
            </div>

            {/* Kicker */}
            <div className="flex items-center gap-2 mb-2">
              <span className="w-4 h-[1px] bg-[#d4a373]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d4a373]">
                UNREAL / 3D
              </span>
              <span className="w-4 h-[1px] bg-[#d4a373]" />
            </div>

            {/* Editorial Title */}
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight">
              Yaswanth<span className="text-[#d4a373]">.</span>
            </h2>

            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-400 uppercase mt-2 text-center">
              Preparing 3D Scene
            </p>

            {/* Progress Bar + Percentage */}
            <div className="w-full mt-7">
              <div className="flex justify-between items-center font-mono text-[10px] tracking-widest text-neutral-400 mb-2">
                <span>LOADING ASSETS</span>
                <span className="text-[#e0a96d]">{Math.round(progress)}%</span>
              </div>
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#b3804d] via-[#d4a373] to-[#f3d2a8] shadow-[0_0_12px_rgba(212,163,115,0.7)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.25 }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bottom Caption */}
          <div className="absolute bottom-8 font-mono text-[10px] tracking-[0.25em] text-neutral-500 uppercase">
            Worlds that feel real
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
