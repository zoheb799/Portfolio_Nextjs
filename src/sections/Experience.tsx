"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";

// Dynamic import to prevent SSR issues with `VerticalTimeline`
const VerticalTimeline = dynamic(
  () => import("react-vertical-timeline-component").then((mod) => mod.VerticalTimeline),
  { ssr: false }
);

const VerticalTimelineElement = dynamic(
  () => import("react-vertical-timeline-component").then((mod) => mod.VerticalTimelineElement),
  { ssr: false }
);

import 'react-vertical-timeline-component/style.min.css';

// Define types
type ExperienceItem = {
  companyName: string;
  companyLogo: string;
  position: string;
  duration: string;
  description: string;
  iconBg: string;
};

type ExperienceCardProps = {
  experience: ExperienceItem;
  index: number;
};

// Card component
const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, index }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <VerticalTimelineElement
      contentStyle={{ background: "#1d1836", color: "#fff" }}
      contentArrowStyle={{ borderRight: "7px solid  #232631" }}
      date={experience.duration}
      iconStyle={{ background: experience.iconBg }}
      icon={
        mounted ? (
          <div className="flex justify-center items-center w-full h-full overflow-hidden rounded-full">
            <Image
              src={experience.companyLogo}
              alt={experience.companyName}
              width={50}
              height={50}
              className="w-full h-full object-cover"
            />
          </div>
        ) : null
      }
      position={index % 2 === 0 ? "left" : "right"}
    >
      <div>
        <h3 className="text-white text-[24px] font-bold">
          {experience.position}
        </h3>
        <p className="text-secondary text-[16px] font-semibold" style={{ margin: 0 }}>
          {experience.companyName}
        </p>
      </div>
      <p className="mt-5 text-white-100 text-[14px] tracking-wider">
        {experience.description}
      </p>
    </VerticalTimelineElement>
  );
};

// Parent component
const Experience: React.FC = () => {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/experience", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load experience data");
        return response.json() as Promise<ExperienceItem[]>;
      })
      .then(setExperiences)
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <div>
      <motion.div>
        <p className="text-center text-secondary text-[16px]">
          What I have done so far
        </p>
        <h2 className="text-center text-white text-[32px] font-bold">
          Work Experience
        </h2>
      </motion.div>

      <div className="mt-20">
        <VerticalTimeline>
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} index={index} />
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
};

export default Experience;
