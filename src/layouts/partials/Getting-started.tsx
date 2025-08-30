"use client";
import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { GettingStartedData } from "@/types";

interface Props {
  data: GettingStartedData;
}

function SkewShape({
  skewText,
  skewRotate,
  bgColorClass,
}: {
  skewText: string;
  skewRotate: string;
  bgColorClass: string;
}) {
  return (
    <div className={`inline-block ${skewRotate}`}>
      <div
        className={`inline-block relative px-8 py-1 mt-2 skew-x-[-20deg] -skew-y-1 before:content-[''] before:absolute before:top-[68%] before:-right-[5px] before:w-[10px] before:h-[12px] before:bg-light before:rotate-[140deg] before:[clip-path:polygon(100%_0,0_100%,100%_100%)] ${
          bgColorClass ? bgColorClass : ""
        }`}
      >
        <p className="inline-block skew-x-[20deg] text-xl leading-8 font-medium text-text-dark">
          {skewText}{" "}
        </p>
      </div>
    </div>
  );
}

function ResultButton() {
  return (
    <button
      type="button"
      className="btn btn-secondary w-full text-center bg-tertiary text-text-light border-none text-3xl leading-10 font-medium"
    >
      +<AnimatedCounter target={400} />%
    </button>
  );
}

export default function GettingStarted({ data }: Props) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  useEffect(() => {
    setOpenIndex(0);
  }, []);

  const items = useMemo(() => data.steps, [data.steps]);

  const { header } = data;

  return (
    <section
    data-aos="fade-up"
    data-aos-duration="1000"
    className="section-sm pb-0">
      <div className="container">
        <SectionHeader
          skewtext={header.skewtext}
          skewBg={header.skewBg}
          alignment={header.alignment}
          title={header.title}
          description={header.description}
          rotateY={header.rotateY}
        />
        <div className="mt-10 lg:mt-18">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-duration="1000"
                className={`faq-item-v1 border-b border-border flex flex-col transition-all duration-500 group gap-15 mb-15 ${
                  isOpen ? "open" : ""
                }`}
                id="faq-container"
              >
                {/* Question */}
                <div
                  className="flex flex-col gap-6 md:gap-0 md:flex-row items-center justify-between md:gap-x-4 cursor-pointer"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  role="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <div className="flex flex-col gap-4 w-full lg:max-w-[1050px] items-center md:items-start">
                    <SkewShape
                      skewText={item.stepText}
                      skewRotate={item.skewRotate}
                      bgColorClass={item.bgColorClass}
                    />

                    <div className="flex flex-col md:flex-row justify-between items-center w-full">
                      <h4 className="text-3xl flex-1 min-w-[308px] max-w-[445px] text-center md:text-left tracking-[-1px]">
                        {item.title}
                      </h4>
                      <span className="text-sm leading-6 flex-1 min-w-[308px] max-w-[534px] text-center md:text-left">
                        {item.description}
                      </span>
                    </div>
                  </div>
                  {/* Icon */}
                  <div className="mt-4 md:mt-0">
                    <i
                      className="
                      flex items-center justify-center p-4 
                      rotate-90 group-[.open]:rotate-270 
                      bg-dark text-text-light 
                      group-[.open]:bg-text-light group-[.open]:text-text-dark 
                      rounded-full 
                      transition-transform duration-500 ease-in-out text-xl
                    "
                    >
                      <FaArrowRight />
                    </i>
                  </div>
                </div>

                {/* Toggle item */}
                <div
                  id={`faq-answer-${idx}`}
                  className="faq-answer-v1 overflow-hidden max-h-0 group-[.open]:max-h-[500px] group-[.open]:rounded-3xl w-full transition-all duration-900 ease-in-out relative cursor-pointer"
                  style={{ marginBottom: isOpen ? 60 : 0 }}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <Image
                    height={558}
                    width={500}
                    className="w-full h-[558px] md:h-[500px] rounded-xl transition-all duration-900 ease-in-out"
                    src={item.heroImage}
                    alt="FAQ Answer"
                  />

                  <div className="absolute -bottom-5 left-1/2 md:left-20 transform -translate-x-1/2 md:translate-x-0 max-w-[468px]">
                    <div className="flex flex-col text-center gap-4 w-[290px] md:w-[468px]">
                      <div className="flex flex-wrap justify-center md:justify-start md:flex-row gap-[10px] items-center">
                        {item.tags.map((tag) => (
                          <div
                            key={tag}
                            className="text-sm px-[16px] py-[4px] rounded-full bg-light text-text-dark span"
                          >
                            {tag}
                          </div>
                        ))}
                      </div>
                      <div className="h-[200px] md:h-[323px]">
                        <Image
                          height={200}
                          width={200}
                          className="w-full h-full object-cover"
                          src={item.tileImage}
                          alt="faq"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-1/2 top-2 md:top-auto md:left-auto md:bottom-8 md:right-8 transform -translate-x-1/2 md:translate-x-0 bg-light p-4 max-w-[190px] rounded-3xl">
                    <p className="text-text-dark text-lg leading-7 font-semibold">
                      Result
                    </p>
                    <p className="mb-[12px] text-xs text-text-dark/[0.6]">
                      Improvement saw in recycling rates
                    </p>
                    <ResultButton />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
