import Image from "next/image";
import Link from "next/link";
import PageHeader from "../PageHeader";
import { getMDData } from "@/helpers/mdHelper";
// import BillingToggle from "./BillingToggle";

export default function PricingV1() {

  // Load markdown data
  const data = getMDData<any>("pricingv1/pricingv1.md");

  return (
    <section
      data-aos="fade-up"
      data-aos-duration="1000"
      className="section-sm pt-25 md:pt-45 pb-0"
    >
      <div className="container">
        {/* Section Header */}
        <header className="text-center mb-10">
          <PageHeader {...data.pageHeader} />
        </header>

    {/* <BillingToggle /> */}

        {/* Plans */}
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.plans.map((plan: any) => (
            <article key={plan.name} className="bg-dark rounded-4xl p-10 relative">
              <header data-aos="fade-up" data-aos-duration="1000">
                <h5 className="text-xl font-semibold mb-2">{plan.name}</h5>
                <p className="text-xs/[0.9] leading-5">{plan.desc}</p>
                <h3 className="flex items-end gap-1 text-base mt-7">
                  <span className="h3 leading-13">
                    {/* ${billing === "yearly" ? plan.price * 12 * 0.75 : plan.price} */}
                  </span>
                  <span className="leading-7 text-text">
                    {/* / {billing === "yearly" ? "per year" : "per month"} */}
                  </span>
                </h3>
              </header>
              {plan.popular && (
                <span className="absolute top-6 right-10 px-3 py-0.5 bg-tertiary rounded-full text-sm font-medium text-text-dark">
                  Popular
                </span>
              )}
              <ul className="space-y-4 my-11">
                {plan.features.map((f: string) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-sm leading-6 text-text-light/90"
                  >
                    <Image src="/images/Plus.svg" alt="plus" width={16} height={16} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-primary w-full text-center">
                Select plan
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
