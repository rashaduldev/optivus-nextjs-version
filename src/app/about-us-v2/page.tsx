import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeader from "@/components/SectionHeader";
import TeamSection from "@/partials/TeamSection";
import BrandSection from "@/partials/BrandSection";
import PageHeader from "@/components/PageHeader";
import Image from "next/image";
import {
  AboutData,
  BlogData,
  BrandData,
  Call_to_action,
  SectionHeaderProps,
} from "@/types";
import { getMDData } from "@/helpers/mdHelper";
import CallToAction from "@/partials/Call-to-action";
import BlogSection from "@/partials/BlogSection";
import SeoMeta from "@/partials/SeoMeta";

const brandData = getMDData<BrandData>("sections/brandimg.md");

const AboutUsV2: React.FC = () => {
  const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  const blogData = getMDData<BlogData>("sections/blog.md");
  const aboutData = getMDData<AboutData>("about-v2/_index.md");
  const aboutHeader = getMDData<{ pageHeader: SectionHeaderProps }>(
    "about-v2/header.md",
  );

  return (
    <>
      <SeoMeta />
      <div className="overflow-hidden">
        <section className="section-sm pt-25 md:pt-45 pb-6">

          <div className="container">
            <header>
              <PageHeader
                title={aboutHeader.pageHeader.title}
                description={aboutHeader.pageHeader.description}
                skewtext={aboutHeader.pageHeader.skewtext}
                skewBg={aboutHeader.pageHeader.skewBg}
                textColor={aboutHeader.pageHeader.textColor}
                alignment={aboutHeader.pageHeader.alignment}
              />
            </header>

            {aboutData.visionMission.map((vm) => (
              <section
                key={vm.title}
                data-aos="fade-up"
                data-aos-duration="1000"
                className="mt-10 lg:mt-18"
              >
                <div className="mx-auto flex flex-col lg:flex-row gap-5 md:gap-10 justify-center lg:max-w-[1140px]">
                  <h3 className="text-center text-3xl lg:text-[48px] leading-10 lg:leading-14 font-medium lg:text-left lg:tracking-[-1.5px] max-w-full md:max-w-3xl lg:max-w-[880px] mx-auto opacity-[0.9]">
                    {vm.description1}
                  </h3>

                  <aside className="text-center lg:text-end w-full lg:max-w-[180px] flex gap-4 md:gap-10 flex-col md:flex-row lg:flex-col mx-auto justify-center">
                    {aboutData.cardsLeft.map((c) => (
                      <div key={c.text} className="mb-3 md:mb-10">
                        <h2 className="text-primary font-medium text-5xl md:text-[60px] leading-16">
                          <AnimatedCounter target={c.counter} />
                          {c.unit}
                        </h2>
                        <p className="leading-7">{c.text}</p>
                      </div>
                    ))}
                  </aside>
                </div>
                {/* Images */}
                <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="flex flex-col md:flex-row gap-10 items-center mt-10 md:mt-18">
                  <figure className="flex-1">
                    <Image
                      className="rounded-4xl h-[395px] md:h-[550px] w-full object-cover"
                      src={vm.img1}
                      alt={vm.title}
                      width={550}
                      height={550}
                    />
                  </figure>
                  <figure className="flex-1">
                    <Image
                      className="rounded-4xl h-[395px] md:h-[550px] w-full object-cover"
                      src={vm.img2}
                      alt={vm.title}
                      width={550}
                      height={550}
                    />
                  </figure>
                </div>
              </section>
            ))}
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
                title={aboutData.visionMission[0].title}
                skewtext="Mission"
                skewBg="bg-tertiary"
              />
            </header>

            <div className="max-w-[730px] mx-auto lg:mx-0 text-center lg:text-left text-xl">
              <p className="text-lg">
                {aboutData.visionMission[0].description1}
              </p>
              <p className="mt-8 text-lg">
                {aboutData.visionMission[0].description2}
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
              {aboutData.ratedCards.map((rc) => (
                <article
                  key={rc.text}
                  className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]"
                >
                  <h1 className="text-primary text-7xl leading-20 font-medium">
                    <AnimatedCounter target={rc.counter} />
                    {rc.unit}
                  </h1>
                  <p>{rc.text}</p>
                </article>
              ))}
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

export default AboutUsV2;
