'use client';

import Image from 'next/image';
import React from 'react';

const BrandSection: React.FC = () => {
  const brands = [
    { src: '/images/brands/brand1.svg', alt: 'Brand Logo 1' },
    { src: '/images/brands/brand2.svg', alt: 'Brand Logo 2' },
    { src: '/images/brands/brand3.svg', alt: 'Brand Logo 3' },
    { src: '/images/brands/brand4.svg', alt: 'Brand Logo 4' },
    { src: '/images/brands/brand5.svg', alt: 'Brand Logo 5' },
  ];

  return (
    <section
      className="@@padding-t @@padding-b px-[30px]"
      data-aos="fade-right"
      data-aos-offset="300"
      data-aos-easing="ease-in-sine"
      aria-label="Brands Section"
    >
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-y-8 gap-x-[27px]">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center relative px-7">
              {/* Divider line for all except the first brand */}
              {index !== 0 && (
                <div className="hidden md:block absolute h-[20px] w-px bg-default/30 -left-[13px]"></div>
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
