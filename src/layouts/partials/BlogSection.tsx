"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import ArrowButton from "@/components/ArrowButton";
import SectionHeader from "@/components/SectionHeader";
import { BlogData } from "@/types";

interface Props {
  data: BlogData;
}

export default function BlogSection({ data }: Props) {
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const blogid = document.getElementById("blogSection");
      if (blogid) {
        visibleCount;
      } else {
        setVisibleCount(6);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [visibleCount]);

  return (
    <section
    data-aos="fade-up"
    data-aos-duration="1000"
    className="section-sm" id="blogSection">
      <div className="container">
        <div className="mb-8 md:mb-16">
          <SectionHeader
            skewtext={data.header.skewtext}
            alignment={data.header.alignment}
            skewBg={data.header.skewBg}
            title={data.header.title}
            description={data.header.description}
            rotateY={data.header.rotateY}
          />
        </div>
        <div
          id="blogListSection"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.items.slice(0, visibleCount).map((card) => (
            <a
              key={card.id}
              href={card.href}
              data-aos="fade-up"
              data-aos-duration="1000"
              className="blog-card group relative h-[350px] md:h-[550px] rounded-3xl"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                className="object-cover rounded-3xl"
              />
              <div className="absolute inset-x-0 bottom-0 h-[227px] bg-gradient-to-t from-light via-light/90 to-gradient rounded-b-3xl"></div>
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                <div className="hidden md:block">
                  <div className="flex justify-end">
                    <ArrowButton padding={"p-7"} />
                  </div>
                </div>
                <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="mt-auto flex flex-col gap-2 text-text-dark">
                  <span className="text-sm leading-6 py-1 px-4 rounded-full bg-text-light text-text-dark w-fit">
                    {card.category}
                  </span>
                  <h6 className="text-xl leading-7 font-medium text-text-dark tracking-[-0.5px]">
                    {card.title}
                  </h6>
                  <span className="text-xs leading-5 text-text-dark/[0.64]">
                    {card.desc}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
