// components/FAQSection.tsx
"use client";

import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";
import { useState } from "react";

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
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
                description="For any unanswered questions, reach out to our support team via email. We'll respond as soon as possible to assist you."/>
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
            {faqData.map((item, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl cursor-pointer transition-all duration-300 bg-transparent flex flex-col faq-item faq-item-fix"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <div className="faq-item-question flex justify-between items-center">
                  <p className="question font-medium text-text-light">{item.question}</p>
                  <span
                    className={`toggle-icon text-2xl text-[32px] transition-transform duration-300 ${
                      openIndex === idx ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </div>
                <span
                  className={`faq-answer overflow-hidden transition-[max-height,opacity] duration-[600ms,400ms] ease-in-out max-w-[482px] text-default faq-item-answer ${
                    openIndex === idx
                      ? "max-h-[500px] opacity-100 mt-2"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  {item.answer}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
