import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeader from "@/components/SectionHeader";
import TeamSection from "@/partials/TeamSection";
import PageHeader from "@/components/PageHeader";
import Image from "next/image";
import CallToAction from "@/partials/Call-to-action";
import { getMDData } from "@/helpers/md";
import { Call_to_action } from "@/types";

const AboutUsV2: React.FC = () => {
const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  return (
    <div className="overflow-hidden">
      {/* Head Section */}
      <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
        {/* Glow layers */}
        <div className="glow-layer left-1/2 -top-20"></div>
        <div className="glow-layer left-[10%] top-0"></div>
        <div className="glow-layer -right-[20%] top-[10%]"></div>

        <div className="container flex flex-col gap-10 md:gap-20" data-aos="fade-up" data-aos-duration="1000">
          <header>
            <PageHeader
              title="Our Story"
              description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
              skewtext="About Us"
              skewBg="bg-secondary"
              textColor="text-text-dark"
              alignment="center"
            />
          </header>

          <figure>
            <Image
              src="/images/about/about-us-v2.avif"
              className="rounded-4xl h-[618px] object-cover w-full"
              alt="About Us"
              width={1200}
              height={618}
            />
          </figure>

          <section
            data-aos="fade-up"
            data-aos-duration="1000"
            className="flex flex-col xl:flex-row gap-5 md:gap-10 xl:gap-20 items-center mx-auto text-center md:text-left"
          >
            <div className="text-center xl:text-left">
              <h3 className="text-3xl lg:text-[48px] leading-13 xl:max-w-[495px] mb-5 md:mb-10 tracking-[-1.5px]">
                Founded with a vision to empower <span className="text-primary">through</span> AI.
              </h3>
              <a href="/contact.html" className="btn btn-secondary bg-light ">
                Contact Us
              </a>
            </div>
            <div className="xl:max-w-[612px] text-center xl:text-left">
              <p className="text-lg leading-7 mb-7">
                To lead the future of AI innovation and inspire global progress through intelligent solutions. By pushing the boundaries of AI, we aim to create a world where technology enhances lives.
              </p>
              <p className="text-xl leading-8">
                To enable businesses to harness the full potential of AI for innovation, growth, and impact.
              </p>
            </div>
          </section>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-sm">
        <div className="container mt-0 xl:mt-10">
          <header>
            <SectionHeader
            skewtext="Core Values"
            alignment="center"
            skewBg="bg-tertiary"
            title="Our core values"
            description="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits."
          />
          </header>
          <div className="mt-10 md:mt-18">
            {/* <CoreValues /> */}
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="section-sm pt-20">
        <div
          className="container flex flex-col xl:flex-row items-center gap-10 md:gap-20"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <figure className="flex-1">
            <Image
              src="/images/about/v2/mission.avif"
              className="h-[532px] w-full object-cover rounded-4xl"
                width={593}
              height={532}
              alt="Mission"
            />
          </figure>
          <div className="flex-1 text-center xl:text-left">
            <header className="text-center xl:text-left mb-4 xl:mb-13">
              <h3 className="mb-5 xl:mb-10 text-[48px] leading-13 font-semibold">
                Our Vision <span className="text-primary h3">and</span> Mission
              </h3>
            </header>
              <p className="text-lg leading-7 mb-7">
                To lead the future of AI innovation and inspire global progress through intelligent solutions. By pushing the boundaries of AI, we aim to create a world.
              </p>
              <p className="text-lg leading-7">
                To enable businesses to harness the full potential of AI for innovation, growth, and impact.
              </p>
            <aside className="flex flex-col gap-4 md:flex-row xl:gap-8 text-center xl:text-right max-w-[385px] mx-auto xl:max-w-full xl:mx-0 mt-5">
              <div className="w-full xl:max-w-[185px]">
                <h2 className="font-medium text-[60px] leading-16"><AnimatedCounter target={200}/>+</h2>
                <p>Satisfied customers</p>
              </div>
              <div className="w-full xl:max-w-[185px]">
                <h2 className="font-medium text-[60px] leading-16"><AnimatedCounter target={63}/>%</h2>
                <p>Project Success Rate</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="section-sm pt-4 md:pt-10 xl:pt-18">
        <div
          className="container flex flex-col xl:flex-row gap-4 md:gap-10 justify-between items-center"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <header className="xl:max-w-[495px] w-full text-center xl:text-left">   
            <SectionHeader 
            title="Key Metrics That Define Us" 
            description="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation."
            skewtext="Metrics"
            skewBg="bg-quinary"
            alignment="left"
            textColor="text-text-dark"
            />
            <a href="/contact.html" className="btn btn-secondary mx-auto md:mx-0 mt-5 xl:mt-13">
              Join Us
            </a>
          </header>
          <div className="xl:max-w-[628px] w-full grid grid-cols-1 md:grid-cols-2 gap-6 text-center xl:text-left">
            <article className="px-9 py-13 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="text-[80px] leading-23 font-medium text-primary"><AnimatedCounter target={12}/>k+</h1>
              <p >Successful Projects</p>
            </article>
            <article className="px-9 py-13 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="text-[80px] leading-23 font-medium text-primary"><AnimatedCounter target={30}/>%</h1>
              <p >Efficiency Gains</p>
            </article>
            <article className="px-9 py-13 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="text-[80px] leading-23 font-medium text-primary"><AnimatedCounter target={24}/>%</h1>
              <p >Contribution to AI Growth</p>
            </article>
            <article className="px-9 py-13 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="text-[80px] leading-23 font-medium text-primary"><AnimatedCounter target={98}/>%</h1>
              <p>Client Satisfaction Rate</p>
            </article>
          </div>
        </div>
      </section>

     {/* Team Section */}
     <TeamSection id="teamPage" />

      {/* Call to Action */}
    <CallToAction data={calltoaction} />
    </div>
  );
};

export default AboutUsV2;
