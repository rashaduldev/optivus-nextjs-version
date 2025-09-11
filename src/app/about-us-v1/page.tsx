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

const AboutUsV1: React.FC = () => {
  const aboutUsData = getMDData<any>("aboutusv1/aboutusv1.md");
  const brandData = getMDData<BrandData>("sections/brandimg.md");
  const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  const blogData = getMDData<BlogData>("sections/blog.md");

  return (
    <>
      <SeoMeta />
      <div className="overflow-hidden">
        {/* Page Header */}
        <section className="section-sm pt-25 md:pt-45 pb-6">
          <div className="container">
            <PageHeader {...aboutUsData.pageHeader} />
          </div>
        </section>

        {/* Hero / Stats */}
        <section data-aos="fade-up" data-aos-duration="1000" className="mt-10 lg:mt-18 container">
          <div className="container flex flex-col lg:flex-row gap-5 md:gap-10 justify-center lg:max-w-[1140px]">
            <h3 className="text-center text-3xl lg:text-[48px] leading-10 lg:leading-14 font-medium lg:text-left lg:tracking-[-1.5px] max-w-full md:max-w-3xl lg:max-w-[880px] mx-auto opacity-[0.9]">
              {aboutUsData.hero.text.split(" ").map((word: string, i: number) => (
                <span
                  key={i}
                  className={aboutUsData.hero.highlight?.includes(word.replace(/[.,]/g, "")) ? "text-primary" : ""}
                >
                  {word + " "}
                </span>
              ))}
            </h3>

            <aside className="text-center lg:text-end w-full lg:max-w-[180px] flex gap-4 md:gap-10 flex-col md:flex-row lg:flex-col mx-auto justify-center">
              {aboutUsData.hero.stats.map((stat: any, idx: number) => (
                <div key={idx} className="mb-3 md:mb-10">
                  <h2 className="text-primary font-medium text-5xl md:text-[60px] leading-16">
                    <AnimatedCounter target={stat.value} />
                    {stat.suffix}
                  </h2>
                  <p className="leading-7">{stat.label}</p>
                </div>
              ))}
            </aside>
          </div>

          {/* Images */}
          <div className="flex flex-col md:flex-row gap-10 items-center mt-10 md:mt-18">
            {aboutUsData.images.map((img: any, idx: number) => (
              <figure key={idx} className="flex-1">
                <Image
                  className="rounded-4xl h-[395px] md:h-[550px] w-full object-cover"
                  src={img.src}
                  alt={img.alt}
                  width={550}
                  height={550}
                />
              </figure>
            ))}
          </div>
        </section>

        {/* Brand Section */}
        <BrandSection data={brandData} paddingT="pt-[50px]" paddingB="pb-[60px]" paddingLR="px-[30px]" />

        {/* Mission Section */}
        <section data-aos="fade-up" data-aos-duration="1000" className="section-sm">
          <div className="container flex flex-col lg:flex-row gap-8 lg:gap-16">
            <header className="min-w-[355px] items-center md:items-start text-center lg:text-left">
              <SectionHeader
                title={aboutUsData.mission.title}
                skewtext={aboutUsData.mission.skewtext}
                skewBg={aboutUsData.mission.skewBg}
              />
            </header>

            <div className="max-w-[730px] mx-auto lg:mx-0 text-center lg:text-left text-xl">
              {aboutUsData.mission.paragraphs.map((p: string, idx: number) => (
                <p key={idx} className="text-lg mt-8">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Rated Cards */}
        <section className="section-sm pt-0 md:pt-10">
          <div className="container">
            <div data-aos="fade-up" data-aos-duration="1000" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 text-center xl:text-left">
              {aboutUsData.ratedCards.map((card: any, idx: number) => (
                <article key={idx} className="rounded-4xl border border-border bg-dark flex flex-col justify-center px-[25px] py-[60px]">
                  <h1 className="text-primary text-7xl leading-20 font-medium">
                    <AnimatedCounter target={card.value} />
                    {card.suffix}
                  </h1>
                  <p>{card.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <TeamSection id="teamSection" />

        {/* Blog Section */}
        <div id="blogsection">
          <BlogSection data={blogData} />
        </div>

        {/* Call to Action */}
        <CallToAction data={calltoaction} />
      </div>
    </>
  );
};

export default AboutUsV1;
