import SectionHeader from "@/components/SectionHeader";
import { getMDData } from "@/helpers/mdHelper";
import AboutMe from "@/partials/AboutMe";
import Banner from "@/partials/Banner";
import BlogSection from "@/partials/BlogSection";
import BrandSection from "@/partials/BrandSection";
import CallToAction from "@/partials/Call-to-action";
import FAQSection from "@/partials/FAQSection";
import GettingStarted from "@/partials/Getting-started";
import Industry from "@/partials/Industry";
import SeoMeta from "@/partials/SeoMeta";
import SmarterManagement from "@/partials/SmarterManagement";
import Technologies from "@/partials/TechnologiesSection";
import TestimonialsSection from "@/partials/TestimonialsSection";

import {
  BlogData,
  BrandData,
  Call_to_action,
  FAQData,
  GettingStartedData,
  IndustryData,
  PageData,
  SmartManagementData,
  TechnologiesData,
} from "@/types";

const Home = () => {
  const homepage = getMDData<{ banner: any; aboutme: any }>("homepage/_index.md");
  const testimonial = getMDData<PageData>("sections/testimonial.md");
const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  const smartData = getMDData<SmartManagementData>("sections/smartmanage.md");
  const industryData = getMDData<IndustryData>("sections/industries.md");
  const techData = getMDData<TechnologiesData>("sections/technologies.md");
  const gsData = getMDData<GettingStartedData>("sections/gettingstarted.md");
  const faqData = getMDData<FAQData>("sections/faq.md");
  const blogData = getMDData<BlogData>("sections/blog.md");
  const brandData = getMDData<BrandData>("sections/brandimg.md");

  return (
    <>
      <SeoMeta />
      <Banner banner={homepage.banner} />
      <AboutMe data={homepage.aboutme} />
      <BrandSection data={brandData} />
      <SmarterManagement data={smartData} />
      <Industry data={industryData} />
      <Technologies data={techData} />
      <GettingStarted data={gsData} />
      <section className="section-sm">
        <div className="container">
        <SectionHeader
          skewtext="Testimonials"
          skewBg="bg-tertiary"
          alignment="left"
          title="Trusted by 5900+ businesses"
          description="Leveraging data-driven insights, we streamline resource distribution and support your path to a greener footprint."
          rotateY="skew-y-6"
        />
        <TestimonialsSection data={testimonial} />
        </div>
      </section>
      <BlogSection data={blogData} />
      <FAQSection data={faqData} />
      <CallToAction data={calltoaction} />
    </>
  );
};

export default Home;
