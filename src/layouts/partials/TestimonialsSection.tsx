"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
import AnimatedCounter from "@/components/AnimatedCounter";
import { Testimonial } from "@/types";
import SectionHeader from "@/components/SectionHeader";

const testimonials: Testimonial[] = [
  {
    stars: 5,
    title:
      "Optivus transformed our data analysis process with their AI tools. We’re now making smarter decisions faster than",
    subtitle:
      "Their face detection technology improved our security systems beyond expectations. The accuracy and reliability are unmatched.",
    img: "/images/review/cody.avif",
    name: "Ronald Richards",
    role: "Project Manager",
  },
  {
    stars: 5,
    title:
      "The team at Optivus delivered beyond our expectations. Their AI recommendation engine boosted our conversions significantly.",
    subtitle:
      "We were impressed with their approach to integrating AI into our customer journey. The results were immediate and measurable.",
    img: "/images/review/guy.avif",
    name: "Leslie Alexander",
    role: "Head of Marketing",
  },
  {
    stars: 5,
    title:
      "Partnering with Optivus was a game changer for our logistics. AI-driven predictions helped us cut delivery delays by 40%.",
    subtitle:
      "Their predictive models streamlined our operations and gave us insights we never thought possible us insights we",
    img: "/images/review/james.avif",
    name: "Floyd Miles",
    role: "Logistics Coordinator",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-sm">
      <div className="container">
        <SectionHeader 
        skewtext="Testimonials"
        skewBg="bg-tertiary"
        alignment="left"
        title="Trusted by 5900+ businesses" description="Leveraging data-driven insights, we streamline resource distribution and support your path to a greener footprint."/>
        <div className="flex flex-col flex-wrap lg:flex-nowrap lg:flex-row gap-10 lg:gap-8 mt-10 lg:mt-20">
          {/* Swiper slider on left */}
          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            className="md:min-w-full lg:min-w-0 w-full lg:w-[70%]"
          >
            <div className="swiper-container-wrapper">
              <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                spaceBetween={20}
                slidesPerView={1}
                className="w-full h-auto"
              >
                {testimonials.map((item, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="swiper-slide px-5 py-5 sm:px-5 sm:py-8 md:px-10 md:py-15 flex flex-col justify-center select-none border border-border bg-dark rounded-3xl cursor-pointer lg:h-[278px]">
                        <div className="flex items-center space-x-1 text-quinary">
                          {Array.from({ length: item.stars }).map((_, i) => (
                            <i key={i} className="fa fa-star" aria-hidden="true"></i>
                          ))}
                        </div>
                          <h5 className="text-xl leading-8 font-medium lg:tracking-[-0.5px] mb-4 mt-6">{item.title}</h5>
                          <span className="max-w-[560px] text-sm leading-6">{item.subtitle}</span>
                        <div className="flex items-center gap-4 mt-6">
                          <Image
                            src={item.img}
                            alt={item.name}
                            width={56}
                            height={56}
                            className="rounded-full w-[56px] h-[56px] border-2 border-text-light"
                          />
                          <div className="flex flex-col">
                            <span className="text-sm leading-6 font-semibold text-text-light">{item.name}</span>
                            <span className="text-xs leading-5">{item.role}</span>
                          </div>
                        </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Facts & Numbers on right */}
          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            id="right-facts"
            className="w-full md:min-w-full lg:max-w-[356px] lg:min-w-0 bg-primary px-8 py-10 rounded-3xl flex flex-col justify-between text-center lg:text-left"
          >
            <h6 className="text-lg font-semibold text-text-dark leading-7">Facts and Numbers</h6>
            <div>
              <h1 className="text-7xl leading-20 font-medium tracking-tight text-text-dark">
                <AnimatedCounter target={7200}/>
                +
              </h1>
              <p className="font-medium text-text-dark/[0.8] leading-7">
                Deployments in healthcare, retail, and finance industries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}