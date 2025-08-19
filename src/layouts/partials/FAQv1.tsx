"use client";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

// If you use AOS on the page, initialize it where you set up other effects.
// import AOS from "aos";
// import "aos/dist/aos.css";

// -----------------------------
// JSON DATA (can be moved to a .json file)
// -----------------------------
const faqData = [
  {
    stepText: "Step 01",
    skewRotate: "-rotate-[4deg]",
    bgColorClass: "bg-[#C4FC00]",
    title: "Book a free meeting with our experts",
    description:
      "We begin by understanding your business challenges and objectives. Our team collaborates with you to identify areas where AI can make the most impact, ensuring tailored solutions for your needs.",
    heroImage: "images/faq/faq-1.avif",
    tags: ["Recycle", "Climate", "Renewable Energy"],
    tileImage: "images/faq/faq-1-1.avif",
  },
  {
    stepText: "Step 02",
    skewRotate: "rotate-[6deg]",
    bgColorClass: "bg-[#70DB80]",
    title: "Automate your workflow with AI tools",
    description:
      "We help you integrate AI-powered automation into your daily operations, streamlining repetitive tasks and boosting productivity across your organization.",
    heroImage: "images/faq/faq-2.avif",
    tags: ["Automation", "Integration", "Optimization"],
    tileImage: "images/faq/faq-2-2.avif",
  },
  {
    stepText: "Step 03",
    skewRotate: "-rotate-[6deg]",
    bgColorClass: "bg-[#2E85FA]",
    title: "Analyze and optimize with real-time data",
    description:
      "Our solutions provide actionable insights from your data, enabling you to make smarter decisions and continuously improve your business processes.",
    heroImage: "images/faq/faq-3.webp",
    tags: ["Intelligence", "Productivity", "Efficiency"],
    tileImage: "images/faq/faq-3-3.avif",
  },
  {
    stepText: "Step 04",
    skewRotate: "rotate-[6deg]",
    bgColorClass: "bg-[#FDE44B]",
    title: "Scale and evolve your AI strategy",
    description:
      "We support you in scaling your AI initiatives, adapting to new challenges, and ensuring your business stays ahead in a rapidly changing landscape.",
    heroImage: "images/faq/faq-4.webp",
    tags: ["Scalability", "Continuity", "Adaptation"],
    tileImage: "images/faq/faq-4-4.avif",
  },
] as const;

// -----------------------------
// Helper components to match the original includes
// -----------------------------
function FaqShape({
  skewText,
  skewRotate,
  bgColorClass,
}: {
  skewText: string;
  skewRotate: string;
  bgColorClass: string;
}) {
  // This reproduces a skewed pill with the exact utility classes you control via props
  return (
    <div className={`inline-block ${skewRotate}`}>
      <span
        className={`inline-block ${bgColorClass} text-text-dark px-3 py-1 rounded-md font-medium tracking-tight select-none`}
      >
        {skewText}
      </span>
    </div>
  );
}

function ResultButton() {
  // Minimal placeholder matching the wrapper from the original include area
  // Keep structure simple so visual stays identical with the surrounding container styles
  return (
    <button
      type="button"
      className="w-full whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-semibold text-text-dark border border-border hover:opacity-90 transition"
    >
      See Results
    </button>
  );
}

// -----------------------------
// Main Component (default export)
// -----------------------------
export default function FAQv1() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  // Ensure first item is open by default, mirroring the original initFAQv1()
  useEffect(() => {
    setOpenIndex(0);

    // If using AOS, uncomment:
    // AOS.init();
  }, []);

  const items = useMemo(() => faqData, []);

  return (
    <div className="flex flex-col gap-15">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            data-aos="fade-up"
            data-aos-duration="1000"
            className={`faq-item-v1 border-b border-border flex flex-col transition-all duration-500 group gap-15 ${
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
                {/* @@include('components/faq-shape.html', ...) */}
                <FaqShape
                  skewText={item.stepText}
                  skewRotate={item.skewRotate}
                  bgColorClass={item.bgColorClass}
                />

                <div className="flex flex-col md:flex-row justify-between items-center w-full">
                  <h4 className="flex-1 min-w-[308px] max-w-[445px] text-center md:text-left tracking-normal">
                    {item.title}
                  </h4>
                  <span className="flex-1 min-w-[308px] max-w-[534px]  text-center md:text-left text-default">
                    {item.description}
                  </span>
                </div>
              </div>
              {/* Icon */}
              <div className="mt-4 md:mt-0">
                <i className="text-[22px] bg-border text-text-light px-4 py-3 md:px-6 md:py-5 rounded-full rotate-180 group-[.open]:rotate-0 group-[.open]:bg-text-light group-[.open]:text-text-dark transform transition-all duration-900 ease-in-out fa fa-arrow-up"></i>
              </div>
            </div>

            {/* Answer/Image */}
            <div
              id={`faq-answer-${idx}`}
              className="faq-answer-v1 overflow-hidden max-h-0 group-[.open]:max-h-[500px] group-[.open]:rounded-3xl w-full transition-all duration-900 ease-in-out relative cursor-pointer"
              // Inline style to exactly mirror the original marginBottom behavior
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
                        className="px-4 py-1 rounded-full bg-text-light text-text-dark span"
                      >
                        {tag}
                      </div>
                    ))}
                  </div>
                  <div className="h-[200px] md:h-[323px]">
                    <Image height={200} width={200} className="w-full h-full object-cover" src={item.tileImage} alt="faq" />
                  </div>
                </div>
              </div>

              <div className="absolute left-1/2 top-2 md:top-auto md:left-auto md:bottom-8 md:right-8 transform -translate-x-1/2 md:translate-x-0 bg-text-light pt-[20px] pr-[20px] pb-[25px] pl-[20px] max-w-[190px] rounded-3xl">
                {/* @@include('components/result-button.html') */}
                <ResultButton />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// -----------------------------
// OPTIONAL: If you prefer to import data from a pure JSON file, create
// a `faq-data.json` with the exact same shape as `faqData` above and
// import it like:
// import data from "./faq-data.json" assert { type: "json" };
// Then replace `const items = useMemo(() => faqData, []);` with that data.
