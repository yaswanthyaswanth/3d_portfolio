import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt
    options={{
      max: 20,
      scale: 1.02,
      speed: 400,
    }}
    className="w-full"
  >
    <motion.div
      variants={fadeIn("up", "spring", index * 0.2, 0.75)}
      className="w-full liquid-glass-card rounded-[26px] p-6 sm:p-7 min-h-[300px] flex flex-col justify-between group hover:border-[#d4a373]/50 transition-all duration-300 relative"
    >
      {/* Top Number */}
      <div className="flex justify-between items-center">
        <span className="font-mono text-xs text-neutral-400 tracking-widest uppercase">
          0{index + 1}
        </span>
        <div className="w-6 h-[1px] bg-white/10 group-hover:bg-[#d4a373]/40 transition-colors" />
      </div>

      {/* Center Icon */}
      <div className="my-auto py-8 flex justify-center items-center">
        <img
          src={icon}
          alt={title}
          className="w-16 h-16 object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Bottom Label with Faint Bottom Shade */}
      <div className="pt-2">
        <h3 className="font-serif text-lg sm:text-[21px] text-neutral-100 font-medium tracking-wide">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <motion.div variants={textVariant()} className="max-w-xl">
          {/* Kicker */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[1.5px] bg-[#d4a373]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a373] font-medium">
              01 — INTRODUCTION
            </span>
          </div>

          {/* Heading */}
          <div className="flex items-center gap-4">
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white font-medium tracking-tight">
              Overview<span className="text-[#d4a373]">.</span>
            </h2>
            <div className="w-10 h-10 rounded-full border border-[#d4a373]/30 hidden sm:flex items-center justify-center">
              <div className="w-6 h-6 rounded-full border border-[#d4a373]/20" />
            </div>
          </div>
        </motion.div>

        {/* Right Paragraph */}
        <motion.p
          variants={fadeIn("left", "tween", 0.2, 1)}
          className="text-neutral-300 text-sm sm:text-base max-w-xl leading-relaxed font-light"
        >
          I'm a passionate 3D artist and game developer focused on immersive
          environments and interactive gameplay. With hands-on experience in
          Unreal Engine, 3D modeling, texturing, UV unwrapping and level design, I
          bring ideas to life across both 2D and 3D game projects. I also work
          with terrain generation tools like Gaea, adding realism and detail to
          large-scale environments.
        </motion.p>
      </div>

      {/* 4 Liquid Glass Cards Grid */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
