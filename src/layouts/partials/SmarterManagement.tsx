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
        <div className="flex flex-col xl:flex-row justify-between mt-25 items-center gap-10 xl:gap-0">
          {/* Left Content */}
          <article className="flex flex-col md:flex-row gap-6 items-center xl:items-start w-full xl:max-w-[780px]">
            <div className="max-w-[380px] w-full text-center md:text-left md:pr-20">
              <div className="mx-auto md:mx-0 mb-10 md:mb-[60px]">
                <Image
                  src="/images/siteforge.svg"
                  alt="SiteForge Logo"
                  height={33}
                  width={176}
                  className="mx-auto md:mx-0"
                />
              </div>

              <h6 className="text-2xl leading-[34px] tracking-[-0.5px] font-normal mb-10">
                Optivus helped SiteForge to integrate advanced{" "}
                <span className="text-primary">AI analytics</span> to optimize
                their energy consumption by{" "}
                <span className="text-primary">
                  <AnimatedCounter target={76} />%
                </span>{" "}
                last year.
              </h6>

              <p className="text-text">
                By predicting energy demand and automating resource allocation,
                our tools help reduce waste and minimize carbon footprints.
              </p>

              <Link
                href="/about-us-v1"
                className="btn btn-primary w-fit mt-10 md:mt-20"
              >
                Read Full Story
              </Link>
            </div>

            {/* Middle Content */}
            <div className="relative max-w-[420px] w-full rounded-[40px] overflow-hidden group my-5">
              <Image
                src="/images/smarter.avif"
                alt="Green Tree"
                width={420}
                height={400}
                className="w-full h-auto object-cover rounded-3xl"
                priority
              />

              {/* Overlay Header */}
              <div className="absolute top-0 left-0 flex justify-between items-start gap-6 p-8 w-full">
                <div>
                  <h6 className="max-w-[220px] text-2xl leading-[34px] font-medium">
                    Enabling Smarter Waste Management
                  </h6>
                  <p className="text-sm opacity-60 text-text-light mt-2">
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
                    <h6 className="font-semibold text-text-dark leading-[34px]">
                      Results:
                    </h6>
                    <p className="text-sm text-text-dark opacity-60">
                      Improvement saw in recycling rates
                    </p>
                  </div>
                  <h4 className="bg-tertiary rounded-xl text-center p-2 text-text-light font-medium">
                    +<AnimatedCounter target={400} />%
                  </h4>
                </div>
              </div>
            </div>
          </article>

          {/* Right Content */}
          <aside className="flex flex-col sm:flex-row md:flex-row lg:flex-row xl:flex-col gap-10 xl:gap-0 max-w-[302px] w-full">
            {/* First Card */}
            <div className="flex-1 p-0 md:p-8">
              <div className="w-14 h-14 p-3 bg-dark rounded-full flex items-center justify-center">
                <Image
                  src="/images/icons/world.svg"
                  alt="World icon"
                  height={24}
                  width={24}
                />
              </div>
              <h6 className="text-2xl leading-[34px] font-medium tracking-[-0.5px] mt-6 mb-4">
                Analyze real-time data
              </h6>
              <p className="text-text">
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
                  height={24}
                  width={24}
                />
              </div>
              <h6 className="text-2xl leading-[34px] font-medium tracking-[-0.5px] mt-6 mb-4">
                Global sustainability goals
              </h6>
              <p className="text-text">
                With AI-powered forecasting and adaptive controls, our tools
                ensure efficient energy use across facilities.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default SmarterManagement;
