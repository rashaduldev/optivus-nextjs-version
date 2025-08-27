"use client";

import SectionHeader from "@/components/SectionHeader";
import { IndustryCard } from "@/types";
import Image from "next/image";
import React from "react";

const industries: IndustryCard[] = [
  {
    title: "Healthcare Industry",
    description:
      "AI diagnostics, patient management, and predictive health analytics.",
    icon: "/images/health-care.svg",
    alt: "Healthcare Icon",
  },
  {
    title: "Retail Business",
    description:
      "Smart logistics, supply chain automation, and real-time inventory.",
    icon: "/images/retail.svg",
    alt: "Retail Icon",
  },
  {
    title: "Education Industry",
    description:
      "Personalized learning tools, adaptive assessments, and virtual tutoring.",
    icon: "/images/education.svg",
    alt: "Education Icon",
  },
  {
    title: "Finance Management",
    description:
      "Renewable energy grids, emission monitoring, and sustainable resources.",
    icon: "/images/finance.svg",
    alt: "Finance Icon",
  },
];

const Industry: React.FC = () => {
  return (
    <section className="section-sm">
      <div className="container">
        <SectionHeader
          skewtext="Key Sectors"
          skewBg="bg-secondary"
          textColor="text-text-light"
          alignment="left"
          title="Industries we worked on"
          description="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits."
          rotateY="skew-y-6"
        />
        <div className="mt-8 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <article
              key={index}
              className="rounded-4xl border border-border p-6 shadow-md bg-dark"
            >
                <Image
                  width={60}
                  height={60}
                  src={industry.icon}
                  alt={industry.alt}
                  className="w-[60px] h-[60px]"
                />
              <div className="mt-5">
                <h6 className="text-xl leading-[34px] font-medium tracking-[-0.5px] mb-3">
                  {industry.title}
                </h6>
                <span className=" text-sm leading-6">
                  {industry.description}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industry;
