import { getMDData } from "@/helpers/md";
import CallToAction from "@/partials/Call-to-action";
import FAQSection from "@/partials/FAQSection";
import Industry from "@/partials/Industry";
import TeamSection from "@/partials/TeamSection";
import Button from "@/shortcodes/Button";
import { Call_to_action, FAQData, IndustryData } from "@/types";
import Image from "next/image";

const TeamPage = () => {
 const industriesData = getMDData<IndustryData>("sections/industries.md");
 const faqData = getMDData<FAQData>("sections/faq.md");
  const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  return (
    <section className="section-sm">
    <div className="container">
          {/* --- Hero & Team Grid Section --- */}
      <div className="relative overflow-hidden">
        <div className="flex flex-col gap-10 md:gap-20 pt-10" data-aos="fade-up">
            <TeamSection />
        </div>
      </div>

      {/* --- Careers/Join Us Section --- */}
        <div className="container">
          <div className="flex flex-col xl:flex-row gap-10 xl:gap-20 items-center">
            <article className="flex-1 flex flex-col gap-5 md:gap-10 xl:gap-20 text-center xl:text-left">
              <h4 className="font-medium text-2xl md:text-3xl leading-snug">
                We believe in the power of collaboration and innovation. Together, we{" "}
                <span className="text-primary font-medium">aim to redefine</span> what’s possible with AI.
              </h4>

              <div className="max-w-70 flex flex-col gap-5 lg:gap-10 mx-auto xl:mx-0">
                <div className="flex flex-col gap-2">
                  <h4 className="font-medium text-xl">Want to join us?</h4>
                  <p className="text-default text-gray-600">
                    Explore our careers page to be part of the Optivus team.
                  </p>
                </div>
                  <Button label="Join Optivus" link="/contact" className="w-fit"></Button>
              </div>
            </article>

            <figure className="flex-1 flex justify-end relative">
              <div className="relative h-133.25 w-full max-w-150">
                <Image 
                  src="/images/team/team-section.avif" 
                  alt="Optivus Team" 
                  fill
                  className="rounded-4xl object-cover shadow-2xl"
                />
              </div>
            </figure>
          </div>
        </div>
      <Industry data={industriesData}/>
      <FAQSection data={faqData} />
      <CallToAction data={calltoaction} />
    </div>
    </section>
  );
};

export default TeamPage;