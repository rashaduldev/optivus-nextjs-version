"use client";

import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import MiddleSectionHeader from "@/components/MiddleSectionHeader";
import CoreValues from "@/components/CoreValues";
import Team from "@/components/Team";
import CallToAction from "@/components/CallToAction";

const AboutUsV2: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Banner Section */}
      <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
        <div
          className="absolute top-0 inset-0 w-full h-[70%] bg-cover bg-center animate-horizontal-expand origin-center -z-10"
          style={{ backgroundImage: "url('images/banner.svg')" }}
        ></div>

        {/* Glow layers */}
        <div className="glow-layer left-1/2 -top-20"></div>
        <div className="glow-layer left-[10%] top-0"></div>
        <div className="glow-layer -right-[20%] top-[10%]"></div>

        <div className="container flex flex-col gap-10 md:gap-20" data-aos="fade-up" data-aos-duration="1000">
          <header>
            <PageHeader
              title="Our Story"
              subtitle="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
              skewText="About Us"
              skewRotate="-rotate-3"
              padding="px-8"
              gap="gap-0"
              textColor="text-text-light"
              bgColor="bg-secondary"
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
              <h3 className="xl:max-w-[495px] mb-5 md:mb-10">
                Founded with a vision to empower <span className="text-primary h3">through</span> AI.
              </h3>
              <a href="/contact.html" className="btn-secondary">
                Contact Us
              </a>
            </div>
            <div className="xl:max-w-[612px] text-center xl:text-left">
              <p className="text-default h6">
                To lead the future of AI innovation and inspire global progress through intelligent solutions. By pushing the boundaries of AI, we aim to create a world where technology enhances lives.
              </p>
              <div className="h-4 xl:h-[34px]"></div>
              <p className="text-default h6">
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
            <MiddleSectionHeader
              title="Our core values"
              subtitle="Revolutionizing the Tech Landscape with AI-Driven Solutions..."
              skewText="Core Values"
              textColor="text-text-dark"
              skewRotate="-rotate-6"
              bgColor="bg-tertiary"
              maxWidth="max-w-[590px]"
              padding="px-6"
              textSize="text-[3.75rem]"
            />
          </header>
          <div className="mt-10 md:mt-20">
            <CoreValues />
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
            <header className="text-center xl:text-left mb-5 xl:mb-15">
              <h3 className="mb-5 xl:mb-10">
                Our Vision <span className="text-primary h3">and</span> Mission
              </h3>
            </header>
            <div>
              <p className="text-default h6">
                To lead the future of AI innovation and inspire global progress through intelligent solutions. By pushing the boundaries of AI, we aim to create a world.
              </p>
              <div className="h-4 xl:h-[34px]"></div>
              <p className="text-default h6">
                To enable businesses to harness the full potential of AI for innovation, growth, and impact.
              </p>
            </div>
            <aside className="flex flex-col gap-5 md:flex-row xl:gap-10 text-center xl:text-right max-w-[385px] mx-auto xl:max-w-full xl:mx-0 mt-5">
              <div className="w-full xl:max-w-[185px]">
                <h2 className="font-medium"><span className="counter" data-target="200">0</span>+</h2>
                <p className="text-default">Satisfied customers</p>
              </div>
              <div className="w-full xl:max-w-[185px]">
                <h2 className="font-medium"><span className="counter" data-target="63">0</span>%</h2>
                <p className="text-default">Project Success Rate</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="section-sm pt-5 md:pt-10 xl:pt-20">
        <div
          className="container flex flex-col xl:flex-row gap-5 md:gap-10 justify-between"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <header className="xl:max-w-[495px] w-full text-center xl:text-left">
            <div className="skew-section mb-4">
              <h4 className="sm bg-primary px-6 inline-block w-fit transform skew-x-[-20deg] -rotate-3 skew-before mx-auto lg:mx-0 tracking-[0.2px]">
                <span className="inline-block transform font-medium skew-x-[12deg] text-text-dark">Metrics</span>
              </h4>
            </div>
            <h2>Key Metrics That Define Us</h2>
            <p className="max-w-[600px] mx-auto xl:mx-0 text-default">
              Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation.
            </p>
            <a href="/contact.html" className="btn-secondary mx-auto md:mx-0 mt-5 xl:mt-15">
              Join Us
            </a>
          </header>
          <div className="xl:max-w-[628px] w-full grid grid-cols-1 md:grid-cols-2 gap-6 text-center xl:text-left">
            <article className="px-10 py-15 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="font-medium text-primary"><span className="counter" data-target="12">0</span>k+</h1>
              <p className="text-default">Successful Projects</p>
            </article>
            <article className="px-10 py-15 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="font-medium text-primary"><span className="counter" data-target="30">0</span>%</h1>
              <p className="text-default">Efficiency Gains</p>
            </article>
            <article className="px-10 py-15 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="font-medium text-primary"><span className="counter" data-target="24">0</span>%</h1>
              <p className="text-default">Contribution to AI Growth</p>
            </article>
            <article className="px-10 py-15 rounded-4xl bg-dark xl:max-w-[302px]">
              <h1 className="font-medium text-primary"><span className="counter" data-target="98">0</span>%</h1>
              <p className="text-default">Client Satisfaction Rate</p>
            </article>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-sm">
        <div className="container">
          <header>
            <MiddleSectionHeader
              title="Meet our team"
              subtitle="Revolutionizing the Tech Landscape with AI-Driven Solutions..."
              skewText="Team"
              skewRotate="-rotate-3"
              padding="px-10"
              gap="gap-0"
              maxWidth="max-w-[590px]"
              textColor="text-text-light"
              bgColor="bg-secondary"
            />
          </header>
          <div id="team-page" className="mt-10 md:mt-20">
            <Team />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CallToAction />
    </div>
  );
};

export default AboutUsV2;
