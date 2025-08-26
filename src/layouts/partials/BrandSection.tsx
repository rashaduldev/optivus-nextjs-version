"use client";

import Image from "next/image";
import React from "react";

interface BrandSectionProps {
  paddingT?: string;
  paddingB?: string;
  paddingLR?: string;
}

const BrandSection: React.FC<BrandSectionProps> = ({paddingT,paddingB,paddingLR}) => {
  const brands = [
    { src: "/images/brands/brand1.svg", alt: "Brand Logo 1" },
    { src: "/images/brands/brand2.svg", alt: "Brand Logo 2" },
    { src: "/images/brands/brand3.svg", alt: "Brand Logo 3" },
    { src: "/images/brands/brand4.svg", alt: "Brand Logo 4" },
    { src: "/images/brands/brand5.svg", alt: "Brand Logo 5" },
  ];

  return (
    <section className={` ${paddingT ? paddingT : 'py-16 xl:py-20'} ${paddingB ? paddingB : 'py-16 xl:py-20'} ${paddingLR ? paddingLR : 'px-4 md:px-5 lg:px-0 xl:px-7'}`}>
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-y-8 gap-x-[27px]">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center relative px-7">
              {index !== 0 && (
                <div className="hidden md:block absolute h-[20px] w-px bg-default/30 -left-[13px] border-r-1 border-border"></div>
              )}
              <Image
                src={brand.src}
                alt={brand.alt}
                height={32}
                width={165}
                className="block w-[165px] h-[32px] object-contain object-center text-[12px] opacity-40 antialiased aspect-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
