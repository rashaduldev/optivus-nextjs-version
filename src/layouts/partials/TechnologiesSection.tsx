"use client";
import ArrowButton from "@/components/ArrowButton";
import SectionHeader from "@/components/SectionHeader";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const cardsData = [
  {
    title: "Predictive Analytics Engine",
    subtitle: "Expected Valuation",
    tags: ["AI", "Technology"],
    image: "/images/technologies/technologies1.avif",
  },
  {
    title: "Cloud AI Integration",
    subtitle: "Revenue Forecast",
    tags: ["ML", "Cybersecurity"],
    image: "/images/technologies/technologies2.avif",
  },
  {
    title: "Optivus AI Assistant",
    subtitle: "Market Potential",
    tags: ["Data Science", "Blockchain"],
    image: "/images/technologies/technologies3.avif",
  },
  {
    title: "Cloud Computing",
    subtitle: "Growth Projections",
    tags: ["IoT", "Mobile Development"],
    image: "/images/technologies/technologies4.avif",
  },
];

export default function IndustryCards() {
  const cardsCount = cardsData.length;
  console.log(cardsCount);
  
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const handleMouseEnter = (index: number) => {
      const cards = cardRefs.current;
      const expandedFlexes = [
        "md:flex-[0_0_400px]",
        "md:flex-[0_0_353.4px]",
        "md:flex-[0_0_359.4px]",
        "md:flex-[0_0_353.58px]",
      ];
      const defaultFlex = "md:flex-[1_1_285px]";
      const expandedHeight = "md:h-[620px]";
      const defaultHeight = "md:h-[620px]";

      if (window.innerWidth < 768) return;

      cards.forEach((c) => {
        if (!c) return;
        c.classList.remove(...expandedFlexes, "active");
        c.classList.add(defaultFlex, defaultHeight);
      });

      const card = cards[index];
      if (!card) return;
      card.classList.remove(defaultFlex);
      card.classList.add(expandedFlexes[index], "active", expandedHeight);
    };

    const handleClick = (index: number) => {
      const cards = cardRefs.current;
      if (window.innerWidth >= 768) return;

      cards.forEach((c) => {
        if (!c) return;
        c.classList.remove("h-[353px]");
        c.classList.add("h-[285px]");
      });

      const card = cards[index];
      if (!card) return;
      card.classList.remove("h-[285px]");
      card.classList.add("h-[353px]");
    };

    const cards = [...cardRefs.current];

    cards.forEach((card, index) => {
      if (!card) return;

      const mouseEnterListener = () => handleMouseEnter(index);
      const clickListener = () => handleClick(index);

      (card as any)._mouseEnterListener = mouseEnterListener;
      (card as any)._clickListener = clickListener;

      card.addEventListener("mouseenter", mouseEnterListener);
      card.addEventListener("click", clickListener);
    });

    return () => {
      cards.forEach((card) => {
        if (!card) return;
        card.removeEventListener(
          "mouseenter",
          (card as any)._mouseEnterListener
        );
        card.removeEventListener("click", (card as any)._clickListener);
      });
    };
  }, []);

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
        <button className="text-center lg:text-left w-full">
          <Link href="services" className="btn btn-secondary mt-10 mb-10 md:mb-20 ">
            View All Products
          </Link>
        </button>
        <div className="flex flex-col lg:flex-row gap-6 overflow-hidden">
          {cardsData.map((card, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`card group relative rounded-[40px] overflow-hidden flex-shrink transition-all duration-700 ease-in-out bg-text-light w-full h-[180px] sm:h-[280px] md:h-[178px] md:flex-[1_1_285px] lg:h-[650px]`}
              data-card
            >
              <Image
                height={650}
                width={178}
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 top-0 h-full md:min-h-[420px] lg:h-[650px] px-6 py-8 text-text-dark transition-colors duration-900 flex flex-col justify-between">
                <div className="flex justify-between items-center w-full">
                  <div
                    id="tagButtons"
                    className="flex flex-row gap-2 opacity-0 pointer-events-none translate-x-36 transition-all duration-900 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-x-0"
                  >
                    {card.tags.map((tag, i) => (
                      <span key={i} className="py-1 px-4 rounded-full bg-text-light">{tag}</span>
                    ))}
                  </div>
                  <Link
                    href="/services">
                    <ArrowButton padding="p-8"/>
                  </Link>
                </div>
                <div className="absolute left-0 h-full md:bottom-0 w-full md:h-32 lg:h-[250px] pointer-events-none z-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-light via-light/70 to-transparent"></div>
                </div>
                <div className="relative z-10 flex flex-col gap-2">
                  <h4 className="font-medium text-text-dark tracking-[-1px]">{card.title}</h4>
                  <p className="text-text-dark/[0.36] text-sm">{card.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}