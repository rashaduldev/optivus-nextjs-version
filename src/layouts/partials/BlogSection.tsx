"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { BlogCard } from "@/types";
import ArrowButton from "@/components/ArrowButton";
import SectionHeader from "@/components/SectionHeader";

const blogData: BlogCard[] = [
  {
    id: 1,
    category: "Technology",
    title: "AI for Startups: Cost-Effective Tools to Accelerate Growth",
    desc: "Exploring the intersection of AI and environmental real-world applications.",
    image: "/images/blogs/technology.avif",
    alt: "Predictive Analytics",
    duration: 1000,
    href: "/blog-details",
  },
  {
    id: 2,
    category: "Machine Learning",
    title: "AI in Action: Real-World Use Cases Across Industries",
    desc: "Investigating machine learning applications in climate modeling.",
    image: "/images/blogs/machine.avif",
    alt: "Cloud AI Integration",
    duration: 2000,
    href: "/blog-details",
  },
  {
    id: 3,
    category: "Data Science",
    title: "The Intersection of AI and IoT: Building Smarter Systems",
    desc: "Enhancing urban mobility through smart traffic systems.",
    image: "/images/blogs/data.avif",
    alt: "Optivus AI Assistant",
    duration: 2000,
    href: "/blog-details",
  },
  {
    id: 4,
    category: "Robotics",
    title: "How AI is Revolutionizing Robotics Automation",
    desc: "Innovations in AI-driven robots enhancing manufacturing.",
    image: "/images/blogs/technology.avif",
    alt: "Robotics AI",
    duration: 3500,
    href: "/blog-details",
  },
  {
    id: 5,
    category: "Cybersecurity",
    title: "AI Enhancing Cybersecurity: Protecting Digital Assets",
    desc: "Using AI to detect threats and secure networks in real-time.",
    image: "/images/blogs/machine.avif",
    alt: "AI in Cybersecurity",
    duration: 4000,
    href: "/blog-details",
  },
  {
    id: 6,
    category: "Healthcare",
    title: "AI Transforming Healthcare: Innovations and Impact",
    desc: "Improving diagnostics and patient care with AI solutions.",
    image: "/images/blogs/data.avif",
    alt: "AI in Healthcare",
    duration: 4500,
    href: "/blog-details",
  },
  {
    id: 7,
    category: "Finance",
    title: "AI in Finance: Risk Management and Fraud Detection",
    desc: "Leveraging AI to secure financial transactions and predict risks.",
    image: "/images/blogs/technology.avif",
    alt: "AI in Finance",
    duration: 5000,
    href: "/blog-details",
  },
  {
    id: 8,
    category: "Education",
    title: "AI in Education: Personalized Learning Experiences",
    desc: "Tailoring education through AI-driven adaptive technologies.",
    image: "/images/blogs/machine.avif",
    alt: "AI in Education",
    duration: 5500,
    href: "/blog-details",
  },
  {
    id: 9,
    category: "Sustainability",
    title: "Sustainable AI: Creating a Greener Future with Technology",
    desc: "Exploring AI innovations that support environmental sustainability.",
    image: "/images/blogs/data.avif",
    alt: "Sustainable AI",
    duration: 6000,
    href: "/blog-details",
  },
];

export default function BlogSection() {
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const blogid = document.getElementById("blogSection");
      if (blogid) {
        visibleCount;
      } else {
        setVisibleCount(6);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [visibleCount]);

  return (
    <section className="section-sm" id="blogSection">
      <div className="container">
        <div className="mb-8 md:mb-16">
          <SectionHeader
            skewtext="Blogs"
            alignment="center"
            skewBg="bg-secondary"
            title="Latest news from the industry"
            description="By analyzing historical trends and real-time data, our solution enables smarter energy planning and reduced overhead."
            rotateY="skew-y-6"
          />
        </div>
        <div
          id="blogListSection"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {blogData.slice(0, visibleCount).map((card) => (
            <a
              key={card.id}
              href={card.href}
              data-aos="fade-up"
              data-aos-duration={card.duration}
              className="blog-card group relative h-[350px] md:h-[550px] rounded-3xl"
            >
              {/* BG Image */}
              <Image
                src={card.image}
                alt={card.alt}
                fill
                className="object-cover rounded-3xl"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-[227px] bg-gradient-to-t from-light via-light/90 to-gradient rounded-b-3xl"></div>
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                <div className="hidden md:block">
                  <div className="flex justify-end">
                    <ArrowButton padding={"p-7"} />
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2 text-text-dark">
                  <span className="text-sm leading-6 py-1 px-4 rounded-full bg-text-light text-text-dark w-fit">
                    {card.category}
                  </span>
                  <h6 className="text-xl leading-7 font-medium text-text-dark tracking-[-0.5px]">
                    {card.title}
                  </h6>
                  <span className="text-xs leading-5 text-text-dark/[0.64]">
                    {card.desc}
                  </span>
                </div>
              </div>
            </a>
          ))}
          {/* Load More Button */}
          {/* {visibleCount < blogData.length && (
        <div id="blogLoadMoreWrapper" className="col-span-full flex justify-center mt-8">
          <button
            id="blogLoadMoreBtn"
            onClick={() => setVisibleCount(blogData.length)}
            className="px-6 py-3 bg-dark text-white rounded-full shadow-md hover:scale-105 transition-all"
          >
            Load More
          </button>
        </div>
      )} */}
        </div>
      </div>
    </section>
  );
}
