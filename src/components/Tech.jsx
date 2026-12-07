import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { textVariant, fadeIn } from "../utils/motion";

const Tech = () => {
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalImages = technologies.length;

    technologies.forEach((tech) => {
      const img = new Image();
      img.src = tech.icon;
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalImages) setLoaded(true);
      };
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalImages) setLoaded(true);
      };
    });

    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 ||
          /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
          )
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!loaded) return null;

  return (
    <>
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <motion.div variants={textVariant()}>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[1.5px] bg-[#d4a373]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a373] font-medium">
              03 — TOOLKIT
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white font-medium tracking-tight">
            Craft &{" "}
            <span className="italic font-normal text-[#d4a373]">tools</span>
          </h2>
        </motion.div>

        <motion.p
          variants={fadeIn("left", "tween", 0.2, 1)}
          className="text-neutral-400 text-xs sm:text-sm max-w-md leading-relaxed font-light"
        >
          A working fluency across the real-time pipeline — modeling, shading,
          look development and engine integration.
        </motion.p>
      </div>

      {/* Grid of 7 Tools */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-12 max-w-5xl mx-auto">
        {technologies.map((technology, index) => (
          <motion.div
            key={technology.name}
            variants={fadeIn("up", "spring", index * 0.1, 0.75)}
            className="flex flex-col items-center group"
          >
            {/* Circular Glass Badge */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full liquid-glass-pill flex justify-center items-center p-3 relative group-hover:border-[#d4a373]/50 group-hover:scale-105 transition-all duration-300">
              <div className="w-full h-full flex justify-center items-center">
                {isMobile ? (
                  <img
                    src={technology.icon}
                    alt={technology.name}
                    className="w-14 h-14 object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
                  />
                ) : (
                  <BallCanvas icon={technology.icon} />
                )}
              </div>
            </div>

            {/* Label, Percentage and Underline Progress Bar */}
            <div className="w-full max-w-[150px] mt-4">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-neutral-300 tracking-wider uppercase font-medium text-[11px] sm:text-xs">
                  {technology.name}
                </span>
                <span className="text-neutral-400 font-mono text-[11px] sm:text-xs">
                  {technology.percentage}
                </span>
              </div>
              <div className="w-full h-[1.5px] bg-white/10 mt-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#d4a373] h-full rounded-full transition-all duration-500"
                  style={{ width: `${technology.percentage}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "");
