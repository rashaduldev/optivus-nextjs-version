"use client";

import { useState } from "react";

export default function BillingToggle({ onChange }: { onChange: (b: "monthly" | "yearly") => void }) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const handleClick = (b: "monthly" | "yearly") => {
    setBilling(b);
    onChange(b);
  };

  return (
    <div className="flex justify-center">
      <nav className="p-2 bg-dark inline-flex justify-center w-fit mx-auto items-center gap-2 mb-11 rounded-xl ">
        <button
          onClick={() => handleClick("monthly")}
          className={`text-sm leading-6 ${billing === "monthly" ? "bg-primary text-text-dark" : "bg-transparent text-text-light"} cursor-pointer font-medium rounded-md py-2 px-6`}
        >
          Monthly
        </button>
        <button
          onClick={() => handleClick("yearly")}
          className={`text-sm leading-6 ${billing === "yearly" ? "bg-primary text-text-dark" : "bg-transparent text-text-light"} cursor-pointer font-medium rounded-md py-2 px-6`}
        >
          Annually (-25%)
        </button>
      </nav>
    </div>
  );
}
