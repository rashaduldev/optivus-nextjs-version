"use client";

import AnimatedCounter from "@/components/AnimatedCounter";
import ArrowButton from "@/components/ArrowButton";
import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SmarterManagement: React.FC = () => {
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
          skewtext="Saves Environment"
          skewBg="bg-tertiary"
          alignment="left"
          title="Bringing change in the industry by making impactful solutions"
          description=""
        />

        {/* Main Layout */}
        <div className="flex flex-col xl:flex-row justify-between mt-10 lg:mt-22 items-center gap-10 xl:gap-0">
          {/* Left Content */}
          <article className="flex flex-col md:flex-row gap-6 items-center w-full">
            <div className="xl:w-[370px] w-full text-center md:text-left lg:mr-16">
              <div className="mx-auto md:mx-0 mb-10 md:mb-[60px]">
                <Image
                  src="/images/siteforge.svg"
                  alt="SiteForge Logo"
                  height={33}
                  width={176}
                  className="mx-auto md:mx-0"
                />
              </div>

              <h6 className="text-xl leading-7 tracking-[-0.5px] font-normal mb-9">
                Optivus helped SiteForge to integrate advanced{" "}
                <span className="text-primary">AI analytics</span> to optimize
                their energy consumption by{" "}
                <span className="text-primary">
                  <AnimatedCounter target={76} />%
                </span>{" "}
                last year.
              </h6>

              <p className="text-sm leading-6">
                By predicting energy demand and automating resource allocation,
                our tools help reduce waste and minimize carbon footprints.
              </p>

              <Link
                href="/about-us-v1"
                className="btn btn-primary w-fit mt-10 md:mt-18"
              >
                Read Full Story
              </Link>
            </div>

            {/* Middle Content */}
            <div className="relative max-w-[420px] w-full rounded-[40px] overflow-hidden group">
              <Image
                src="/images/smarter.avif"
                alt="Green Tree"
                width={418}
                height={398}
                className="object-cover rounded-3xl"
                priority
              />

              {/* Overlay Header */}
              <div className="absolute top-0 left-0 flex justify-between items-start gap-6 p-8 w-full">
                <div>
                  <h6 className="max-w-[220px] text-xl leading-8 font-medium">
                    Enabling Smarter Waste Management
                  </h6>
                  <p className="text-xs leading-5 opacity-60 text-text-light mt-2">
                    Expected Valuation
                  </p>
                </div>

                <Link
                  href="/about-v2"
                  className="inline-flex items-center justify-center"
                  aria-label="Read more about Smarter Waste Management"
                >
                  <ArrowButton padding="p-[30px]" />
                </Link>
              </div>

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 bg-light text-text-dark p-4 rounded-2xl shadow-lg max-w-[180px] animate-[float-diagonal_10s_ease-in-out_infinite]">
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
                    +<AnimatedCounter target={400} />%
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Right Content */}
          <aside className="flex flex-col sm:flex-row md:flex-row lg:flex-row xl:flex-col gap-10 xl:gap-0 xl:max-w-[312px] w-full">
            {/* First Card */}
            <div className="flex-1 p-0 md:p-8">
              <div className="w-14 h-14 p-3 bg-dark rounded-full flex items-center justify-center">
                <Image
                  src="/images/icons/world.svg"
                  alt="World icon"
                  className="w-[25px] h-[25px]"
                  height={24}
                  width={24}
                />
              </div>
              <h6 className="text-xl leading-7 font-medium tracking-[-0.5px] mt-5 mb-3">
                Analyze real-time data
              </h6>
              <p className="text-sm leading-6">
                Through real-time analytics and smart routing, our system
                optimizes logistics to cut fuel usage and lower emissions.
              </p>
            </div>

            <hr className="hidden xl:block border-dark my-10" />

            {/* Second Card */}
            <div className="flex-1 p-0 md:p-8">
              <div className="w-14 h-14 p-3 bg-dark rounded-full flex items-center justify-center">
                <Image
                  src="/images/icons/king.svg"
                  alt="Crown icon"
                  className="w-[25px] h-[25px]"
                  height={24}
                  width={24}
                />
              </div>
              <h6 className="text-xl leading-7 font-medium tracking-[-0.5px] mt-5 mb-3">
                Global sustainability goals
              </h6>
              <p className="text-sm leading-6">
                With AI-powered forecasting and adaptive controls, our tools ensure efficient energy use across facilities.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default SmarterManagement;
