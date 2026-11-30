import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const renders = [
  {
    id: "buildings",
    src: "/images/360_gallery/360_1.jpg",
    title: "360° Architectural Buildings",
  },
  {
    id: "penthouse",
    src: "/panoramas/Penthouse/garden_area.jpg",
    title: "Penthouse Garden Archviz",
  },
  {
    id: "garage",
    src: "/images/projects/project1.jpg",
    title: "Garage Archviz",
  },
];

const CinematicBackground = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % renders.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-primary">
      <AnimatePresence initial={false}>
        <motion.div
          key={renders[currentIndex].id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={renders[currentIndex].src}
            alt={renders[currentIndex].title}
            className="w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.12] saturate-[0.75] sepia-[0.15]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Warm Obsidian Palette Grade & Soft Shade Bands */}
      <div className="absolute inset-0 bg-[#080604]/35 mix-blend-multiply" />

      {/* Top soft shade band for navbar */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 via-black/35 to-transparent" />

      {/* Radial vignette so center artwork glows subtly while keeping UI crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(2,2,3,0.55)_70%,rgba(2,2,3,0.88)_100%)]" />

      {/* Bottom soft shade band */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Subtle fine film grain / scanline styling */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
    </div>
  );
};

export default CinematicBackground;
