import SectionHeader from '@/components/SectionHeader';
import { getMDData } from '@/helpers/md';
import BlogSection from '@/partials/BlogSection';
import CallToAction from '@/partials/Call-to-action';
import ReviewSection from '@/partials/ReviewSection';
import { BlogData, Call_to_action, ReviewData } from '@/types';
import React from 'react';

const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
const blogData = getMDData<BlogData>("sections/blog.md");
const reviewRaw = getMDData<any>("sections/review.md");

const reviewData: ReviewData = {
  items: reviewRaw.items || reviewRaw.data?.items || [],
};

const ReviewPage = () => {
    return (
        <div>
         <section className="section-sm">
        <div className="container py-20">
        <div className='mb-10'>
        <SectionHeader
          skewtext="Testimonials"
          skewBg="bg-tertiary"
          textColor="text-text-dark"
          alignment="center"
          title="Hear from our clients"
          description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
          rotateY="skew-y-6"
        />
        </div>
        <ReviewSection data={reviewData}/>
        </div>
      </section>
            <BlogSection data={blogData} />
            <CallToAction data={calltoaction}/>
        </div>
    );
};

export default ReviewPage;