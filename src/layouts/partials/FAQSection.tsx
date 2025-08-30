"use client";
import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { FAQData } from "@/types";

interface Props {
  data: FAQData;
}

export default function FAQSection({ data }: Props) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const [ready, setReady] = useState(false);
  const answerRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    setReady(true);
  }, []);

  const getHeight = (idx: number) => {
    const el = answerRefs.current[idx];
    return el ? `${el.scrollHeight}px` : "0px";
  };

  return (
    <section
    data-aos="fade-up"
    data-aos-duration="1000"
    className="section-sm py-16">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-start gap-15">
          {/* Left Side */}
          <div className="w-full xl:max-w-[594px] mx-auto xl:text-left text-center">
            <SectionHeader
              skewtext={data.header.skewtext}
              alignment={data.header.alignment}
              skewBg={data.header.skewBg}
              title={data.header.title}
              description={data.header.description}
            />
            <Link
              className="btn btn-secondary mt-8 lg:mx-0 md:mx-auto w-fit"
              rel="noopener noreferrer"
              href="contact.html"
            >
              Contact us
            </Link>
          </div>

          {/* Right Side: Question & Answer */}
          <div className="w-full xl:w-[600px] ml-auto">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="group p-6 rounded-2xl cursor-pointer transition-all duration-300 bg-transparent flex flex-col faq-item faq-item-fix"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <div className="faq-item-question flex justify-between items-center">
                    <p className="question font-medium text-text-light">
                      {item.question}
                    </p>
                    <span
                      className="toggle-icon text-2xl text-[32px] transition-transform duration-500 ease-in-out"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        display: "inline-block",
                      }}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                  <div
                    ref={(el) => {
                      answerRefs.current[idx] = el || null;
                    }}
                    className="faq-answer overflow-hidden transition-[max-height,opacity] duration-700 ease-in-out"
                    style={{
                      maxHeight: ready && isOpen ? getHeight(idx) : "0px",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <p className="mt-2 text-sm leading-6">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
