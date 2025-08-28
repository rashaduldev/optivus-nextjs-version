import { getListPage } from "@/lib/contentParser";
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
import IndustryCards from "@/partials/TechnologiesSection";
import TestimonialsSection from "@/partials/TestimonialsSection";

const Home = () => {
  const homepage = getListPage("homepage/_index.md");
  const testimonial = getListPage("sections/testimonial.md");
  const calltoaction = getListPage("sections/call-to-action.md");
  const { frontmatter } = homepage;
  const { banner } = frontmatter;

  return (
    <>
      <SeoMeta />
      <Banner banner={banner} />
      <AboutMe />
      <BrandSection />
      <SmarterManagement />
      <Industry />
      <IndustryCards />
      <GettingStarted />
      <TestimonialsSection data={testimonial} />
      <BlogSection />
      <FAQSection />
      <CallToAction data={calltoaction} />
    </>
  );
};

export default Home;
