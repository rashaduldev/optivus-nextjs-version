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
        />
        <div className="mt-8 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <article
              key={index}
              className="rounded-4xl flex flex-col gap-6 border border-border p-8 shadow-md bg-dark"
            >
              <div>
                <Image
                  width={60}
                  height={60}
                  src={industry.icon}
                  alt={industry.alt}
                  className="w-[3.125vw] h-[3.125vw]"
                />
              </div>
              <div className="flex flex-col gap-4">
                <h6 className="text-2xl leading-[34px] font-medium tracking-[-0.5px]">
                  {industry.title}
                </h6>
                <span className="md:max-w-sm md:mx-auto text-text">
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
