"use client";

import SectionHeader from "@/components/SectionHeader";
import { markdownify } from "@/lib/utils/textConverter";
import React from "react";

interface TermsConditionsClientProps {
  termsContent: string;
}

const TermsConditionsClient: React.FC<TermsConditionsClientProps> = ({
  termsContent,
}) => {
  return (
    <section className="section-sm pt-28">
      <div className="container">
        <div className="pt-10">
          <SectionHeader
            skewtext="Terms & Conditions"
            skewBg="bg-quinary"
            textColor="text-text-dark"
            alignment="center"
            title="Terms & Conditions"
            description=""
            rotateY="-skew-y-3"
          />
          <div>
            <div
              className="container flex flex-col gap-10 md:gap-40"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <div className="max-w-3xl mx-auto mt-12">
                <div
                  className="prose max-w-none                                   prose-h4:text-light! prose-h4:text-2xl prose-h4:font-bold prose-h4:mt-10 prose-h4:mb-6 prose-h5:text-lg prose-h5:font-semibold prose-h5:mt-8 prose-h5:mb-4 prose-p:text-text! prose-p:mb-6 prose-p:leading-7     prose-li:text-text! prose-li:mb-2 prose-ul:my-4 prose-ol:my-4"
                  dangerouslySetInnerHTML={markdownify(termsContent, true)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsConditionsClient;
