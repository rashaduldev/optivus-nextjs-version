"use client";
import AnimatedCounter from "@/components/AnimatedCounter";
import { AboutMeData } from "@/types";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function AboutMe({ data }: { data: AboutMeData }) {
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

  const { chartCard, faceScanCard, successCard } = data;

  return (
    <section
      aria-labelledby="about-me-title"
      data-aos="fade-up"
      data-aos-duration="1000"
      className="container flex flex-col xl:flex-row gap-5 mx-auto max-w-full mt-10 md:mt-18 -z-10"
    >
      <h2 id="about-me-title" className="sr-only">
        About Me
      </h2>

      <div className="flex flex-col md:flex-row gap-5 flex-1">
        {/* Chart Card */}
        <article className="border border-border/75 bg-dark rounded-3xl flex flex-col justify-between gap-2.5 pt-4 lg:min-w-[320px] h-[478px] sm:h-[578px] md:h-[478px] lg:h-[578px] xl:h-[478px] md:flex-1 overflow-hidden">
          <div className="w-full px-6 md:px-8 pt-3 mx-auto">
            <p className="text-text-light opacity-60 text-xs leading-5">
              {chartCard.subtitle}
            </p>
            <p className="text-text-light text-xl leading-8 font-medium tracking-[-0.5px]">
              {chartCard.title}{" "}
              <AnimatedCounter
                target={chartCard.counter}
                className="text-primary"
              />
              <span className="text-primary">{chartCard.unit}</span> in {chartCard.year}
            </p>
          </div>
          <figure className="w-full flex-1">
            <Image
              {...chartCard.image}
              alt={chartCard.image.alt || ""}
              className="w-full h-full object-cover object-center rounded-b-3xl"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </figure>
        </article>

        {/* Face Scan Card */}
        <article className="relative overflow-hidden rounded-3xl border border-border shadow h-[478px] sm:h-[578px] md:h-[478px] lg:h-[578px] xl:h-[478px] lg:min-w-[320px] md:flex-1 -z-10">
          <figure className="relative h-full w-full">
            <Image
              {...faceScanCard.image}
              alt={faceScanCard.image.alt || ""}
              className="w-full h-full object-cover"
              priority
            />
            <figcaption className="absolute top-5 left-1/2 -translate-x-1/2 max-w-[260px] text-center">
              <div className="flex items-center gap-2">
                <h4 className="text-[28px] font-extrabold tracking-[-1px] text-text-dark">
                  <AnimatedCounter target={faceScanCard.caption.counter} />
                  <span className="italic">{faceScanCard.caption.unit}</span>
                </h4>
                <p className="text-[12px] text-text-dark/[0.6] leading-[14px] text-left">
                  {faceScanCard.caption.text}
                </p>
              </div>
            </figcaption>
          </figure>

          <Image
            {...faceScanCard.overlay}
            alt={faceScanCard.image.alt || ""}
            className="absolute top-18 left-1/2 -translate-x-1/2 z-10 pointer-events-none h-[60%] sm:h-[70%] md:h-[60%] lg:h-[70%] xl:h-[60%] object-cover"
          />

          <div
            ref={scanLightRef}
            className="absolute bg-primary bottom-28 left-1/2 -translate-x-1/2 w-[260px] blur-xl pointer-events-none"
          ></div>

          <div className="absolute bottom-3 left-0 w-full flex justify-center items-end pb-4">
            <div className="w-[240px] ml-14 text-left">
              <h5 className="text-text-dark text-2xl leading-[34px] font-medium">
                {faceScanCard.bottom.title}
              </h5>
              <p className="text-sm text-text-dark opacity-60">
                {faceScanCard.bottom.subtitle}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Success Rate Card */}
      <article className="flex flex-col justify-between border border-border bg-dark rounded-3xl pt-8 px-8 pr-10 pb-10 lg:min-w-[330px] w-full lg:w-auto flex-shrink">
        <h5 className="w-full lg:max-w-[541px] text-xl leading-8">
          {successCard.title}{" "}
          <span className="text-primary">
            <AnimatedCounter target={successCard.counter} />
          </span>
          <span className="text-primary">{successCard.unit}</span> {successCard.description}
        </h5>

        <div className="mt-8">
          <p className="text-lg leading-8 font-medium mb-6 text-text-light">
            Our Success Rate
          </p>
          <div className="flex w-full gap-1">
            {successCard.sections.map((section, i) => (
              <div
                key={i}
                className="px-1 relative border-l border-text/50 border-dashed w-full"
              >
                <div className="mb-6">
                  <span className="text-xs leading-5 font-light">
                    {section.label}
                  </span>
                  <h5 className="text-3xl">
                    <AnimatedCounter target={section.value} />%
                  </h5>
                </div>
                <div className="relative">
                  <div
                    className={`w-full h-10 ${section.color} rounded-xl`}
                  ></div>
                  <div className="absolute h-6 w-[11px] bg-text-light rounded-sm right-2 bottom-[8px]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
