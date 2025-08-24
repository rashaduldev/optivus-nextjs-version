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
      aria-label="Smarter Management Section"
    >
      <div className="container">
        <SectionHeader
          skewtext="Saves Environment"
          skewBg="bg-tertiary"
          alignment="left"
          title="Bringing change in the industry by making impactful solutions"
          description=""
        />
        <div className="flex flex-col xl:flex-row justify-between mt-25 items-center">
          <div className="flex flex-col md:flex-row justify-between gap-4 items-center">
            {/* Left Content */}
            <div className="max-w-[380px] mx-auto md:mx-0 md:mx-left w-full text-center md:text-left pr-20">
              <div className="mx-auto md:mx-0 mb-10 md:mb-[60px]">
                <Image
                  height={33}
                  width={176}
                  src="/images/siteforge.svg"
                  alt="siteforge"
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
              <span className="text-text">
                By predicting energy demand and automating resource allocation,
                our tools help reduce waste and minimize carbon footprints.
              </span>
              <Link
                href="/about-us-v1"
                className="btn btn-primary w-fit mt-10 md:mt-20"
              >
                Read Full Story
              </Link>
            </div>

            {/* Middle Content */}
            <div className="max-w-[420px] md:min-w-[300px] lg:min-w-[420px] mx-0 lg:mx-right w-full relative overflow-hidden rounded-[40px] group my-5">
              <Image
                height={400}
                width={100}
                src="/images/smarter.avif"
                alt="Green Tree"
                className="w-full object-cover rounded-3xl"
              />
              <div className="absolute top-0 flex justify-between items-start gap-6 p-8 w-full">
                {/* Text Block */}
                <div>
                  <h6 className="max-w-[220px] text-2xl leading-[34px] font-medium">
                    Enabling Smarter Waste Management
                  </h6>
                  <span className="text-sm opacity-60 text-text-light mt-2">
                    Expected Valuation
                  </span>
                </div>
                {/* Arrow Button */}
                <Link
                  href="/about-v2"
                  className="min-w-[3.125vw] min-h-[3.125vw] top-[20px]"
                >
                  <ArrowButton padding={"p-[30px]"} />
                </Link>
              </div>

              {/* Animated Floating Card */}
              <div className="absolute bottom-6 left-6 bg-light text-text-dark p-4 rounded-2xl shadow-lg max-w-[180px] animate-[float-diagonal_10s_ease-in-out_infinite]">
                <div className="flex flex-col gap-4">
                  <div>
                    <h6 className="font-semibold text-text-dark leading-[34px]">
                      Results:
                    </h6>
                    <span className="text-sm text-text-dark opacity-60">
                      Improvement saw in recycling rates
                    </span>
                  </div>
                  <h4 className="bg-tertiary w-auto rounded-xl text-center p-2 text-text-light font-medium">
                    +<AnimatedCounter target={400} />%
                  </h4>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="max-w-[302px] mx-auto w-full flex flex-col sm:flex-row md:flex-row lg:flex-row xl:flex-col sm:max-w-full xl:max-w-[302px] md:gap-15">
            {/* First Card */}
            <div className="p-0 md:p-8">
              <div className="w-14 h-14 p-3 bg-dark rounded-full flex items-center justify-center">
                <Image
                  height={24}
                  width={24}
                  src="/images/icons/world.svg"
                  alt="world icon"
                />
              </div>
              <h6 className="text-2xl leading-[34px] font-medium tracking-[-0.5px] mt-6 mb-4">
                Analyze real-time data
              </h6>
              <span className="text-text">
                Through real-time analytics and smart routing, our system
                optimizes logistics to cut fuel usage and lower emissions.
              </span>
            </div>

            <hr className="text-dark my-10 md:my-0" />

            {/* Second Card */}
            <div className="p-0 md:p-8">
              <div className="w-14 h-14 p-3 bg-dark rounded-full flex items-center justify-center">
                <Image
                  height={24}
                  width={24}
                  src="/images/icons/king.svg"
                  alt="king icon"
                />
              </div>
              <h6 className="text-2xl leading-[34px] font-medium tracking-[-0.5px] mt-6 mb-4">
                Global sustainability goals
              </h6>
              <span className="text-text">
                With AI-powered forecasting and adaptive controls, our tools
                ensure efficient energy use across facilities.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmarterManagement;
