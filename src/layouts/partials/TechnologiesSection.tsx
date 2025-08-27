"use client";
import ArrowButton from "@/components/ArrowButton";
import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const cardsData = [
  { title: "Predictive Analytics Engine", subtitle: "Expected Valuation", tags: ["AI", "Technology"], image: "/images/technologies/technologies1.avif" },
  { title: "Cloud AI Integration", subtitle: "Revenue Forecast", tags: ["ML", "Cybersecurity"], image: "/images/technologies/technologies2.avif" },
  { title: "Optivus AI Assistant", subtitle: "Market Potential", tags: ["Data Science", "Blockchain"], image: "/images/technologies/technologies3.avif" },
  { title: "Cloud Computing", subtitle: "Growth Projections", tags: ["IoT", "Mobile Development"], image: "/images/technologies/technologies4.avif" },
];

export default function IndustryCards() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const expandedFlexes = [
    "flex-[0_0_300px] sm:flex-[0_0_280px] md:flex-[0_0_400px] lg:flex-[0_0_400px]",
    "flex-[0_0_300px] sm:flex-[0_0_280px] md:flex-[0_0_400px] lg:flex-[0_0_353.4px]",
    "flex-[0_0_300px] sm:flex-[0_0_280px] md:flex-[0_0_400px] lg:flex-[0_0_359.4px]",
    "flex-[0_0_300px] sm:flex-[0_0_280px] md:flex-[0_0_400px] lg:flex-[0_0_353.58px]",
  ];
  
  const defaultFlex = "md:flex-[1_1_285px]";

  return (
    <section className="section-sm">
      <div className="container">
        <SectionHeader
          skewtext="Featured Technologies"
          skewBg="bg-primary"
          alignment="left"
          title="Technologies we’ve built"
          description="Using machine learning to track usage patterns, our platform reduces energy overuse and improves operational sustainability."
        />

        <div className="text-center xl:text-left w-full">
          <Link href="services" className="btn btn-secondary mt-10 mb-10 md:mb-18">
            View All Products
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 overflow-hidden">
          {cardsData.map((card, index) => {
            const isActive = activeIndex === index;
            const showTags = hoveredIndex === index; 

            return (
              <div
                key={index}
                ref={(el) => { cardRefs.current[index] = el; }}
                className={`card group relative rounded-[40px] overflow-hidden flex-shrink transition-all duration-700 ease-in-out bg-text-light w-full h-[300px] sm:h-[280px] md:h-[420px] lg:h-[650px]
                  ${isActive ? expandedFlexes[index] : defaultFlex}`}
                onMouseEnter={() => {
                  setHoveredIndex(index);
                  setActiveIndex(index); 
                }}
                onClick={() => setActiveIndex(index)} 
              >
                <Image height={650} width={178} src={card.image} alt={card.title} className="w-full h-full object-cover" />

                <div className="absolute inset-x-0 top-0 h-full md:min-h-[420px] lg:h-[650px] px-6 py-8 text-text-dark transition-colors duration-900 flex flex-col justify-between">
                  <div className="flex justify-between items-center w-full">
                    <div
                    id="tagButtons"
                    className={`flex flex-row gap-1 overflow-x-hidden whitespace-nowrap transition-all duration-700
                      ${showTags ? "opacity-100 pointer-events-auto translate-x-0" : "opacity-0 pointer-events-none translate-x-10"}`}
                  >
                    {card.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="inline-block py-[4px] px-[16px] rounded-full bg-text-light text-sm flex-shrink-0"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                    <Link href="/services" className="shrink-0"><ArrowButton padding="p-7" /></Link>
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute left-0 h-full md:bottom-0 w-full md:h-32 lg:h-[250px] pointer-events-none z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-light via-light/70 to-transparent"></div>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="relative z-10 flex flex-col gap-2">
                    <h4 className="text-3xl font-medium text-text-dark tracking-[-1px]">{card.title}</h4>
                    <p className="text-text-dark/[0.36] text-xs">{card.subtitle}</p>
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