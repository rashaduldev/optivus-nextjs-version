import SectionHeader from "@/components/SectionHeader";
import { getMDData } from "@/helpers/md";
import CallToAction from "@/partials/Call-to-action";
import FAQSection from "@/partials/FAQSection";
import Button from "@/shortcodes/Button";
import { Call_to_action, FAQData } from "@/types";
import React from "react";

const ContactPage = () => {
  const faqData = getMDData<FAQData>("sections/faq.md");
  const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
  return (
    <section className="section-sm pt-32">
      <div className="mb-10">
        <SectionHeader
          skewtext="Contact us"
          skewBg="bg-quinary"
          textColor="text-text-dark"
          alignment="center"
          title="Need a help? Contact us"
          description="Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration"
          rotateY="-skew-y-3"
        />
        <div
          className="flex flex-col gap-10 md:gap-20 my-10 container"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          {/* Form + Info */}
          <div className="w-full mx-auto p-5 md:p-20 bg-dark rounded-4xl flex flex-col lg:flex-row-reverse gap-16 md:gap-34 border border-default/50">
            {/* Form */}
            <div className="md:max-w-125 w-full mx-auto">
              <form
                action="#"
                method="post"
                className="flex flex-col w-full gap-11"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Full name *"
                  required
                  className="w-full p-0 pb-4 placeholder-default border-0 border-b-[0.5px] border-default/50 rounded-none focus:outline-none focus:ring-0 transition duration-300 focus:border-b focus:border-tertiary bg-dark leading-7 text-text-light"
                />
                <input
                  type="text"
                  name="email"
                  placeholder="Email Address *"
                  required
                  className="w-full p-0 pb-4 placeholder-default border-0 border-b-[0.5px] border-default/50 rounded-none focus:outline-none focus:ring-0 transition duration-300 focus:border-b focus:border-tertiary bg-dark leading-7 text-text-light"
                />
                <input
                  type="number"
                  name="phone"
                  placeholder="Phone Number *"
                  required
                  className="w-full p-0 pb-4 placeholder-default border-0 border-b-[0.5px] border-default/50 rounded-none focus:outline-none focus:ring-0 transition duration-300 focus:border-b focus:border-tertiary bg-dark leading-7 text-text-light"
                />
                <textarea
                  name="message"
                  placeholder="Message *"
                  rows={4}
                  required
                  className="w-full p-0 pb-4 placeholder-default border-0 border-b-[0.5px] border-default/50 rounded-none focus:outline-none focus:ring-0 transition duration-300 focus:border-b focus:border-tertiary bg-dark leading-7 text-text-light"
                ></textarea>
                <Button
                  label="Send Message"
                  type="submit"
                  className="btn-secondary w-full mx-auto text-center"
                ></Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="md:max-w-101.25 flex flex-col gap-20">
              <div className="flex flex-col gap-2">
                <h6 className="text-default">Reach out to us</h6>
                <a href="mailto:hello@optivus.me" className="hover:underline h3">
                  hello@optivus.me
                </a>
              </div>

              <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-2">
                  <h5 className="text-primary">Headquarters:</h5>
                  <h6 className="text-default p">
                    123 Innovation Drive, Tech City, CA 94016, USA
                  </h6>
                </div>
                <div className="flex flex-col gap-2">
                  <h5 className="text-primary">Phone:</h5>
                  <h6 className="text-default p">+1 (800) 555-OPTIVUS</h6>
                </div>
                <div className="flex flex-col gap-2">
                  <h5 className="text-primary">Working Hours:</h5>
                  <h6 className="text-default p">
                    Monday to Friday: <br /> 9 AM - 6 PM (PST)
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FAQSection data={faqData} />
      <CallToAction data={calltoaction} />
    </section>
  );
};

export default ContactPage;
