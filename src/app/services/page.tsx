import SectionHeader from "@/components/SectionHeader";
import { getMDData } from "@/helpers/md";
import CallToAction from "@/partials/Call-to-action";
import FAQSection from "@/partials/FAQSection";
import Industry from "@/partials/Industry";
import ServicesSection, { getServices } from "@/partials/Services/ServicesSection";
import Button from "@/shortcodes/Button";
import { Call_to_action, FAQData, IndustryData } from "@/types";

export default async function ServicesPage() {
  const services = await getServices();
  const industryData = getMDData<IndustryData>("sections/industries.md");
  const faqData = getMDData<FAQData>("sections/faq.md");
  const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  return (
    <>
      <section className="section-sm">
        <div className="container pt-20">
          <div className="mb-10">
            <SectionHeader
              skewtext="Products & Services"
              skewBg="bg-tertiary"
              textColor="text-text-dark"
              alignment="center"
              title="Our products & services"
              description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
              rotateY="-skew-y-3"
            />
            <div className="flex justify-center mt-5">
              <Button
                label="Get Started Now"
                link="/contact"
                variant="outline"
              />
            </div>
          </div>
          {/* product */}
           <ServicesSection services={services} />
           <Industry data={industryData} />
            <FAQSection data={faqData} />
            <CallToAction data={calltoaction} />
        </div>
      </section>
    </>
  );
}
