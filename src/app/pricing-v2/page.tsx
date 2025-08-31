import PricingV2 from "@/components/pricing-v2/PricingV2";
import PricingV2Table from "@/components/pricing-v2/PricingV2Table";
import { getMDData } from "@/helpers/md";
import BlogSection from "@/partials/BlogSection";
import BrandSection from "@/partials/BrandSection";
import CallToAction from "@/partials/Call-to-action";
import { BlogData, BrandData, Call_to_action } from "@/types";
const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
const brandData = getMDData<BrandData>("sections/brandimg.md");
  const blogData = getMDData<BlogData>("sections/blog.md");

const PricingV2Page = () => {
  return (
    <div>
      <PricingV2 />
      <BrandSection text="Trusted by thousands of clients worldwide" paddingT="pt-12" paddingB="pb-4" data={brandData} />
      <PricingV2Table />
      <BlogSection data={blogData} />
      <CallToAction data={calltoaction} />
    </div>
  );
};

export default PricingV2Page;
