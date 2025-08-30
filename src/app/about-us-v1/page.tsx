import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeader from "@/components/SectionHeader";
import TeamSection from "@/partials/TeamSection";
import BrandSection from "@/partials/BrandSection";
import PageHeader from "@/components/PageHeader";
import Image from "next/image";
import { BlogData, BrandData, Call_to_action } from "@/types";
import { getMDData } from "@/helpers/mdHelper";
import CallToAction from "@/partials/Call-to-action";
import BlogSection from "@/partials/BlogSection";
import SeoMeta from "@/partials/SeoMeta";
const brandData = getMDData<BrandData>("sections/brandimg.md");

const AboutUs: React.FC = () => {
const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
const blogData = getMDData<BlogData>("sections/blog.md");
  return (
   <>
   <SeoMeta/>
    <div className="overflow-hidden">
      <section className="section-sm pt-25 md:pt-45 pb-6 relative overflow-hidden">
        {/* Glow layers */}
        <div className="glow-layer left-1/2 -top-20"></div>
        <div className="glow-layer left-[10%] top-0"></div>
        <div className="glow-layer -right-[20%] top-[10%]"></div>

        <div className="container">
          <header>
            <PageHeader
              title="About Us"
              description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
              skewtext="About Us"
              skewBg="bg-secondary"
              textColor="text-text-dark"
              alignment="center"
            />
          </header>
          <section
            data-aos="fade-up"
            data-aos-duration="1000"
            className="mt-10 lg:mt-18"
          >
            <div className="mx-auto flex flex-col lg:flex-row gap-5 md:gap-10 justify-center lg:max-w-[1140px]">
              <h3 className="text-center text-3xl lg:text-[48px] leading-10 lg:leading-14 font-medium lg:text-left lg:tracking-[-1.5px] max-w-full md:max-w-3xl lg:max-w-[880px] mx-auto opacity-[0.9]">
                At Optivus, we believe that technology is more{" "}
                <span className="text-primary">than just a tool</span>, it’s a
                catalyst for transformation. Founded with a vision to empower{" "}
                <span className="text-primary">industries</span> through AI.
              </h3>

              <aside className="text-center lg:text-end w-full lg:max-w-[180px] flex gap-4 md:gap-10 flex-col md:flex-row lg:flex-col mx-auto justify-center">
                <div className="mb-3 md:mb-10">
                  <h2 className="text-primary font-medium text-5xl md:text-[60px] leading-16">
                    <AnimatedCounter target={200} />+
                  </h2>
                  <p className="leading-7">Satisfied customers</p>
                </div>
                <div>
                  <h2 className="text-primary font-medium text-5xl md:text-[60px] leading-16">
                    <AnimatedCounter target={63} />%
                  </h2>
                  <p className="leading-7">Project Success Rate</p>
                </div>
              </aside>
            </div>

            {/* Images */}
            <div className="flex flex-col md:flex-row gap-10 items-center mt-10 md:mt-18">
              <figure className="flex-1">
                <Image
                  className="rounded-4xl h-[395px] md:h-[550px] w-full object-cover"
                  src="/images/about/about-v1-1.avif"
                  alt="Team working on AI projects"
                  width={550}
                  height={550}
                />
              </figure>
              <figure className="flex-1">
                <Image
                  className="rounded-4xl h-[395px] md:h-[550px] w-full object-cover"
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
      <BrandSection
        data={brandData}
        paddingT="pt-[50px]"
        paddingB="pb-[60px]"
        paddingLR="px-[30px]"
      />
      {/* Mission Section */}
      <section
        data-aos="fade-up"
        data-aos-duration="1000"
        className="section-sm"
      >
        <div className="container flex flex-col lg:flex-row gap-8 lg:gap-16">
          <header className="min-w-[355px] items-center md:items-start text-center lg:text-left">
            <SectionHeader
              title="Our Mission"
              skewtext="Mission"
              skewBg="bg-tertiary"
            />
          </header>

          <div className="max-w-[730px] mx-auto lg:mx-0 text-center lg:text-left text-xl">
            <p className="text-lg">
              To lead the future of AI innovation and inspire global progress
              through intelligent solutions. By pushing the boundaries of AI, we
              aim to create a world where technology enhances lives, businesses,
              and the environment.
            </p>
            <p className="mt-8 text-lg">
              To enable businesses to harness the full potential of AI for
              innovation, growth, and impact. We are dedicated to creating AI
              technologies that are ethical, scalable, and impactful, bridging
              the gap between human ingenuity and technological excellence.
            </p>
          </div>
        </div>
      </section>
      {/* Rated Cards Section */}
      <section className="section-sm pt-0 md:pt-10">
        <div className="container">
          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 text-center xl:text-left"
          >
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h1 className="text-primary text-7xl leading-20 font-medium">
                <AnimatedCounter target={12} />
                k+
              </h1>
              <p>Successful Projects</p>
            </article>
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h1 className="text-primary text-7xl leading-20 font-medium">
                <AnimatedCounter target={30} />%
              </h1>
              <p>Efficiency Gains</p>
            </article>
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h1 className="text-primary text-7xl leading-20 font-medium">
                <AnimatedCounter target={24} />%
              </h1>
              <p>Contribution to AI Growth</p>
            </article>
            <article className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
              <h1 className="text-primary text-7xl leading-20 font-medium">
                <AnimatedCounter target={98} />%
              </h1>
              <p>Client Satisfaction Rate</p>
            </article>
          </div>
        </div>
      </section>
      {/* Team Section */}
      <TeamSection id="teamSection" />
      <div id="bogsection">
        <BlogSection data={blogData} />
        </div>
      {/* Call to Action */}
      <CallToAction data={calltoaction} />
    </div>
   </>
  );
};

export default AboutUs;
