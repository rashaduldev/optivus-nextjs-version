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
    stars: 3,
    title:
      "Optivus transformed our data analysis process with their AI tools. We’re now making smarter decisions faster than",
    subtitle:
      "Their face detection technology improved our security systems beyond expectations. The accuracy and reliability are unmatched.",
    img: "/images/review/cody.avif",
    name: "Ronald Richards",
    role: "Project Manager",
  },
  {
    stars: 4,
    title:
      "The team at Optivus delivered beyond our expectations. Their AI recommendation engine boosted our conversions significantly.",
    subtitle:
      "We were impressed with their approach to integrating AI into our customer journey. The results were immediate and measurable.",
    img: "/images/review/guy.avif",
    name: "Leslie Alexander",
    role: "Head of Marketing",
  },
  {
    stars: 2,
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
          title="Trusted by 5900+ businesses"
          description="Leveraging data-driven insights, we streamline resource distribution and support your path to a greener footprint."
          rotateY="skew-y-6"
        />

        <div className="flex flex-col flex-wrap lg:flex-nowrap lg:flex-row gap-10 lg:gap-8 mt-10 lg:mt-18">
          <article
            data-aos="fade-up"
            data-aos-duration="1000"
            className="md:min-w-full lg:min-w-0 w-full lg:w-[70%]"
          >
            <Swiper
              modules={[Pagination]}
              pagination={{ clickable: true }}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              className="w-full h-auto"
            >
              {testimonials.map((item, idx) => (
                <SwiperSlide key={idx}>
                  <article className="swiper-slide px-5 py-5 sm:px-5 sm:py-8 md:px-10 md:py-15 flex flex-col justify-center select-none border border-border bg-dark rounded-3xl cursor-pointer lg:h-[278px]">
                    <header className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) =>
                        i < item.stars ? (
                          <svg
                            key={i}
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="yellow"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.95a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.95c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.287-3.95a1 1 0 00-.364-1.118L2.034 9.378c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.95z" />
                          </svg>
                        ) : (
                          <svg
                            key={i}
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="white"
                            stroke="white"
                            strokeWidth={1}
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.95a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.95c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.287-3.95a1 1 0 00-.364-1.118L2.034 9.378c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.95z" />
                          </svg>
                        ),
                      )}
                    </header>

                    <h5 className="text-xl leading-8 font-medium lg:tracking-[-0.5px] mb-4 mt-6">
                      {item.title}
                    </h5>

                    <p className="max-w-[560px] text-sm leading-6">
                      {item.subtitle}
                    </p>

                    <figure className="flex items-center gap-4 mt-6">
                      <Image
                        src={item.img}
                        alt={item.name}
                        width={56}
                        height={56}
                        className="rounded-full w-[56px] h-[56px] border-2 border-text-light"
                      />
                      <figcaption className="flex flex-col">
                        <span className="text-sm leading-6 font-semibold text-text-light">
                          {item.name}
                        </span>
                        <span className="text-xs leading-5">{item.role}</span>
                      </figcaption>
                    </figure>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </article>

          {/* Facts & Numbers on right */}
          <aside
            data-aos="fade-up"
            data-aos-duration="1000"
            id="right-facts"
            className="w-full md:min-w-full lg:max-w-[356px] lg:min-w-0 bg-primary px-8 py-10 rounded-3xl flex flex-col justify-between text-center lg:text-left"
          >
            <h6 className="text-lg font-semibold text-text-dark leading-7">
              Facts and Numbers
            </h6>
            <div>
              <h1 className="text-7xl leading-20 font-medium tracking-tight text-text-dark">
                <AnimatedCounter target={7200} />+
              </h1>
              <p className="font-medium text-text-dark/[0.8] leading-7">
                Deployments in healthcare, retail, and finance industries.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
