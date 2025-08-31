"use client";

import AnimatedCounter from "@/components/AnimatedCounter";
import ArrowButton from "@/components/ArrowButton";
import SectionHeader from "@/components/SectionHeader";
import { SmartManagementData } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useEffect } from "react";

interface Props {
  data: SmartManagementData;
}

const SmarterManagement: React.FC<Props> = ({ data }) => {
  const scanLightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scanLight = scanLightRef.current;
    if (!scanLight) return;
    const animate = () => {
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  const { header, leftCard, middleCard, rightCards } = data;

  return (
    <section
      className="px-2 pt-15 lg:pt-[100px] pb-10 lg:pb-[60px]"
      data-aos="fade-up"
      data-aos-duration="1000"
      aria-labelledby="smarter-management-title"
    >
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          skewtext={header.skewtext}
          skewBg={header.skewBg}
          alignment="left"
          title={header.title}
          description={header.description || ""}
        />

        <div className="flex flex-col xl:flex-row justify-between mt-10 lg:mt-22 items-center gap-10 xl:gap-0">
          {/* Left Card */}
          <article className="flex flex-col md:flex-row gap-6 items-center w-full">
            <div className="xl:w-[370px] w-full text-center md:text-left lg:mr-16">
              <div className="mx-auto md:mx-0 mb-10 md:mb-[60px]">
                <Image
                  src={leftCard.image}
                  alt={leftCard.alt}
                  height={33}
                  width={176}
                  className="mx-auto md:mx-0"
                />
              </div>

              <h6 className="text-xl leading-7 tracking-[-0.5px] font-normal mb-9">
                {leftCard.text.split("{{counter}}")[0]}
                <span className="text-primary">
                  <AnimatedCounter target={leftCard.counter} />%
                </span>
                {leftCard.text.split("{{counter}}")[1] || ""}
              </h6>

              <p className="text-sm leading-6">{leftCard.description}</p>

              <Link
                data-aos="fade-up"
                data-aos-duration="1000"
                href={leftCard.buttonLink}
                className="btn btn-primary w-fit mt-10 md:mt-18"
              >
                {leftCard.buttonText}
              </Link>
            </div>

            {/* Middle Card */}
            <div className="relative max-w-[420px] w-full rounded-[40px] overflow-hidden group">
              <Image
                src={middleCard.image}
                alt={middleCard.alt}
                width={418}
                height={398}
                className="object-cover rounded-3xl"
                priority
              />

              <div className="absolute top-0 left-0 flex justify-between items-start gap-6 p-8 w-full">
                <div>
                  <h6 className="max-w-[220px] text-xl leading-8 font-medium">
                    {middleCard.overlayTitle}
                  </h6>
                  <p className="text-xs leading-5 opacity-60 text-text-light mt-2">
                    {middleCard.overlayText}
                  </p>
                </div>

                <Link
                  href={middleCard.buttonLink}
                  className="inline-flex items-center justify-center"
                  aria-label="Read more"
                >
                  <ArrowButton padding="p-[30px]" />
                </Link>
              </div>

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 bg-light text-text-dark p-4 rounded-2xl shadow-lg max-w-[180px] animate-[float-updown_6s_ease-in-out_infinite]">
                <div className="flex flex-col gap-4">
                  <div>
                    <h6 className="text-lg font-semibold text-text-dark leading-7">
                      Results:
                    </h6>
                    <p className="text-xs leading-[21px] text-text-dark opacity-60">
                      Improvement saw in recycling rates
                    </p>
                  </div>
                  <p className="bg-tertiary text-3xl rounded-xl text-center p-[8px] text-text-light font-medium">
                    +<AnimatedCounter target={middleCard.floatingCardValue} />%
                  </p>
                </div>
              </div>
            </div>
          </article>
          {/* Right Cards */}
          <aside className="flex flex-col sm:flex-row md:flex-row lg:flex-row xl:flex-col gap-10 xl:gap-0 xl:max-w-[312px] w-full">
            {rightCards.map((card, idx) => (
              <React.Fragment key={idx}>
                <div className="flex-1 p-0 md:p-8">
                  <div className="w-14 h-14 p-3 bg-dark rounded-full flex items-center justify-center">
                    <Image
                      src={card.icon}
                      alt={card.title + " icon"}
                      className="w-[25px] h-[25px]"
                      height={24}
                      width={24}
                    />
                  </div>
                  <h6 className="text-xl leading-7 font-medium tracking-[-0.5px] mt-5 mb-3">
                    {card.title}
                  </h6>
                  <p className="text-sm leading-6">{card.text}</p>
                </div>
                {idx !== rightCards.length - 1 && (
                  <hr className="hidden xl:block border-t border-border my-14" />
                )}
              </React.Fragment>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default SmarterManagement;
