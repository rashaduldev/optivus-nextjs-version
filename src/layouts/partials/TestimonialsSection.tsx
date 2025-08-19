import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

const testimonials = [
  {
    stars: 5,
    title:
      "Optivus transformed our data analysis process with their AI tools. We’re now making smarter decisions faster than ever before!",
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
    <div className="section-sm" data-aos="fade-up" data-aos-duration="1000">
      <div className="container flex flex-col gap-20">
        {/* Header Section */}
        <div className="flex flex-col gap-2">
          <span className="skew-text bg-[#70DB80] text-text-dark rotate-6 px-3 py-1 inline-block w-fit rounded-md font-medium">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Trusted by 5900+ businesses
          </h2>
          <p className="text-default max-w-2xl">
            Leveraging data-driven insights, we streamline resource distribution and
            support your path to a greener footprint.
          </p>
        </div>

        <div className="flex flex-col flex-wrap lg:flex-nowrap lg:flex-row gap-10 lg:gap-8">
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
                    <div className="swiper-slide px-5 py-5 sm:px-5 sm:py-8 md:px-10 md:py-15 flex flex-col justify-center select-none border border-border bg-secondary rounded-3xl cursor-pointer lg:h-[278px]">
                      <div className="flex flex-col gap-6">
                        <div className="flex items-center space-x-1 text-[#FDE44B]">
                          {Array.from({ length: item.stars }).map((_, i) => (
                            <i key={i} className="fa fa-star" aria-hidden="true"></i>
                          ))}
                        </div>
                        <div className="flex flex-col gap-4">
                          <h5>{item.title}</h5>
                          <span className="max-w-[560px] text-default">{item.subtitle}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <Image
                            src={item.img}
                            alt={item.name}
                            width={56}
                            height={56}
                            className="rounded-full w-[56px] h-[56px] border-[3px]"
                          />
                          <div className="flex flex-col">
                            <span className="font-semibold">{item.name}</span>
                            <span className="sm text-default">{item.role}</span>
                          </div>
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
            className="lg:max-w-[356px] lg:min-w-0 w-full md:min-w-full bg-quaternary rounded-3xl px-8 py-[40px] flex flex-col justify-between text-text-dark text-center lg:text-left h-[300px] lg:min-h-[420px] xl:min-h-[390px]"
          >
            <h6 className="font-semibold">Facts and Numbers</h6>
            <div>
              <h1 className="text-6xl md:text-[80px] leading-[92px] font-medium tracking-[-2px] opacity-[1]">
                <span className="counter h1" data-target="7200">
                  0
                </span>
                +
              </h1>
              <p className="opacity-[0.8] font-medium text-text-dark">
                Deployments in healthcare, retail, and finance industries.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
