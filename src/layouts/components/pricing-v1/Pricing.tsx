"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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
];

export default function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section className="section-sm pt-25 md:pt-45 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-0 inset-0 w-full h-[70%] bg-cover bg-center animate-horizontal-expand origin-center -z-10"
        style={{ backgroundImage: "url('/images/banner.svg')" }}
      />

      {/* Glow Layers */}
      <div className="glow-layer left-1/2 -top-20"></div>
      <div className="glow-layer left-[10%] top-0"></div>
      <div className="glow-layer -right-[20%] top-[30%]"></div>

      <div className="container flex flex-col items-center gap-[40px]">
        {/* Section Header */}
        <header className="text-center">
          <h2 className="text-3xl font-bold">Choose your plan</h2>
          <p className="max-w-2xl mx-auto text-default opacity-90">
            Join hundreds of companies who've doubled their efficiency while cutting costs by 40%
            through smart AI integration
          </p>
        </header>

        {/* Toggle */}
        <nav className="p-3 bg-dark max-w-[310px] mx-auto flex items-center justify-center gap-3 rounded-xl">
          <button
            onClick={() => setBilling("monthly")}
            className={`toggle-btn ${
              billing === "monthly"
                ? "bg-primary text-text-dark"
                : "bg-transparent text-text-light"
            } cursor-pointer font-medium rounded-md py-2 px-5`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling("yearly")}
            className={`toggle-btn ${
              billing === "yearly"
                ? "bg-primary text-text-dark"
                : "bg-transparent text-text-light"
            } cursor-pointer font-medium rounded-md py-2 px-6`}
          >
            Annually (-25%)
          </button>
        </nav>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className="bg-dark rounded-4xl p-10 flex flex-col gap-12 relative"
            >
              <header className="flex flex-col gap-8">
                <div>
                  <h5 className="text-lg font-semibold">{plan.name}</h5>
                  <p className="sm text-default opacity-90">{plan.desc}</p>
                </div>
                <h3 className="flex items-end gap-1">
                  <span className="pl-2 text-3xl font-bold">
                    ${billing === "yearly" ? plan.price * 12 * 0.75 : plan.price}
                  </span>
                  <span className="text-default font-normal">
                    / {billing === "yearly" ? "per year" : "per month"}
                  </span>
                </h3>
              </header>
              {plan.popular && (
                <span className="absolute right-10 px-3 py-[2px] bg-tertiary rounded-full text-sm font-medium text-text-dark">
                  Popular
                </span>
              )}
              <ul className="flex flex-col gap-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Image src="/images/Plus.svg" alt="plus" width={16} height={16} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary w-full text-center">
                Select plan
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
