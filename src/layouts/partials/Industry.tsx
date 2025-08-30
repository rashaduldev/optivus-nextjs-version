"use client";

import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";
import React from "react";
import { IndustryData } from "@/types";

interface Props {
  data: IndustryData;
}

const Industry: React.FC<Props> = ({ data }) => {
  const { header, industries } = data;

  return (
    <section 
      data-aos="fade-up"
      data-aos-duration="1000" className="section-sm">
      <div className="container">
        {header && (
          <SectionHeader
            skewtext={header.skewtext}
            skewBg={header.skewBg}
            textColor={header.textColor}
            alignment={(header.alignment as "left" | "center" | "right") ?? "left"}
            title={header.title ?? ""}
            description={header.description}
            rotateY={header.rotateY}
          />
        )}

        <div
        data-aos="fade-up"
        data-aos-duration="1000"
        className="mt-8 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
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
                <span className="text-sm leading-6">{industry.description}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industry;
