'use client';

import AnimatedCounter from '@/components/AnimatedCounter';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const SmarterManagement: React.FC = () => {
  return (
    <section
      className="px-2 lg:px-[30px] pt-15 lg:pt-[100px] pb-10 lg:pb-[60px]"
      data-aos="fade-up"
      data-aos-duration="1000"
      aria-label="Smarter Management Section"
    >
      <div className="container">
        {/* Header */}
        <div className="text-center md:text-left mb-10 lg:mb-[100px]">
          <div className="inline-block relative bg-tertiary px-6 py-1 mt-2 skew-x-[-20deg] before:content-[''] before:absolute before:top-[43%] before:-right-[6px] before:w-[10px] before:h-[12px] before:bg-white before:rotate-[140deg] before:[clip-path:polygon(100%_0,0_100%,100%_100%)]">
            <span className="inline-block skew-x-[20deg] font-semibold text-text-dark tracking-wide">
              Saves Environment
            </span>
          </div>
          <h2 className="font-semibold max-w-[790px] tracking-[-1.5px]">
            Bringing change in the industry by making impactful solutions
          </h2>
        </div>

        <div className="flex flex-col md:flex-wrap lg:flex-row lg:justify-between md:justify-center items-center gap-6 lg:gap-0">
          {/* Left Content */}
          <div className="max-w-[380px] w-full text-center md:text-left">
            <div className="mx-auto md:mx-0 mb-10 md:mb-[60px]">
              <Image height={33} width={176} src="/images/siteforge.svg" alt="siteforge" className="mx-auto md:mx-0" />
            </div>
                <h6 className="text-2xl leading-[34px] tracking-[-0.5px] font-normal mb-10">
                  Optivus helped SiteForge to integrate advanced{' '}
                  <span className="text-primary">AI analytics</span> to optimize their
                  energy consumption by{' '}
                  <span className="text-primary">
                     <AnimatedCounter target={76}/>%</span> last year.
                </h6>
                <span className="text-default">
                  By predicting energy demand and automating resource allocation,
                  our tools help reduce waste and minimize carbon footprints.
                </span>
              <Link href="/about-us-v1" className="btn btn-primary w-fit mt-10 md:mt-20">
                Read Full Story
              </Link>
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
                <h6 className="max-w-[220px] text-2xl leading-[34px] font-medium">Enabling Smarter Waste Management</h6>
                <span className="text-sm opacity-60 text-text-light mt-2">Expected Valuation</span>
              </div>
              {/* Arrow Button */}
              <Link href="/about-v2" className="min-w-[3.125vw] min-h-[3.125vw] top-[20px]">
                <Image height={100} width={100} src="/images/icons/arrow.svg" alt="arrow button" />
              </Link>
            </div>

            {/* Animated Floating Card */}
            <div
              className="absolute bottom-6 left-6 bg-light text-text-dark p-4 rounded-2xl shadow-lg max-w-[180px] animate-[float-diagonal_10s_ease-in-out_infinite]"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h6 className="font-semibold text-text-dark leading-[34px]">Results:</h6>
                  <span className="text-sm text-text-dark opacity-60">
                    Improvement saw in recycling rates
                  </span>
                </div>
                <h4 className="bg-tertiary w-auto rounded-xl text-center p-2 text-text-light font-medium">
                   +<AnimatedCounter target={400}/>%
                </h4>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="max-w-[302px] w-full flex flex-col sm:flex-row md:flex-row lg:flex-row xl:flex-col sm:max-w-full xl:max-w-[302px] md:gap-15">
            {/* First Card */}
            <div className="p-8">
              <div className="w-14 h-14 bg-dark rounded-full flex items-center justify-center">
                <Image height={24} width={24} src="/images/icons/world.svg" alt="world icon" />
              </div>
                <h6 className='text-2xl leading-[34px] font-medium tracking-[-0.5px] mt-6 mb-4'>Analyze real-time data</h6>
                <span className="text-default">
                  Through real-time analytics and smart routing, our system
                  optimizes logistics to cut fuel usage and lower emissions.
                </span>
            </div>

            <hr className="text-dark" />

            {/* Second Card */}
            <div className="p-8">
              <div className="w-14 h-14 bg-dark rounded-full flex items-center justify-center">
                <Image height={24} width={24} src="/images/icons/king.svg" alt="king icon" />
              </div>
                <h6 className='text-2xl leading-[34px] font-medium tracking-[-0.5px] mt-6 mb-4'>Global sustainability goals</h6>
                <span className="text-default">
                  With AI-powered forecasting and adaptive controls, our tools ensure efficient energy use across facilities.
                </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmarterManagement;
