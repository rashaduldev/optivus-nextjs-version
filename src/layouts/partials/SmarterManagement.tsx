'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const SmarterManagement: React.FC = () => {
  return (
    <section
      className="section-sm"
      data-aos="fade-up"
      data-aos-duration="1000"
      aria-label="Smarter Management Section"
    >
      <div className="container flex flex-col gap-10 md:gap-[100px]">
        {/* Header */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-4xl font-bold">
            Bringing change in the industry by making impactful solutions
          </h2>
          <span
            className="inline-block mt-2 bg-[#70DB80] text-text-dark px-3 py-1 -rotate-[6deg] font-semibold"
          >
            Saves Environment
          </span>
        </div>

        <div className="flex flex-col md:flex-wrap lg:flex-row lg:justify-between md:justify-center items-center gap-6 lg:gap-0">
          {/* Left Content */}
          <div className="max-w-[380px] w-full flex flex-col gap-8 md:gap-15 text-center md:text-left">
            <div className="mx-auto md:mx-0">
              <Image height={100} width={100} src="/images/siteforge.svg" alt="siteforge" className="mx-auto md:mx-0" />
            </div>
            <div className="flex flex-col gap-10 md:gap-20">
              <div className="flex flex-col gap-10">
                <h5 className="text-base md:text-lg">
                  Optivus helped SiteForge to integrate advanced{' '}
                  <span className="text-quaternary">AI analytics</span> to optimize their
                  energy consumption by{' '}
                  <span className="counter text-quaternary font-bold" data-target={76}>
                    0
                  </span>
                  <span className="text-quaternary font-bold">%</span> last year.
                </h5>
                <span className="text-default">
                  By predicting energy demand and automating resource allocation,
                  our tools help reduce waste and minimize carbon footprints.
                </span>
              </div>
              <Link href="/about-us-v1" className="btn-primary">
                Read Full Story
              </Link>
            </div>
          </div>

          {/* Middle Content */}
          <div className="max-w-[420px] w-full relative overflow-hidden rounded-[40px] group">
            <Image
              height={100}
                width={100}
              src="/images/smarter.avif"
              alt="Green Tree"
              className="w-full object-cover rounded-3xl"
            />
            <div className="absolute top-0 flex justify-between items-start gap-6 p-8 w-full">
              {/* Text Block */}
              <div>
                <h5 className="max-w-[220px]">Enabling Smarter Waste Management</h5>
                <span className="sm opacity-60 mt-2">Expected Valuation</span>
              </div>
              {/* Arrow Button */}
              <Link href="/about-v2" className="min-w-[3.125vw] min-h-[3.125vw] top-[20px]">
                <Image height={100} width={100} src="/images/icons/arrow.svg" alt="arrow button" />
              </Link>
            </div>

            {/* Animated Floating Card */}
            <div
              className="absolute bottom-6 left-6 bg-quinary text-text-dark p-4 rounded-2xl shadow-lg max-w-[180px] animate-[float-diagonal_10s_ease-in-out_infinite]"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h6 className="font-semibold text-text-dark">Results:</h6>
                  <span className="sm text-text-dark opacity-60">
                    Improvement saw in recycling rates
                  </span>
                </div>
                <h4 className="bg-[#70DB80] w-auto rounded-xl text-center p-2 text-text-light">
                  +<span className="counter" data-target={400}>0</span>%
                </h4>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="max-w-[302px] w-full flex flex-col xl:flex-col md:flex-row lg:flex-row md:max-w-full xl:max-w-[302px] gap-15">
            {/* First Card */}
            <div className="flex flex-col items-start p-8 gap-6">
              <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center">
                <Image height={100} width={100} src="/images/icons/world.svg" alt="world icon" />
              </div>
              <div className="flex flex-col gap-4">
                <h5>Analyze real-time data</h5>
                <span className="text-default">
                  Through real-time analytics and smart routing, our system
                  optimizes logistics to cut fuel usage and lower emissions.
                </span>
              </div>
            </div>

            <hr className="text-default/10" />

            {/* Second Card */}
            <div className="flex flex-col items-start p-8 gap-6">
              <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center">
                <Image height={100} width={100} src="/images/icons/king.svg" alt="king icon" />
              </div>
              <div className="flex flex-col gap-4">
                <h5>Global sustainability goals</h5>
                <span className="text-default">
                  With AI-powered forecasting and adaptive controls, our tools ensure efficient energy use across facilities.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmarterManagement;
