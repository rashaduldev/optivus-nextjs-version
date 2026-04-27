import { getListPage } from "@/lib/contentParser";
import CallToAction from "@/partials/Call-to-action";
import PageHeader from "@/components/PageHeader";
import GettingStarted from "@/partials/Getting-started";
import { BlogData, FAQData, GettingStartedData } from "@/types";
import { getMDData } from "@/helpers/mdHelper";
import BlogSection from "@/partials/BlogSection";
import FAQSection from "@/partials/FAQSection";

const HowItWorksPage = async () => {
  const calltoaction = getListPage("sections/call-to-action.md");
    const faqData = getMDData<FAQData>("sections/faq.md");
    const blogData = getMDData<BlogData>("sections/blog.md");
  const gsData = getMDData<GettingStartedData>("sections/gettingstarted.md");

  return (
    <div className="pt-28">
      <PageHeader 
        skewtext="Get started"
        skewBg="bg-quinary"
        alignment="center"
        textColor="text-text-dark"
        title="Getting started is simple"
        description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
      />
      <GettingStarted showHeader={false} data={gsData} />
      <BlogSection data={blogData} />
      <FAQSection data={faqData} />
      <CallToAction data={calltoaction.frontmatter} />
    </div>
  );
};

export default HowItWorksPage;
