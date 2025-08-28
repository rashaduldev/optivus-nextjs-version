import PricingV1 from '@/components/pricing-v1/PricingV1';
import PricingV1Table from '@/components/pricing-v1/PricingV1Table';
import { getListPage } from '@/lib/contentParser';
import CallToAction from '@/partials/Call-to-action';
import FAQSection from '@/partials/FAQSection';
import TestimonialsSection from '@/partials/TestimonialsSection';

const PricingV1Page = () => {
     const calltoaction = getListPage("sections/call-to-action.md");
     const testimonial = getListPage("sections/testimonial.md");
   return (
      <div>
         <PricingV1/>
         <PricingV1Table/>
         <TestimonialsSection data={testimonial}/>
         <FAQSection/>
         <CallToAction data={calltoaction}/>
      </div>
   );
};

export default PricingV1Page;