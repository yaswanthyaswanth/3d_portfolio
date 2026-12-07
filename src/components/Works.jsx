import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { fadeIn, textVariant } from "../utils/motion";
import { github, frame } from "../assets";
import { projects } from "../constants";
import { SectionWrapper } from "../hoc";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  video,
  source_code_link,
}) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "0.80 end"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [3, 1]);

  return (
    <motion.div
      ref={cardRef}
      variants={fadeIn("up", "spring", index * 0.5, 0.75)}
      className="relative w-full overflow-hidden"
    >
      <Tilt
        options={{
          max: 25,
          scale: 1,
          speed: 450,
        }}
        className="liquid-glass-card p-6 sm:p-8 rounded-[28px] sm:w-[900px] w-full mx-auto"
      >
        <motion.div
          style={{ scale }}
          transition={{ type: "spring", stiffness: 200 }}
          className="relative w-full frame-container flex items-center justify-center"
        >
          {/* Frame image as an overlay */}
          <img
            src={frame}
            alt="phone-frame"
            className="w-full h-full object-contain absolute top-0 left-0 z-10 frame-image pointer-events-none"
          />

          {/* Video playing inside the frame */}
          {video ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-[70%] h-[80%] object-cover absolute video-inside-frame z-0"
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="w-[70%] h-[80%] object-cover absolute video-inside-frame z-0 bg-neutral-800 flex items-center justify-center">
              <p className="text-white font-mono text-sm">No Video Available</p>
            </div>
          )}

          {/* Link icon */}
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover z-20">
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className="w-10 h-10 rounded-full liquid-glass-pill flex justify-center items-center cursor-pointer hover:border-[#d4a373]/60 transition-all"
            >
              <img
                src={github}
                alt="source code"
                className="w-1/2 h-1/2 object-contain filter invert"
              />
            </div>
          </div>
        </motion.div>

        {/* Project details */}
        {name && (
          <div className="mt-6">
            <h3 className="font-serif text-white font-medium text-2xl">{name}</h3>
            {description && (
              <p className="mt-2 text-neutral-300 text-sm leading-relaxed font-light">
                {description}
              </p>
            )}
          </div>
        )}

        {tags && tags.length > 0 && tags[0].name !== "########" && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <p
                key={`${name}-${tag.name}`}
                className={`text-xs font-mono tracking-wider ${tag.color}`}
              >
                #{tag.name}
              </p>
            ))}
          </div>
        )}
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
        <motion.div variants={textVariant()}>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[1.5px] bg-[#d4a373]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a373] font-medium">
              04 — SELECTED WORK
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white font-medium tracking-tight">
            Projects<span className="text-[#d4a373]">.</span>
          </h2>
        </motion.div>

        <motion.p
          variants={fadeIn("left", "tween", 0.2, 1)}
          className="text-neutral-300 text-sm sm:text-base max-w-xl leading-relaxed font-light"
        >
          As a 3D artist and Unreal Engine developer, I specialize in creating
          immersive 3D gaming experiences — from VR survival games built for Meta
          Quest 3 to real-time interactive environments and custom AR experiences.
        </motion.p>
      </div>

      <div className="mt-10 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
