// data/pricingFeatures.ts
export type FeatureRow = {
  name: string;
  description: string;
  values: (string | "active" | "cross")[];
};

export const pricingFeatures: FeatureRow[] = [
  {
    name: "User Accounts",
    description: "The number of users allowed to access the plan.",
    values: ["Up to 5", "Up to 25", "Unlimited", "Unlimited"],
  },
  {
    name: "Advanced Analytics",
    description: "The number of users allowed to access the plan.",
    values: ["active", "active", "active", "active"],
  },
  {
    name: "Custom AI Solutions",
    description: "The number of users allowed to access the plan.",
    values: ["cross", "cross", "active", "active"],
  },
  {
    name: "Real-Time Data Processing",
    description: "The number of users allowed to access the plan.",
    values: ["cross", "active", "active", "active"],
  },
  {
    name: "Industry-Specific AI Models",
    description: "The number of users allowed to access the plan.",
    values: ["Limited", "Limited", "Advanced", "Fully Scalable"],
  },
  {
    name: "Dedicated Account Manager",
    description: "The number of users allowed to access the plan.",
    values: ["Basic", "Moderate", "Full API Suite with Premium Support", "Full API Suite with Premium Support"],
  },
  {
    name: "Integration Support",
    description: "The number of users allowed to access the plan.",
    values: ["Limited", "Advanced", "Advanced", "Enterprise-Grade Security"],
  },
  {
    name: "Scalability",
    description: "The number of users allowed to access the plan.",
    values: ["active", "active", "active", "active"],
  },
];

export const planNames = ["Starter", "Professional", "Enterprise", "Corporate"];
