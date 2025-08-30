"use client";
import { TeamMember } from "@/types";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const teamMembers: TeamMember[] = [
  {
    name: "Floyd Miles",
    role: "Web Designer",
    img: "/images/team/team-1.avif",
  },
  {
    name: "Leslie Alexander",
    role: "UI/UX Designer",
    img: "/images/team/team-2.avif",
  },
  {
    name: "Jenny Wilson",
    role: "Frontend Developer",
    img: "/images/team/team-3.avif",
  },
  {
    name: "Cameron Williamson",
    role: "Backend Developer",
    img: "/images/team/team-4.avif",
  },
  {
    name: "Kristin Watson",
    role: "Project Manager",
    img: "/images/team/team-1.avif",
  },
  {
    name: "Robert Fox",
    role: "QA Engineer",
    img: "/images/team/team-2.avif",
  },
  {
    name: "Esther Howard",
    role: "Marketing Lead",
    img: "/images/team/team-3.avif",
  },
  {
    name: "Devon Lane",
    role: "Business Analyst",
    img: "/images/team/team-4.avif",
  },
];
interface TeamProps {
  id?: string;
}

const Team: React.FC<TeamProps> = ({ id }) => {
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      const teamid = document.getElementById("teamSection");
      if (teamid) {
        visibleCount;
      } else {
        setVisibleCount(8);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [visibleCount]);
  return (
    <div
      id={id}
      className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      {teamMembers.slice(0, visibleCount).map((member, idx) => (
        <div
          key={idx}
          className="relative flex-1 w-full xl:max-w-[302px] h-[400px] rounded-3xl overflow-hidden team-card group"
        >
          <Image
            src={member.img}
            alt={member.name}
            className="w-full h-full object-cover xl:grayscale xl:group-hover:grayscale-0 transition-all duration-500 -z-10"
            fill
            style={{ objectFit: "cover" }}
          />

          {/* Border overlay */}
          <div className="absolute inset-0 z-10 rounded-3xl pointer-events-none transition-all duration-500 border-4 border-light xl:border-transparent xl:group-hover:border-light"></div>

          {/* Gradient overlay */}
          <div
            className="absolute inset-x-0 bottom-0 z-20 p-6"
            style={{
              height: "154px",
              background: `linear-gradient(0deg, rgb(41, 48, 57) 19.3177%, rgba(35, 41, 48, 0) 100%)`,
            }}
          ></div>
          {/* content */}
          <div className="absolute inset-x-0 bottom-0 z-30 p-6 text-left">
            <h5 className="text-xl leading-7 font-medium">{member.name}</h5>
            <p className="text-xs leading-5">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Team;
