"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PageHeader from "../PageHeader";

const plans = [
  {
    name: "Starter Plan",
    desc: "Perfect for small businesses and startups taking their first steps in AI.",
    price: 249,
    features: [
      "Access to core AI tools",
      "Basic analytics and reporting",
      "Limited user accounts",
      "On-site training and setup",
      "AI development",
    ],
    popular: false,
  },
  {
    name: "Professional Plan",
    desc: "Ideal for growing businesses looking to integrate AI into their operations.",
    price: 449,
    features: [
      "All Starter Plan features",
      "Advanced analytics and reporting",
      "Up to 25 user accounts",
      "Priority support",
      "Custom AI development",
    ],
    popular: true,
  },
  {
    name: "Enterprise Plan",
    desc: "Tailored for large-scale enterprises with complex needs.",
    price: 949,
    features: [
      "All Professional Plan features",
      "Advanced analytics and reporting",
      "Unlimited user accounts",
      "Dedicated account manager",
      "Custom AI development",
    ],
    popular: false,
  },
   {
    name: "Corporate Plan",
    desc: "Tailored for large-scale industrial use with complex needs.",
    price: 1249,
    features: [
      "All Professional Plan features",
      "Advanced analytics and reporting",
      "Unlimited user accounts",
      "Dedicated account manager",
      "Custom AI development",
    ],
    popular: false,
  },
];

export default function PricingV2() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section
    data-aos="fade-up"
    data-aos-duration="1000"
    className="section-sm pt-25 md:pt-45 pb-10">
      <div className="container">
        {/* Section Header */}
        <header className="text-center mb-10">
          <PageHeader 
          skewtext="Pricing plans"
          skewBg="bg-quinary"
          alignment="center"
          textColor="text-text-dark"
          title="Choose your plan"
          description="Join hundreds of companies who have doubled their efficiency while cutting costs by 40% through smart AI integration"
          />
        </header>
        {/* Toggle */}
      <div className="flex justify-center">
          <nav className="p-2 bg-dark inline-flex justify-center w-fit mx-auto items-center gap-2 mb-11 rounded-xl ">
          <button
            onClick={() => setBilling("monthly")}
            className={`text-sm leading-6 ${
              billing === "monthly"
                ? "bg-primary text-text-dark"
                : "bg-transparent text-text-light"
            } cursor-pointer font-medium rounded-md py-2 px-6`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling("yearly")}
            className={`text-sm leading-6 ${
              billing === "yearly"
                ? "bg-primary text-text-dark"
                : "bg-transparent text-text-light"
            } cursor-pointer font-medium rounded-md py-2 px-6`}
          >
            Annually (-25%)
          </button>
        </nav>
      </div>

        {/* Plans */}
        <div
        data-aos="fade-up"
        data-aos-duration="1000"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`${plan.popular?"bg-dark px-5":""} rounded-4xl py-9 relative`}
            >
              <header
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                  <h5 className="text-xl font-semibold mb-2">{plan.name}</h5>
                  <p className="text-sm/[0.9] lg:text-xs/[0.9] leading-5">{plan.desc}</p>
                <h3 className="flex items-end gap-1 text-base mt-7">
                  <span className="h3 leading-13">
                    ${billing === "yearly" ? plan.price * 12 * 0.75 : plan.price}
                  </span>
                  <span className="leading-7 text-text">
                    / {billing === "yearly" ? "per year" : "per month"}
                  </span>
                </h3>
              </header>
              <button className="my-11 w-full">
                 <Link href="/contact" className="btn btn-primary w-full text-center">
                Select plan
              </Link>
              </button>
              {plan.popular && (
                <span className="absolute top-4 right-6 px-3 py-[2px] bg-tertiary rounded-full text-sm font-medium text-text-dark">
                  Popular
                </span>
              )}
              <ul className="space-y-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm leading-6 text-text-light/[0.9]">
                    <Image src="/images/Plus.svg" alt="plus" width={16} height={16} />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
     
        </div>
    </section>
  );
}
