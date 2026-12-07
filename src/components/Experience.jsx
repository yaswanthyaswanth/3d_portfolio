import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.02) 40%, rgba(3, 3, 6, 0.7) 100%)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow:
          "inset 0 1px 2px 0 rgba(255, 255, 255, 0.4), 0 20px 45px -10px rgba(0, 0, 0, 0.75)",
        borderRadius: "24px",
        color: "#fff",
        padding: "24px 28px",
      }}
      contentArrowStyle={{ borderRight: "7px solid rgba(255, 255, 255, 0.2)" }}
      date={experience.date}
      iconStyle={{
        background: "rgba(5, 5, 8, 0.85)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.22)",
        boxShadow: "0 0 25px rgba(0, 0, 0, 0.8)",
      }}
      icon={
        <div className="flex justify-center items-center w-full h-full rounded-full overflow-hidden p-2">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-full h-full object-contain filter brightness-95"
          />
        </div>
      }
    >
      <div>
        <h3 className="font-mono text-sm sm:text-base font-semibold tracking-wider text-neutral-100 uppercase">
          {experience.title}
        </h3>
        <p
          className="font-mono text-xs tracking-wider text-neutral-400 uppercase mt-1"
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      {experience.points && experience.points.length > 0 && (
        <ul className="mt-4 list-disc ml-5 space-y-2">
          {experience.points.map((point, index) => (
            <li
              key={`experience-point-${index}`}
              className="text-neutral-300 text-xs sm:text-[13px] leading-relaxed font-light pl-1 tracking-normal"
            >
              {point}
            </li>
          ))}
        </ul>
      )}
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        {/* Kicker */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-6 h-[1.5px] bg-[#d4a373]" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a373] font-medium">
            02 — TRAJECTORY
          </span>
        </div>

        {/* Heading */}
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white font-medium tracking-tight">
            Education & work experience<span className="text-[#d4a373]">.</span>
          </h2>
          <div className="w-10 h-10 rounded-full border border-[#d4a373]/30 hidden sm:flex items-center justify-center">
            <div className="w-6 h-6 rounded-full border border-[#d4a373]/20" />
          </div>
        </div>
      </motion.div>

      <div className="mt-16 flex flex-col">
        <VerticalTimeline lineColor="rgba(255, 255, 255, 0.12)">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
