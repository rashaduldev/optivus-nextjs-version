import PricingV1 from '@/components/pricing-v1/PricingV1';
import PricingV1Table from '@/components/pricing-v1/PricingV1Table';
import SectionHeader from '@/components/SectionHeader';
import { getMDData } from '@/helpers/md';
import CallToAction from '@/partials/Call-to-action';
import FAQSection from '@/partials/FAQSection';
import TestimonialsSection from '@/partials/TestimonialsSection';
import { Call_to_action, FAQData, PageData } from '@/types';
const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
 const faqData = getMDData<FAQData>("sections/faq.md");
 const testimonial = getMDData<PageData>("sections/testimonial.md");

const PricingV1Page = () => {
   return (
      <div>
         <PricingV1/>
         <PricingV1Table/>
          <section className='section-sm'>
            <div className='container'>
               <SectionHeader
               skewtext="Testimonials"
               skewBg="bg-tertiary"
               alignment="center"
               title="Trusted by 5900+ businesses"
               description="Leveraging data-driven insights, we streamline resource distribution and support your path to a greener footprint."
               rotateY="skew-y-6"
            />
         <TestimonialsSection data={testimonial} /> 
            </div>
          </section>
         <FAQSection data={faqData} />
         <CallToAction data={calltoaction} />
      </div>
   );
};

export default PricingV1Page;