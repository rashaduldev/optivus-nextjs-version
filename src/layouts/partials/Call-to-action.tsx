"use client";

import AnimatedCounter from "@/components/AnimatedCounter";
import { Call_to_action } from "@/types";
import Link from "next/link";
import React from "react";

interface Props {
  data: Call_to_action;
}

const CallToAction: React.FC<Props> = ({ data }) => {
  if (!data.enable) return null; // safety check

  return (
    <section
      data-aos="fade-up"
      data-aos-duration="1000"
      className="section-sm xl:pb-[120px]"
    >
      <style>
        {`
          @keyframes bgzoom {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
        `}
      </style>

      <div className="container rounded-4xl border border-border relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/ai-bg.svg')",
            animation: "bgzoom 8s ease-in-out infinite",
            transformOrigin: "center",
            zIndex: 0,
          }}
        >
          <div className="absolute inset-0 bg-light/40 opacity-5"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col lg:flex-row gap-20 lg:gap-10 items-center justify-between md:p-15 p-8">
          <div className="max-w-[500px] text-center lg:text-left">
            <h4
              data-aos="fade-up"
              data-aos-duration="1000"
              className="lg:tracking-[-1.5px] mb-4"
            >
              {data.title}
            </h4>
            <p data-aos="fade-up" data-aos-duration="1000" className="mb-6">
              {data.description}
            </p>

            {data.button?.enable && (
              <Link
                data-aos="fade-up"
                data-aos-duration="1000"
                href={data.button.link}
                className="btn btn-primary mx-auto lg:mx-0 w-fit"
                rel="noopener noreferrer"
              >
                {data.button.label}
              </Link>
            )}
          </div>

          {/* Right Image & Bar */}
          <div className="flex flex-col lg:flex-row items-center gap-10">
            {/* Bar Cards */}
            <div
            data-aos="fade-up"
              data-aos-duration="1000"
            className="flex flex-row gap-2 sm:gap-4 md:gap-6 items-end">
              {/* Bar 1 */}
              <div className="relative w-[100px] sm:w-[110px] lg:w-[142px] h-[114px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-secondary">
                <div className="px-[5px] pb-4 flex flex-col justify-between">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-dark rounded-3xl"></div>
                  <div className="flex flex-col items-center">
                    <h5 className="text-3xl font-medium text-text-dark">
                      <AnimatedCounter target={30} />%
                    </h5>
                    <span className="text-xs text-text-dark opacity-[0.6]">
                      Cost Saving
                    </span>
                  </div>
                </div>
              </div>

              {/* Bar 2 */}
              <div className="relative w-[100px] sm:w-[110px] lg:w-[142px] h-[285px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-tertiary">
                <div className="px-[5px] pb-4 flex flex-col justify-between">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-dark rounded-3xl"></div>
                  <div className="flex flex-col items-center">
                    <h4 className="text-3xl font-medium text-text-dark">
                      <AnimatedCounter target={75} />%
                    </h4>
                    <span className="text-xs text-text-dark opacity-[0.6]">
                      Success Rate
                    </span>
                  </div>
                </div>
              </div>

              {/* Bar 3 */}
              <div className="relative w-[100px] sm:w-[110px] lg:w-[142px] h-[380px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-quinary">
                <div className="px-[5px] pb-4 flex flex-col justify-between">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-dark rounded-3xl"></div>
                  <div className="flex flex-col items-center">
                    <h4 className="text-3xl font-medium text-text-dark">
                      <AnimatedCounter target={10} />
                      k+
                    </h4>
                    <span className="text-xs text-text-dark opacity-[0.6]">
                      Deployments
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
