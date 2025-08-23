"use client";

import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What industries does Optivus serve?",
    answer:
      "Yes, SalesFlow seamlessly integrates with a wide range of CRM, email, and marketing automation tools to ensure a smooth workflow and data synchronization across platforms.",
  },
  {
    question: "What is Optivus, and what does the company do?",
    answer:
      "Optivus is an AI-powered technology company that develops smart automation and data intelligence tools for businesses.",
  },
  {
    question: "How can I get started with Optivus solutions?",
    answer:
      "You can schedule a free demo or consultation through our website to explore the best solutions for your business needs.",
  },
  {
    question: "What makes Optivus' AI solutions unique?",
    answer:
      "Our AI is trained on industry-specific data and continually learns from user behavior, providing highly personalized and accurate insights.",
  },
  {
    question: "Do you provide ongoing support after implementation?",
    answer:
      "Yes, we offer 24/7 customer support, regular updates, and dedicated account managers to ensure long-term success.",
  },
];

export default function FAQSection() {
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
    <section className="section-sm py-16">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-start gap-15">
          {/* Left Side */}
          <div className="w-full xl:max-w-[594px] mx-auto lg:text-left text-center">
            <SectionHeader
              skewtext="FAQ"
              alignment="left"
              skewBg="bg-tertiary"
              title="Answers to your common queries"
              description="For any unanswered questions, reach out to our support team via email. We'll respond as soon as possible to assist you."
            />
            <Link
              className="btn btn-secondary mt-8 lg:mx-0 md:mx-auto w-fit"
              rel="noopener noreferrer"
              href="contact.html"
            >
              Contact us
            </Link>
          </div>

          {/* Right Side: FAQ Accordion */}
          <div className="w-full xl:w-[600px] ml-auto">
            {faqData.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="group p-6 rounded-2xl cursor-pointer transition-all duration-300 bg-transparent flex flex-col faq-item faq-item-fix"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <div className="faq-item-question flex justify-between items-center">
                    <p className="question font-medium text-text-light">{item.question}</p>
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

                  {/* Smooth height animation */}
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
                    <p className="mt-2 text-default">{item.answer}</p>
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
