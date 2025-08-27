// components/PricingComparisonTable.tsx
"use client";

import Image from "next/image";
import React from "react";

const PricingComparisonTable: React.FC = () => {
  return (
    <>
      {/* Desktop Table */}
      <div className="overflow-x-auto hidden md:block">
        <table className="min-w-full table-auto border border-border text-left">
          <thead className="text-text-light">
            <tr>
              <th colSpan={2} className="w-[40%] h6 font-semibold p-6 border border-border">
                Features
              </th>
              <th className="w-[20%] h6 font-semibold p-6 border border-border text-center">
                Starter
              </th>
              <th className="w-[20%] h6 font-semibold p-6 border border-border text-center">
                Professional
              </th>
              <th className="w-[20%] h6 font-semibold p-6 border border-border text-center">
                Enterprise
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Example Row */}
            <tr>
              <td colSpan={2} className="p-6 border border-border">
                <div className="flex flex-col gap-[5px] my-5">
                  <h6>User Accounts</h6>
                  <span className="sm text-default max-w-[230px]">
                    The number of users allowed to access the plan.
                  </span>
                </div>
              </td>
              <td className="p-6 border border-border text-center">
                <p className="sm span text-default">Up to 5</p>
              </td>
              <td className="p-6 border border-border text-center">
                <p className="sm span text-default">Up to 25</p>
              </td>
              <td className="p-6 border border-border text-center">
                <p className="sm span text-default">Unlimited</p>
              </td>
            </tr>

            {/* Example Row with icons */}
            <tr>
              <td colSpan={2} className="p-6 border border-border">
                <div className="flex flex-col gap-[5px] my-5">
                  <h6>Core AI Tools</h6>
                  <span className="sm text-default max-w-[230px]">
                    Access to essential AI features and modules.
                  </span>
                </div>
              </td>
              {["starter", "pro", "enterprise"].map((plan) => (
                <td key={plan} className="p-6 border border-border text-center">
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
          </tbody>
        </table>
      </div>

      {/* Mobile Table Example */}
      <div className="md:hidden mt-10">
        <table className="min-w-full table-auto border border-border text-left">
          <thead>
            <tr>
              <th colSpan={2} className="p-6 border border-border font-semibold">
                Features
              </th>
              <th className="p-6 border border-border text-center font-semibold">
                Starter
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={2} className="p-6 border border-border">
                <h6>User Accounts</h6>
              </td>
              <td className="p-6 border border-border text-center">Up to 5</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default PricingComparisonTable;
