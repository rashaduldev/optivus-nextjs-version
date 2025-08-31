"use client";
import Image from "next/image";
import SectionHeader from "../SectionHeader";
import { FeatureRow } from "@/types";

const features: FeatureRow[] = [
  {
    title: "User Accounts",
    desc: "The number of users allowed to access the plan.",
    starter: "Up to 5",
    professional: "Up to 25",
    enterprise: "Unlimited",
    corporate: "Unlimited",
  },
  {
    title: "Advanced Analytics",
    desc: "The number of users allowed to access the plan.",
    starter: "active",
    professional: "active",
    enterprise: "active",
    corporate: "active",
    isIcon: true,
  },
  {
    title: "Custom AI Solutions",
    desc: "The number of users allowed to access the plan.",
    starter: "cross",
    professional: "cross",
    enterprise: "active",
    corporate: "active",
    isIcon: true,
  },
  {
    title: "Real-Time Data Processing",
    desc: "The number of users allowed to access the plan.",
    starter: "cross",
    professional: "active",
    enterprise: "active",
    corporate: "active",
    isIcon: true,
  },
  {
    title: "Industry-Specific AI Models",
    desc: "The number of users allowed to access the plan.",
    starter: "Limited",
    professional: "Limited",
    enterprise: "Advanced",
    corporate: "Fully Scalable",
  },
  {
    title: "Dedicated Account Manager",
    desc: "The number of users allowed to access the plan.",
    starter: "Basic",
    professional: "Moderate",
    enterprise: "Full API Suite with Premium Support",
    corporate: "Full API Suite with Premium Support",
  },
  {
    title: "Integration Support",
    desc: "The number of users allowed to access the plan.",
    starter: "Limited",
    professional: "Advanced",
    enterprise: "Advanced",
    corporate: "Enterprise-Grade Security",
  },
  {
    title: "Scalability",
    desc: "The number of users allowed to access the plan.",
    starter: "active",
    professional: "active",
    enterprise: "active",
    corporate: "active",
    isIcon: true,
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case "active":
      return (
        <Image src="/images/table/active.svg" alt="" width={24} height={24} />
      );
    case "cross":
      return (
        <Image src="/images/table/cross.svg" alt="" width={24} height={24} />
      );
    default:
      return type;
  }
};

export default function PricingV2Table() {
  return (
    <section
      data-aos="fade-up"
      data-aos-duration="1000"
      className="section-sm pt-10 lg:pt-22 pb-10"
    >
      <div className="container">
        {/* Section Header */}
        <header className="text-center mb-10">
          <SectionHeader
            skewtext="Compare"
            skewBg="bg-secondary"
            alignment="center"
            textColor="text-text-dark"
            title="Compare our pricing plans"
            description="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits."
            rotateY="skew-y-6"
          />
        </header>

        {/* Desktop Table */}
        <div className="overflow-x-auto hidden md:block">
          <table className="min-w-full table-auto text-left">
            <thead className="text-text-light">
              <tr>
                <th colSpan={2} className="text-xl leading-7 font-medium p-5 border-none">
                  Features
                </th>
                <th className="text-xl leading-7 font-medium p-5 border-none text-center">Starter</th>
                <th className="text-lg leading-7 font-medium p-5 text-center bg-dark rounded-t-3xl">
                  Professional
                </th>
                <th className="text-xl leading-7 font-medium p-5 border-none text-center">Enterprise</th>
                <th className="text-xl leading-7 font-medium p-5 border-none text-center">Corporate</th>
              </tr>
            </thead>
            <tbody>
              {features.map((row, idx) => (
                <tr key={idx}>
                  <td colSpan={2} className="p-5 border-none">
                    <div className="flex flex-col gap-[5px] my-5">
                      <h6 className="text-lg leading-7">{row.title}</h6>
                      <span className="text-xs leading-5 max-w-[230px]">
                        {row.desc}
                      </span>
                    </div>
                  </td>
                  <td className="p-5 border-none text-center">
                    <div className="max-w-[140px] h-[3.125vw] flex items-center justify-center mx-auto text-xs leading-5 text-default">
                      {row.isIcon ? getIcon(row.starter) : row.starter}
                    </div>
                  </td>
                  <td className="p-5 bg-dark text-center">
                    <div className="max-w-[140px] h-[3.125vw] flex items-center justify-center mx-auto text-xs leading-5 text-default">
                      {row.isIcon
                        ? getIcon(row.professional)
                        : row.professional}
                    </div>
                  </td>
                  <td className="p-5 border-none text-center">
                    <div className="max-w-[140px] h-[3.125vw] flex items-center justify-center mx-auto text-xs leading-5 text-default">
                      {row.isIcon ? getIcon(row.enterprise) : row.enterprise}
                    </div>
                  </td>
                  <td className="p-5 border-none text-center">
                    <div className="max-w-[140px] h-[3.125vw] flex items-center justify-center mx-auto text-xs leading-5 text-default">
                      {row.isIcon ? getIcon(row.corporate) : row.corporate}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Tables */}
        <div className="md:hidden flex flex-col gap-8">
          {["starter", "professional", "enterprise", "corporate"].map(
            (planKey) => (
              <table
                key={planKey}
                className="min-w-full table-auto text-left border-collapse border border-border"
              >
                <thead className="text-text-light">
                  <tr>
                    <th colSpan={2} className="h5 p-5 border-none">
                      Features
                    </th>
                    <th
                      className={`text-[20px] w-[10%] leading-[34px] font-semibold p-5 text-center ${
                        planKey === "professional"
                          ? "bg-dark rounded-t-3xl"
                          : ""
                      }`}
                    >
                      {planKey.charAt(0).toUpperCase() + planKey.slice(1)}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((row) => (
                    <tr key={row.title}>
                      <td colSpan={2} className="p-5 border-none">
                        <div className="flex flex-col gap-[5px] my-5">
                          <h6 className="text-lg leading-7">{row.title}</h6>
                          <span className="text-xs leading-5 max-w-[230px]">
                            {row.desc}
                          </span>
                        </div>
                      </td>
                      <td className="p-5 border-none text-center">
                        <div className="max-w-[140px] h-[3.125vw] flex items-center justify-center mx-auto text-sm leading-5 text-default">
                          {getIcon(row[planKey as keyof FeatureRow] as string)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
