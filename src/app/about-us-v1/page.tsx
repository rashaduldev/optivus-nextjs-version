"use client";

import Image from "next/image";
import Team from "@/components/Team"; // replace with actual path
import Blog from "@/components/Blog"; // replace with actual path
import BrandImagesSection from "@/components/BrandImagesSection"; // replace with actual path
import CallToAction from "@/components/CallToAction"; // replace with actual path
import PageHeader from "@/components/PageHeader"; // replace with actual path
import MiddleSectionHeader from "@/components/MiddleSectionHeader"; // replace with actual path

const AboutUs: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Banner Section */}
      <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
        <div
          className="absolute top-0 inset-0 w-[100%] h-[70%] bg-cover bg-center animate-horizontal-expand origin-center -z-10"
          style={{ backgroundImage: "url('images/banner.svg')" }}
        ></div>

        {/* Glow layers */}
        <div className="glow-layer left-1/2 -top-20"></div>
        <div className="glow-layer left-[10%] top-0"></div>
        <div className="glow-layer -right-[20%] top-[10%]"></div>

        <div className="container">
          {/* Page Header */}
          <header>
            <PageHeader
              title="About Us"
              subtitle="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
              skewText="About Us"
              skewRotate="-rotate-3"
              padding="px-6"
              gap="gap-0"
              textColor="text-text-dark"
              bgColor="bg-quinary"
            />
          </header>

          {/* About Text Section */}
          <section data-aos="fade-up" data-aos-duration="1000" className="mt-10 lg:mt-20">
            <div className="mx-auto flex flex-col lg:flex-row gap-5 md:gap-10 justify-center lg:max-w-[1140px]">
              <h3 className="text-center lg:text-left max-w-full md:max-w-3xl lg:max-w-[880px] mx-auto">
                At Optivus, we believe that technology is more{" "}
                <span className="text-primary">than just a tool</span>, it’s a catalyst for
                transformation. Founded with a vision to empower <span className="text-primary">industries</span> through AI.
              </h3>

              <aside className="text-center lg:text-end w-full lg:max-w-[180px] flex gap-4 md:gap-10 flex-col md:flex-row lg:flex-col mx-auto justify-center">
                <div className="mb-3 md:mb-10">
                  <h2 className="text-primary font-medium text-5xl md:text-6xl">
                    <span className="counter text-primary" data-target="200">0</span>+
                  </h2>
                  <p className="text-default">Satisfied customers</p>
                </div>
                <div>
                  <h2 className="text-primary font-medium text-5xl md:text-6xl">
                    <span className="counter text-primary" data-target="63">0</span>%
                  </h2>
                  <p className="text-default">Project Success Rate</p>
                </div>
              </aside>
            </div>

            {/* Images */}
            <div className="flex flex-col md:flex-row gap-10 items-center mt-10 md:mt-20">
              <figure className="flex-1">
                <Image
                  className="rounded-3xl h-[395px] md:h-[550px] object-cover"
                  src="/images/about/about-v1-1.avif"
                  alt="Team working on AI projects"
                  width={550}
                  height={550}
                />
              </figure>
              <figure className="flex-1">
                <Image
                  className="rounded-3xl h-[395px] md:h-[550px] object-cover"
                  src="/images/about/about-v1-2.avif"
                  alt="AI technology implementation"
                  width={550}
                  height={550}
                />
              </figure>
            </div>
          </section>
        </div>
      </section>

      {/* Brand Images Section */}
      <BrandImagesSection paddingB="pb-15" paddingT="pt-[50px]" />

      {/* Mission Section */}
      <section data-aos="fade-up" data-aos-duration="1000" className="section-sm">
        <div className="container flex flex-col lg:flex-row gap-8 lg:gap-16">
          <header className="min-w-[355px] items-center md:items-start text-center lg:text-left">
            <div className="middle-section">
              <h6 className="text-[12px] span bg-tertiary px-10 inline-block w-fit transform skew-x-[-20deg] -rotate-3 shadow-md skew-before">
                <span className="inline-block transform text-sm font-medium leading-[24px] skew-x-[12deg] text-text-dark">
                  Mission
                </span>
              </h6>
            </div>
            <h2 className="mt-4">Our Mission</h2>
          </header>

          <div className="max-w-[722px] mx-auto lg:mx-left text-center lg:text-left">
            <p className="text-default h6">
              To lead the future of AI innovation and inspire global progress through intelligent solutions. By pushing the boundaries of AI, we aim to create a world where technology enhances lives, businesses, and the environment.
            </p>
            <p className="text-default mt-9 h6">
              To enable businesses to harness the full potential of AI for innovation, growth, and impact. We are dedicated to creating AI technologies that are ethical, scalable, and impactful, bridging the gap between human ingenuity and technological excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Rated Cards Section */}
      <section className="section-sm pt-0 md:pt-10">
        <div className="container">
          <div data-aos="fade-up" data-aos-duration="1000" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 text-center xl:text-left">
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h1 className="text-primary"><span className="counter h1" data-target="12">0</span>k+</h1>
              <p className="text-default">Successful Projects</p>
            </article>
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h1 className="text-primary"><span className="counter h1" data-target="30">0</span>%</h1>
              <p className="text-default">Efficiency Gains</p>
            </article>
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h2 className="text-primary"><span className="counter h1" data-target="24">0</span>%</h2>
              <p className="text-default">Contribution to AI Growth</p>
            </article>
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h1 className="text-primary"><span className="counter h1" data-target="98">0</span>%</h1>
              <p className="text-default">Client Satisfaction Rate</p>
            </article>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-sm pt-10">
        <div className="container" data-aos="fade-up" data-aos-duration="1000">
          <header className="flex flex-col items-center text-center gap-4 max-w-[790px] mx-auto">
            <div className="middle-section">
              <h6 className="text-[12px] span bg-tertiary px-10 inline-block w-fit transform skew-x-[-20deg] -rotate-3 shadow-md skew-before">
                <span className="inline-block transform text-sm font-medium leading-[24px] skew-x-[12deg] text-text-dark">
                  Team
                </span>
              </h6>
            </div>
            <h2>Meet our team</h2>
            <p className="text-default max-w-[590px]">Revolutionizing the Tech Landscape with AI-Driven Solutions...</p>
          </header>
          <div className="mt-10 md:mt-20" id="home-page">
            <Team />
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section-sm pt-15">
        <div className="container">
          <MiddleSectionHeader
            title="Latest news from the industry"
            subtitle="By analyzing historical trends and real-time data..."
            skewText="Blogs"
            textColor="text-text-light"
            skewRotate="rotate-6"
            bgColor="bg-secondary"
            maxWidth="max-w-[600px]"
            padding="px-8"
            textSize="text-[3.75rem]"
          />
          <div id="blogListSection" className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-2 md:gap-x-6 gap-y-2 md:gap-y-6 mt-[4rem]">
            <Blog />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CallToAction />
    </div>
  );
};

export default AboutUs;
