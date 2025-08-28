"use client";
import AnimatedCounter from "@/components/AnimatedCounter";
import Image from "next/image";
import { useEffect, useRef } from "react";
const aboutData = {
  chartCard: {
    subtitle: "Real-time analytics",
    title: "AI market is expected to grow by",
    counter: 59,
    unit: "%",
    year: 2025,
    image: {
      src: "/images/30B.svg",
      alt: "Bar chart showing AI market growth projection",
      width: 600,
      height: 400,
    },
  },
  faceScanCard: {
    image: {
      src: "/images/ai-face.avif",
      alt: "AI face detection visualization",
      width: 400,
      height: 578,
    },
    overlay: {
      src: "/images/ai-face-dot.svg",
      alt: "AI scanning dots overlay",
      width: 260,
      height: 500,
    },
    caption: {
      counter: 100,
      unit: "%",
      text: "Face has been Matched",
    },
    bottom: {
      title: "AI Face Detection",
      subtitle: "Identity Verification",
    },
  },
  successCard: {
    title: "With a",
    counter: 75,
    unit: "%",
    description:
      "project success rate, Optivus redefining the possibilities of AI in every industry.",
    sections: [
      {
        label: "Succeed",
        value: 63,
        color: "bg-tertiary",
      },
      {
        label: "In Progress",
        value: 24,
        color: "bg-secondary",
      },
      {
        label: "Failed",
        value: 13,
        color: "bg-text",
      },
    ],
  },
};


const AboutMe: React.FC = () => {
  const scanLightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scanLight = scanLightRef.current;
    if (!scanLight) return;

    const containerHeight = 320;
    const speed = 0.8;
    let height = 20;

    const animate = () => {
      height += speed;
      const opacity =
        height >= 180
          ? Math.max(0, 1 - (height - 180) / (containerHeight - 180))
          : 1;

      scanLight.style.height = `${height}px`;
      scanLight.style.opacity = opacity.toString();

      if (height >= containerHeight) height = 20;

      requestAnimationFrame(animate);
    };

    scanLight.style.transition = "opacity 0.2s linear";
    animate();
  }, []);

  return (
    <section
      aria-labelledby="about-me-title"
      data-aos="fade-up"
      data-aos-duration="1000"
      className="container flex flex-col xl:flex-row gap-5 mx-auto max-w-full mt-10 md:mt-18"
    >
      <h2 id="about-me-title" className="sr-only">
        About Me
      </h2>

      <div className="flex flex-col md:flex-row gap-5 flex-1">
        {/* Chart Card */}
        <article
          className="border border-border/75 bg-dark rounded-3xl flex flex-col justify-between gap-2.5 pt-4 lg:min-w-[320px] h-[478px] sm:h-[578px] md:h-[478px] lg:h-[578px] xl:h-[478px] md:flex-1"
          aria-label="AI Market Growth"
        >
          <div className="w-full px-6 md:px-8 pt-3 mx-auto">
            <p className="text-text-light opacity-60 text-xs leading-5">
              {aboutData.chartCard.subtitle}
            </p>
            <p className="text-text-light text-xl leading-8 font-medium tracking-[-0.5px]">
              {aboutData.chartCard.title}{" "}
              <AnimatedCounter
                target={aboutData.chartCard.counter}
                className="text-primary"
              />
              {aboutData.chartCard.unit} in {aboutData.chartCard.year}
            </p>
          </div>

          <figure className="w-full">
            <Image {...aboutData.chartCard.image}
            alt="chart-card image"
            className="w-full h-auto object-cover object-center" />
          </figure>
        </article>

        {/* Face Scan Card */}
        <article
          className="relative overflow-hidden rounded-3xl border border-border shadow h-[478px] sm:h-[578px] md:h-[478px] lg:h-[578px] xl:h-[478px] lg:min-w-[320px] md:flex-1 -z-10"
          aria-label="AI Face Detection"
        >
          <figure className="relative h-full w-full">
            <Image {...aboutData.faceScanCard.image} 
            alt="card-scan image"
            className="w-full h-full object-cover" priority />

            <figcaption className="absolute top-5 left-1/2 -translate-x-1/2 max-w-[260px] text-center">
              <div className="flex items-center gap-2">
                <h4 className="text-[28px] font-extrabold tracking-[-1px] text-text-dark">
                  <AnimatedCounter target={aboutData.faceScanCard.caption.counter} />
                  <span className="italic">{aboutData.faceScanCard.caption.unit}</span>
                </h4>
                <p className="text-[12px] text-text-dark/[0.6] leading-[14px] text-left">
                  {aboutData.faceScanCard.caption.text}
                </p>
              </div>
            </figcaption>
          </figure>

          <Image {...aboutData.faceScanCard.overlay} 
          alt="scan image"
          width={500}
          height={500}
          className="absolute top-18 left-1/2 -translate-x-1/2 z-10 pointer-events-none h-[60%] sm:h-[70%] md:h-[60%] lg:h-[70%] xl:h-[60%] object-cover" />

          <div
            ref={scanLightRef}
            className="absolute bg-primary bottom-28 left-1/2 -translate-x-1/2 w-[260px] blur-xl z-20 pointer-events-none"
            aria-hidden="true"
          ></div>

          <div className="absolute bottom-3 left-0 w-full flex justify-center items-end pb-4">
            <div className="w-[240px] ml-14 text-left">
              <h5 className="text-text-dark text-2xl leading-[34px] font-medium">
                {aboutData.faceScanCard.bottom.title}
              </h5>
              <p className="text-sm text-text-dark opacity-60">
                {aboutData.faceScanCard.bottom.subtitle}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Success Rate Card */}
      <article
        className="flex flex-col justify-between border border-border bg-dark rounded-3xl pt-8 px-8 pr-10 pb-10 lg:min-w-[330px] w-full lg:w-auto flex-shrink"
        aria-label="Project Success Rate"
      >
        <h5 className="w-full lg:max-w-[541px] text-xl leading-8">
          {aboutData.successCard.title}{" "}
          <span className="text-primary">
            <AnimatedCounter target={aboutData.successCard.counter} />
          </span>
          {aboutData.successCard.unit} {aboutData.successCard.description}
        </h5>

        <div className="mt-8">
          <p className="text-lg leading-8 font-medium mb-6 text-text-light">
            Our Success Rate
          </p>
          <div className="flex w-full gap-1">
            {aboutData.successCard.sections.map((section, i) => (
              <div key={i} className="px-1 relative border-l border-text/50 border-dashed w-full">
                <div className="mb-6">
                  <span className="text-xs leading-5 font-light">
                    {section.label}
                  </span>
                  <h5 className="text-3xl">
                    <AnimatedCounter target={section.value} />%
                  </h5>
                </div>
                <div className="relative">
                  <div className={`w-full h-10 ${section.color} rounded-xl`}></div>
                  <div className="absolute h-6 w-[11px] bg-text-light rounded-sm right-2 bottom-[8px]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
};

export default AboutMe;
