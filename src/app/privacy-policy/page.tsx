import SectionHeader from '@/components/SectionHeader';
import { getMDData } from '@/helpers/md';
import CallToAction from '@/partials/Call-to-action';
import { Call_to_action } from '@/types';
import React from 'react';

const privacyPolicyPage = () => {
    const calltoaction = getMDData<Call_to_action>("sections/call-to-action.md");
    return (
        <section className='section-sm'>
            <div className='container'>
                <div className='pt-10'>
        <SectionHeader
          skewtext="Privacy policy"
          skewBg="bg-tertiary"
          textColor="text-text-dark"
          alignment="center"
          title="Privacy policy"
          description=""
          rotateY="-skew-y-3"
        />
        <div>
            <div className="container flex flex-col gap-10 md:gap-40" data-aos="fade-up" data-aos-duration="1000">
        <div className="max-w-3xl mx-auto mt-12">
          {/* Introduction */}
          <div className="">
            <h4 className="font-medium text-xl">Introduction</h4>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              We are committed to protecting your privacy and providing a secure and
              enjoyable online experience. This Privacy Policy governs the manner in
              which we collect, use, maintain, and disclose information collected
              from users (each, a &quot;User&quot;) of the product website (&quot;Site&quot;).
            </p>
          </div>

          <div className="w-full h-15"></div>

          {/* Personal Identification */}
          <div className="">
            <h5 className="text-lg font-semibold">Personal identification information</h5>
            <div className="w-full h-7.5"></div>
            <p className="text-default mb-4">
              We may collect personal identification information from Users in
              various ways, including but not limited to when Users visit our site,
              register on the site, place an order, subscribe to the newsletter,
              respond to a survey, fill out a form, and in connection with other
              activities, services, features, or resources we make available on our
              Site.
            </p>
            <p className="text-default">
              Users may be asked for, as appropriate, name, email address, mailing
              address, phone number, and payment information. Users may, however,
              visit our Site anonymously. We will collect personal identification
              information from Users only if they voluntarily submit such
              information to us.
            </p>
          </div>

          <div className="w-full h-15"></div>

          {/* Non-personal Identification */}
          <div className="">
            <h5 className="text-lg font-semibold">Non-personal identification information</h5>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              We may collect non-personal identification information about Users
              whenever they interact with our Site. Non-personal identification
              information may include the browser name, the type of computer, and
              technical information about Users&apos; means of connection to our Site,
              such as the operating system and the Internet service providers
              utilized.
            </p>
          </div>

          <div className="w-full h-15"></div>

          {/* Payment Information */}
          <div className="">
            <h5 className="text-lg font-semibold">Payment information</h5>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              We may collect payment information when Users make a purchase on our
              Site. This information is used solely for the purpose of processing
              payments and is securely handled by our payment processing partners.
            </p>
          </div>

          <div className="w-full h-15"></div>

          {/* How we use collected information */}
          <div className="">
            <h4 className="font-medium text-xl">How we use collected information</h4>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              [Your Company Name] may collect and use Users&apos; personal information
              for the following purposes:
            </p>
            <ul className="list-disc pl-4 marker:text-[0.8rem] mt-6 space-y-4">
              <li className="text-default pl-5">
                <strong>To process transactions:</strong> We may use the information Users provide
                when placing an order only to provide service to that order. We do
                not share this information with outside parties except to the
                extent necessary to provide the service.
              </li>
              <li className="text-default pl-5">
                <strong>To send periodic emails:</strong> The email address provided for order
                processing may be used to send information and updates pertaining
                to their order. It may also be used to respond to their inquiries,
                questions, and/or other requests.
              </li>
            </ul>
          </div>

          <div className="w-full h-15"></div>

          {/* Protection */}
          <div className="">
            <h4 className="font-medium text-xl">How we protect your information</h4>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              We adopt appropriate data collection, storage, and processing
              practices and security measures to protect against unauthorized
              access, alteration, disclosure, or destruction of your personal
              information, username, password, transaction information, and data
              stored on our Site.
            </p>
          </div>

          <div className="w-full h-15"></div>

          {/* Sharing Information */}
          <div className="">
            <h4 className="font-medium text-xl">Sharing your personal information</h4>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              We do not sell, trade, or rent Users&apos; personal identification
              information to others. We may share generic aggregated demographic
              information not linked to any personal identification information
              regarding visitors and users with our business partners, trusted
              affiliates, and advertisers for the purposes outlined above.
            </p>
          </div>

          <div className="w-full h-15"></div>

          {/* Cookies */}
          <div className="">
            <h4 className="font-medium text-xl">Cookies</h4>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              Our Site may use &quot;cookies&quot; to enhance User experience. Users&apos; web
              browsers place cookies on their hard drive for record-keeping purposes
              and sometimes to track information about them. Users may choose to set
              their web browser to refuse cookies or to alert you when cookies are
              being sent. If they do so, note that some parts of the Site may not
              function properly.
            </p>
          </div>

          <div className="w-full h-15"></div>

          {/* Policy Changes */}
          <div className="">
            <h4 className="font-medium text-xl">Changes to this privacy policy</h4>
            <div className="w-full h-7.5"></div>
            <p className="text-default">
              [Your Company Name] has the discretion to update this privacy policy at any time. When we do, we
              will revise the updated date at the bottom of this page. We encourage
              Users to frequently check this page for any changes to stay informed
              about how we are helping to protect the personal information we
              collect. You acknowledge and agree that it is your responsibility to
              review this privacy policy periodically and become aware of
              modifications.
            </p>
          </div>
        </div>
      </div>
        </div>
                </div>
                <CallToAction data={calltoaction} />
            </div>
        </section>
    );
};

export default privacyPolicyPage;