// app/pricing/page.tsx
"use client";

import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import BrandSection from "./BrandSection";
import SectionHeader from "@/components/SectionHeader";
// import CallToAction from "./Call-to-action";
// import { getListPage } from "@/lib/contentParser";
import { BrandData } from "@/types";
import { getMDData } from "@/helpers/mdHelper";
const brandData = getMDData<BrandData>("sections/brandimg.md");
export default function PricingPage() {
  // const calltoaction = getListPage("sections/call-to-action.md");
  return (
    <>
      <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute top-0 inset-0 w-full h-[70%] bg-cover bg-center animate-horizontal-expand origin-center -z-10"
          style={{ backgroundImage: "url('/images/banner.svg')" }}
        />
        {/* Glow layers */}
        <div className="glow-layer left-1/2 -top-20" />
        <div className="glow-layer left-[10%] top-0" />
        <div className="glow-layer -right-[20%] top-[30%]" />

        <div className="container flex flex-col items-center gap-[40px]">
          {/* Header */}
          <PageHeader
            title="Choose your plan"
            description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
            skewtext="Pricing plans"
            rotateY="rotate-3"
            textColor="text-text-dark"
            skewBg="bg-quinary"
          />

          {/* Toggle Button */}
          <div
            className="flex flex-col gap-[48px]"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <div className="row justify-center">
              <div className="lg:col-7 md:col-9 text-center">
                <div className="p-3 bg-dark max-w-[310px] mx-auto flex items-center justify-center gap-3 text-center rounded-xl">
                  <button
                    id="monthlyBtn"
                    className=" bg-primary text-text-dark cursor-pointer font-medium rounded-md transition py-2 px-6"
                  >
                    Monthly
                  </button>
                  <button
                    id="annuallyBtn"
                    className=" bg-transparent text-text-light cursor-pointer font-medium rounded-lg transition py-2 px-5"
                  >
                    Annually (-25%)
                  </button>
                </div>
              </div>
            </div>

            {/* Pricing Grid */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {/* Example Pricing Card */}
              <article className="rounded-4xl py-10 flex flex-col gap-12">
                <header className="flex flex-col gap-8">
                  <div className="flex flex-col gap-2">
                    <h5>Starter Plan</h5>
                    <p className="text-default sm">
                      Perfect for small businesses and startups taking their
                      first steps in AI.
                    </p>
                  </div>
                  <div className="h3 flex items-end gap-1">
                    <div className="pl-2 font-inherit text-inherit">
                      $
                      <span className="price h3" data-base="249">
                        249
                      </span>
                    </div>
                    <p className="text-default font-normal">/ per month</p>
                  </div>
                </header>
                <a className="btn-primary w-full" href="/contact">
                  Select plan
                </a>
                <ul className="flex flex-col gap-4">
                  <li className="flex items-center gap-2 span">
                    <Image
                      src="/images/Plus.svg"
                      width={20}
                      height={20}
                      alt=""
                    />
                    Access to core AI tools
                  </li>
                  {/* repeat other list items... */}
                </ul>
              </article>

              {/* Repeat for Professional / Enterprise / Corporate plans */}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Clients */}
      <p className="text-center text-default">
        Trusted by thousands of clients worldwide
      </p>

      {/* Brand Images */}
      <BrandSection
        data={brandData}
        paddingT="pt-[50px]"
        paddingB="pb-[60px]"
        paddingLR="px-[30px]"
      />

      {/* Compare Plans */}
      <section className="section-sm">
        <div
          className="container flex flex-col gap-20"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <SectionHeader
            title="Compare our pricing plans"
            description="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits."
            skewtext="Compare"
            rotateY="rotate-6"
            skewBg="bg-secondary"
          />
          {/* <PricingPlanV2 /> */}
        </div>
      </section>

      {/* CTA */}
      {/* <CallToAction data={calltoaction} /> */}
    </>
  );
}
