import SectionHeader from "@/components/SectionHeader";
import BlogSection from "@/partials/BlogSection";
import { getMDData } from "@/helpers/md";
import { BlogData, Call_to_action } from "@/types";
import FeaturedBlogsCarousel from "./_components/FeaturedBlogsCarousel";
import CallToAction from "@/partials/Call-to-action";

const BlogPage = () => {
  const blogData = getMDData<BlogData>("sections/blog.md");
  const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");

  const featuredBlogs = [
    {
      id: 1,
      title: "AI for Startups: Cost-Effective Tools to Accelerate Growth",
      desc: "Exploring the intersection of AI and environmental real-world applications.",
      image: "/images/blogs/data.avif",
      tags: ["Technology", "Artificial Intelligence"],
    },
    {
      id: 2,
      title: "Machine Learning Trends to Watch in 2025",
      desc: "Discover the latest advancements and predictions in machine learning for the coming year.",
      image: "/images/blogs/machine.avif",
      tags: ["Machine Learning", "Data Science"],
    },
    {
      id: 3,
      title: "The Future of Tech: How AI is Shaping Tomorrow",
      desc: "A look at how artificial intelligence is transforming industries and daily life.",
      image: "/images/blogs/technology.avif",
      tags: ["Technology", "Innovation"],
    },
  ];

  return (
    <>
      <section className="section-sm relative overflow-hidden">
        <div className="container pt-10">
          <div className="flex flex-col gap-10 md:gap-20">
            <SectionHeader
              skewtext="Blogs"
              skewBg="bg-quinary"
              textColor="text-text-dark"
              alignment="center"
              title="Latest news from the industry"
              description="Last updated on: October 12, 2024"
              rotateY="skew-y-3"
            />

            <FeaturedBlogsCarousel blogs={featuredBlogs} />
          </div>
        </div>
      </section>

      <BlogSection data={blogData} />
      <CallToAction data={calltoaction} />
    </>
  );
};

export default BlogPage;
