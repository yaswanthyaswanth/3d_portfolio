import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn, textVariant } from "../utils/motion";

const Contact = () => {
  return (
    <div className="flex xl:flex-row flex-col-reverse gap-12 overflow-hidden items-center">
      {/* Left Column: Contact Details & Liquid Glass Pills */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.9] w-full"
      >
        {/* Kicker */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-6 h-[1.5px] bg-[#d4a373]" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a373] font-medium">
            05 — CONTACT
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-serif text-4xl sm:text-7xl lg:text-[80px] text-white font-medium leading-[1.05] tracking-tight">
          Let's build <br />
          <span>something</span>
          <span className="text-[#d4a373]">.</span>
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-neutral-300 text-sm sm:text-base max-w-lg leading-relaxed font-light">
          Available for environment art, archviz and real-time walkthrough work.
          The fastest way to reach me is email.
        </p>

        {/* 3 Liquid Glass Pill Rows */}
        <div className="mt-10 flex flex-col gap-4 max-w-xl">
          {/* Row 1: Email */}
          <a
            href="mailto:yaswanthyaswanth76@gmail.com"
            className="w-full rounded-full liquid-glass-pill px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-2 group hover:border-[#d4a373]/50 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-6 min-w-0">
              <span className="font-mono text-xs text-neutral-500 font-medium shrink-0">
                01
              </span>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center p-2 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src="/assets/email-icon.png"
                  alt="Email"
                  className="w-5 h-5 object-contain filter brightness-95"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-neutral-400">
                  EMAIL
                </span>
                <span className="text-xs sm:text-sm font-medium text-white group-hover:text-[#e0a96d] transition-colors truncate">
                  yaswanthyaswanth76@gmail.com
                </span>
              </div>
            </div>
            <span className="text-neutral-500 group-hover:text-white transition-colors text-sm sm:text-base font-mono shrink-0">
              ↗
            </span>
          </a>

          {/* Row 2: LinkedIn */}
          <a
            href="https://www.linkedin.com/in/yaswanth-s-844773187/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full liquid-glass-pill px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-2 group hover:border-[#d4a373]/50 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-6 min-w-0">
              <span className="font-mono text-xs text-neutral-500 font-medium shrink-0">
                02
              </span>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center p-2 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src="/assets/linkedin-icon.png"
                  alt="LinkedIn"
                  className="w-5 h-5 object-contain filter brightness-95"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-neutral-400">
                  LINKEDIN
                </span>
                <span className="text-xs sm:text-sm font-medium text-white group-hover:text-[#e0a96d] transition-colors truncate">
                  linkedin.com/in/yaswanth-sundar
                </span>
              </div>
            </div>
            <span className="text-neutral-500 group-hover:text-white transition-colors text-sm sm:text-base font-mono shrink-0">
              ↗
            </span>
          </a>

          {/* Row 3: ArtStation */}
          <a
            href="https://www.artstation.com/yaswanthsundar"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full liquid-glass-pill px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-2 group hover:border-[#d4a373]/50 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 sm:gap-6 min-w-0">
              <span className="font-mono text-xs text-neutral-500 font-medium shrink-0">
                03
              </span>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center p-2 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src="/assets/artstation-icon.png"
                  alt="ArtStation"
                  className="w-5 h-5 object-contain filter brightness-95"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-neutral-400">
                  ARTSTATION
                </span>
                <span className="text-xs sm:text-sm font-medium text-white group-hover:text-[#e0a96d] transition-colors truncate">
                  yaswanthsundar.artstation.com
                </span>
              </div>
            </div>
            <span className="text-neutral-500 group-hover:text-white transition-colors text-sm sm:text-base font-mono shrink-0">
              ↗
            </span>
          </a>

          {/* Download CV CTA Button */}
          <div className="pt-2">
            <a
              href="https://export-download.canva.com/MFc74/DAFQPuMFc74/118/0-5944091663555493247.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYCGKMUH5AO7UJ26%2F20250519%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250519T020329Z&X-Amz-Expires=25184&X-Amz-Signature=4e02d74b7b13651a94524b18f126d93f47ed16ff38355d7909d40ffe3d5acb1c&X-Amz-SignedHeaders=host&response-content-disposition=attachment%3B%20filename%2A%3DUTF-8%27%27%2B918838631075.pdf&response-expires=Mon%2C%2019%20May%202025%2009%3A03%3A13%20GMT"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-mono text-xs uppercase tracking-widest font-semibold bg-gradient-to-r from-[#d4a373] to-[#b3804d] text-black shadow-[0_0_25px_rgba(212,163,115,0.35)] hover:brightness-110 active:scale-95 transition-all"
            >
              <span>DOWNLOAD CV</span>
              <span className="text-sm leading-none">↓</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Right Column: Interactive 3D Earth Canvas */}
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="flex-1 w-full xl:h-[600px] md:h-[500px] h-[350px] relative pointer-events-auto"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
