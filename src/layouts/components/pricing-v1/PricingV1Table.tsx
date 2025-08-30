import BrandSection from "@/partials/BrandSection";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../SectionHeader";
import { BrandData } from "@/types";
import { getMDData } from "@/helpers/mdHelper";
const brandData = getMDData<BrandData>("sections/brandimg.md");

const PricingV1Table: React.FC = () => {
  return (
    <section className="">
      <BrandSection
        data={brandData}
        paddingT="pt-[50px]"
        paddingB="pb-[60px]"
        paddingLR="px-[30px]"
      />
      <div className="">
        <div>
          <div 
           data-aos="fade-up"
           data-aos-duration="1000"
          className="text-center pt-5 px-6">
            <h4 className="text-[36px leading-9">
              Startup Boost Plan: Free for first year
            </h4>
            <p className="mt-3 mb-5 max-w-[545px] mx-auto">
              Designed exclusively for startups less than 1 year old to help
              them kickstart their AI journey.
            </p>
            <button>
              <Link
                href="/contact"
                className="btn btn-secondary w-full text-center"
              >
                Apply for free plan
              </Link>
            </button>
          </div>
          <div className="section-sm pb-0 my-10 lg:my-0">
            <div className="mb-5 md:mb-10 lg:mb-18">
              <SectionHeader
                skewtext="Compare"
                skewBg="bg-secondary"
                rotateY="skew-y-6"
                alignment="center"
                title="Compare our pricing plans"
                description="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits."
              />
            </div>
          </div>
        </div>
        {/* Desktop Table */}
        <div
        data-aos="fade-up"
        data-aos-duration="1000"
        className="overflow-x-auto hidden md:block container">
          <table className="min-w-full table-auto border border-border text-left">
            <thead className="text-text-light">
              <tr>
                <th
                  colSpan={2}
                  className="w-[40%] text-lg leading-7 font-semibold p-6 border border-border"
                >
                  Features
                </th>
                <th className="w-[20%] text-lg leading-7 font-semibold p-6 border border-border text-center">
                  Starter
                </th>
                <th className="w-[20%] text-lg leading-7 font-semibold p-6 border border-border text-center">
                  Professional
                </th>
                <th className="w-[20%] text-lg leading-7 font-semibold p-6 border border-border text-center">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">User Accounts</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      The number of users allowed to access the plan.
                    </span>
                  </div>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Up to 5</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Up to 25</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Unlimited</p>
                </td>
              </tr>
              {/* Row 2 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Core AI Tools</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      Access to essential AI features and modules.
                    </span>
                  </div>
                </td>
                {["starter", "pro", "enterprise"].map((plan) => (
                  <td
                    key={plan}
                    className="p-6 border border-border text-center"
                  >
                    <Image
                      src="/images/table/active.svg"
                      alt={`${plan} includes core AI tools`}
                      width={20}
                      height={20}
                      className="mx-auto"
                    />
                  </td>
                ))}
              </tr>
                {/* Row 3 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Core AI Tools</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      Access to essential AI features and modules.
                    </span>
                  </div>
                </td>
                {["starter", "pro", "enterprise"].map((plan) => (
                  <td
                    key={plan}
                    className="p-6 border border-border text-center"
                  >
                    <Image
                      src="/images/table/active.svg"
                      alt={`${plan} includes core AI tools`}
                      width={20}
                      height={20}
                      className="mx-auto"
                    />
                  </td>
                ))}
              </tr>
                {/* Row 4 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Core AI Tools</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      Access to essential AI features and modules.
                    </span>
                  </div>
                </td>
                {["starter", "pro", "enterprise"].map((plan) => (
                  <td
                    key={plan}
                    className="p-6 border border-border text-center"
                  >
                    <Image
                      src="/images/table/active.svg"
                      alt={`${plan} includes core AI tools`}
                      width={20}
                      height={20}
                      className="mx-auto"
                    />
                  </td>
                ))}
              </tr>
                {/* Row 5 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Core AI Tools</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      Access to essential AI features and modules.
                    </span>
                  </div>
                </td>
                {["starter", "pro", "enterprise"].map((plan) => (
                  <td
                    key={plan}
                    className="p-6 border border-border text-center"
                  >
                    <Image
                      src="/images/table/active.svg"
                      alt={`${plan} includes core AI tools`}
                      width={20}
                      height={20}
                      className="mx-auto"
                    />
                  </td>
                ))}
              </tr>
               {/* Row 6 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Industry-Specific AI Models</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      The number of users allowed to access the plan.
                    </span>
                  </div>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Basic</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Advanced</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Fully Scalable</p>
                </td>
              </tr>
               {/* Row 7 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Dedicated Account Manager</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      The number of users allowed to access the plan.
                    </span>
                  </div>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Limited</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Moderate</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Full API Suite with Premium Support</p>
                </td>
              </tr>
               {/* Row 8 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Integration Support</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      The number of users allowed to access the plan.
                    </span>
                  </div>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Basic</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Advanced</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Full Integration Support</p>
                </td>
              </tr>
               {/* Row 9 */}
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <div className="flex flex-col gap-[5px] my-5">
                    <h6 className="text-lg leading-7">Scalability</h6>
                    <span className="text-xs leading-5 max-w-[230px]">
                      The number of users allowed to access the plan.
                    </span>
                  </div>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Limited</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Advanced</p>
                </td>
                <td className="p-6 border border-border text-center">
                  <p className="text-xs leading-5">Enterprise-Grade Security</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Table Example */}
        <div className="md:hidden mt-10">
          <table className="min-w-full table-auto border border-border text-left">
            <thead>
              <tr>
                <th
                  colSpan={2}
                  className="p-6 text-lg leading-7 text-text-light border border-border font-semibold"
                >
                  Features
                </th>
                <th className="p-6 text-lg leading-7 text-text-light border border-border text-center font-semibold">
                  Starter
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={2} className="p-6 border border-border">
                  <h6 className="text-lg leading-7">User Accounts</h6>
                </td>
                <td className="p-6 text-sm leading-5 border border-border text-center">
                  Up to 5
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default PricingV1Table;
