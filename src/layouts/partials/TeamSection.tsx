"use client";

import Image from "next/image";
import React from "react";

type TeamMember = {
  name: string;
  role: string;
  img: string;
};

const teamMembers: TeamMember[] = [
  { name: "Floyd Miles", role: "Web Designer", img: "/images/team/team-1.avif" },
  { name: "Leslie Alexander", role: "UI/UX Designer", img: "/images/team/team-2.avif" },
  { name: "Jenny Wilson", role: "Frontend Developer", img: "/images/team/team-3.avif" },
  { name: "Cameron Williamson", role: "Backend Developer", img: "/images/team/team-4.avif" },
  { name: "Kristin Watson", role: "Project Manager", img: "/images/team/team-1.avif" },
  { name: "Robert Fox", role: "QA Engineer", img: "/images/team/team-2.avif" },
  { name: "Esther Howard", role: "Marketing Lead", img: "/images/team/team-3.avif" },
  { name: "Devon Lane", role: "Business Analyst", img: "/images/team/team-4.avif" },
];

const TeamSection: React.FC = () => {
  return (
    <div
      className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      {teamMembers.map((member, idx) => (
        <div
          key={idx}
          className="relative flex-1 w-full xl:max-w-[302px] h-[400px] rounded-3xl overflow-hidden bg-text-light team-card group"
        >
          {/* Image */}
          <Image
            src={member.img}
            alt={member.name}
            className="w-full h-full object-cover xl:grayscale xl:group-hover:grayscale-0 transition-all duration-500 -z-10"
            fill
            style={{ objectFit: "cover" }}
          />

          {/* Border overlay */}
          <div className="absolute inset-0 z-10 rounded-3xl pointer-events-none transition-all duration-500 border-4 xl:border-transparent xl:group-hover:border-white"></div>

          {/* Gradient overlay */}
          <div
            className="absolute inset-x-0 bottom-0 z-20 p-6"
            style={{
              height: "154px",
              background: `linear-gradient(0deg, rgb(41, 48, 57) 19.3177%, rgba(35, 41, 48, 0) 100%)`,
            }}
          ></div>

          {/* Text content */}
          <div className="absolute inset-x-0 bottom-0 z-30 p-6 text-left">
            <h5>{member.name}</h5>
            <p className="sm text-default">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamSection;
