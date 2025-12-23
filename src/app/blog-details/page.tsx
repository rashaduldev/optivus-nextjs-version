import { getMDData } from "@/helpers/md";
import BlogSection from "@/partials/BlogSection";
import CallToAction from "@/partials/Call-to-action";
import { BlogData, Call_to_action } from "@/types";
import Image from "next/image";


const BlogDetails = () => {
      const blogData = getMDData<BlogData>("sections/blog.md");
      const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  return (
    <>
      <article className="section-sm pt-25 md:pt-45 relative overflow-hidden">
        {/* Background Banner */}
        <div
          className="absolute top-0 inset-0 w-full h-[20%] bg-cover bg-center animate-horizontal-expand origin-center -z-10"
          style={{ backgroundImage: "url('/images/banner.svg')" }}
        ></div>

        {/* Glow layers */}
        <div className="glow-layer left-1/2 -top-20"></div>
        <div className="glow-layer left-[10%] top-0"></div>
        <div className="glow-layer -right-[20%] top-[10%]"></div>

        <div className="container" data-aos="fade-up" data-aos-duration="1000">
          {/* Blog Header */}
          <header className="mb-8 md:mb-15 text-center md:text-left">
            <h1 className="mb-4 md:mb-6 text-3xl md:text-5xl font-bold leading-tight">
              AI for Startups: Cost-Effective Tools to Accelerate Growth
            </h1>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="relative w-13.5 h-13.5">
                <Image
                  src="/images/review/ronald.avif"
                  alt="Ronald Richards"
                  fill
                  className="rounded-full border-[3px] border-white object-cover"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-semibold">Ronald Richards</span>
                <span className="text-sm text-gray-500">Project Manager</span>
              </div>
            </div>
          </header>

          {/* Blog Feature Image */}
          <figure className="max-w-full mx-auto mt-6 md:mt-10 rounded-4xl overflow-hidden relative aspect-video">
            <Image
              src="/images/blogs/technology.avif"
              alt="AI for Startups"
              fill
              className="w-full object-cover rounded-4xl"
              priority
            />
          </figure>

          {/* Blog Content */}
          <section className="max-w-300 mx-auto mt-10 md:mt-20 space-y-12">
            {/* Introduction */}
            <div className="space-y-7.5">
              <h2 className="font-medium text-2xl md:text-3xl">Introduction</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                The digital marketing landscape is ever-evolving, driven by rapid
                advancements in technology and changing consumer behaviors. In 2024,
                marketers must stay ahead of emerging trends to maintain their
                competitive edge. From AI-driven strategies to hyper-personalization,
                this blog explores the key developments shaping the future of digital
                marketing and offers actionable insights for businesses to thrive in
                this dynamic environment.
              </p>
            </div>

            {/* Section 1 */}
            <div className="space-y-7.5">
              <h2 className="font-medium text-2xl md:text-3xl">1. AI-Powered Revolution</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                Artificial intelligence (AI) continues to transform the digital
                marketing landscape in unprecedented ways. In 2024, AI is expected to
                dominate how businesses strategize and execute campaigns. AI-driven
                tools can predict customer behavior, optimize ad placements, and even
                create personalized content. Predictive analytics allows brands to
                anticipate market trends and consumer preferences, ensuring timely
                and effective campaigns.
              </p>
              <h3 className="text-xl font-semibold">Maximized efficiency through retargeting and high-performing keywords.</h3>
              <figure className="mt-6 relative w-full h-100">
                <Image
                  src="/images/blogs/blog-details.webp"
                  alt="blog-details"
                  fill
                  className="rounded-2xl object-cover"
                />
              </figure>
            </div>

            {/* Section 2 */}
            <div className="space-y-7.5">
              <h2 className="font-medium text-2xl md:text-3xl">2. The Rise of Hyper-Personalization</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                In an era where consumers are bombarded with content, personalization
                has become a key differentiator. Hyper-personalization goes beyond
                just addressing users by name—it involves creating tailor-made
                experiences based on real-time data. Statistics reveal that 80% of
                consumers are more likely to buy from brands that offer personalized
                experiences.
              </p>
            </div>

            {/* Section 3, 4, 5... follow the same pattern */}
            <div className="space-y-7.5">
              <h2 className="font-medium text-2xl md:text-3xl">3. The Growth of Voice and Visual Search</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                As technology evolves, voice and visual search capabilities are
                reshaping how users find and interact with content online. Devices
                like Amazon Echo and Google Home have made voice search a staple in
                households. By 2025, it’s projected that voice and visual searches
                will account for over 30% of global e-commerce sales.
              </p>
            </div>
          </section>
        </div>
      </article>

      <BlogSection data={blogData} />
      <CallToAction data={calltoaction} />
    </>
  );
};

export default BlogDetails;