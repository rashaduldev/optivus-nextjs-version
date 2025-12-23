"use client";

import Image from "next/image";
import React from "react";
import { BrandData } from "@/types";

interface BrandSectionProps {
  data: BrandData;
  paddingT?: string;
  paddingB?: string;
  paddingLR?: string;
  text?:string;
}

const BrandSection: React.FC<BrandSectionProps> = ({
  data,
  paddingT,
  paddingB,
  paddingLR,
  text
}) => {
  return (
    <section
    data-aos="fade-right"
    data-aos-duration="1000"
      className={`${paddingT ?? "py-16 xl:py-20"} ${
        paddingB ?? "py-16 xl:py-20"
      } ${paddingLR ?? "px-4 md:px-5 lg:px-0 xl:px-7"}`}
    >
      <p className="text-center mb-11 leading-7">{text}</p>
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-y-8 gap-x-6.75">
          {data.brands.map((brand, index) => (
            <div key={index} className="flex items-center relative px-7">
              {index !== 0 && (
                <div className="hidden md:block absolute h-5 w-px bg-default/30 -left-3.25 border-r border-border"></div>
              )}
              <Image
                src={brand.src}
                alt={brand.alt}
                height={32}
                width={165}
                className="block w-41.25 h-8 object-contain object-center text-[12px] opacity-40 antialiased aspect-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
