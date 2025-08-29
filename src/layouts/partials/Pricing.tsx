"use client";
import BrandSection from "./BrandSection";
// import CallToAction from "./Call-to-action";
// import FAQSection from "./FAQSection";
import PageHeader from "../components/PageHeader";
// import TestimonialsSection from "./TestimonialsSection";
// import { getListPage } from "@/lib/contentParser";
import { BrandData } from "@/types";
import { getMDData } from "@/helpers/mdHelper";
const brandData = getMDData<BrandData>("sections/brandimg.md");

const PricingPage: React.FC = () => {
  // const calltoaction = getListPage("sections/call-to-action.md");
  // const testimonial = getListPage("sections/testimonial.md");
  return (
    <div className="overflow-hidden">
      {/* Pricing Banner */}
      <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
        <div
          className="absolute top-0 inset-0 w-full h-[70%] bg-cover bg-center animate-horizontal-expand origin-center -z-10"
          style={{ backgroundImage: "url('images/banner.svg')" }}
        />

        {/* Glow Layers */}
        <div className="glow-layer left-1/2 -top-20"></div>
        <div className="glow-layer left-[10%] top-0"></div>
        <div className="glow-layer -right-[20%] top-[30%]"></div>

        <div
          className="container flex flex-col items-center gap-[40px]"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          {/* Section Header */}
          <header className="text-center">
            <PageHeader
              title="Choose your plan"
              description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
              skewtext="Pricing plans"
              textColor="text-text-dark"
              skewBg="bg-quinary"
            />
          </header>

          {/* Pricing Toggle */}
          <nav
            aria-label="Pricing Plan Switch"
            className="p-3 bg-dark max-w-[310px] mx-auto flex items-center justify-center gap-3 rounded-xl"
          >
            <button className=" bg-primary text-text-dark cursor-pointer font-medium rounded-md leading-7 transition py-2 px-5">
              Monthly
            </button>
            <button className=" bg-transparent text-text-light cursor-pointer font-medium rounded-lg leading-7 transition py-2 px-6">
              Annually (-25%)
            </button>
          </nav>
        </div>
      </section>

      {/* Brand Images Section */}
      <BrandSection
        data={brandData}
        paddingT="pt-[50px]"
        paddingB="pb-[60px]"
        paddingLR="px-[30px]"
      />

      {/* Startup Boost Plan */}
      <section className="px-[30px] pt-16 xl:pt-[90px]">
        <div className="container">
          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            className="text-center"
          >
            <header className="mb-6">
              <h4 className="mb-4">Startup Boost Plan: Free for first year</h4>
              <p className="max-w-[545px] mx-auto text-default opacity-[0.9]">
                Designed exclusively for startups less than 1 year old to help
                them kickstart their AI journey.
              </p>
            </header>
            <a href="pricing.html" className="btn-secondary">
              Apply for free plan
            </a>
          </div>
        </div>
      </section>

      {/* Compare Pricing Plans */}
      <section className="section-sm pt-20 lg:pt-24">
        <div className="container">
          {/* <MiddleSectionHeader
            title="Compare our pricing plans"
            subtitle="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits."
            skewText="Compare"
            skewRotate="rotate-6"
            maxWidth="max-w-[600px]"
            padding="px-8"
            bgColor="bg-secondary"
          /> */}
          <div className="mt-10 xl:mt-18">{/* <PricingPlans compare /> */}</div>
        </div>
      </section>

      {/* Testimonials */}
      {/* <TestimonialsSection data={testimonial} /> */}

      {/* FAQ */}
      {/* <FAQSection /> */}

      {/* Call to Action */}
      {/* <CallToAction data={calltoaction} /> */}
    </div>
  );
};

export default PricingPage;
