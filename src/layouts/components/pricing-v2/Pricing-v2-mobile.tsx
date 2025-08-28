"use client";

export default function PricingTableMobile() {
  return (
    <h1>v2</h1>
    // <div className="md:hidden flex flex-col gap-8">
    //   {planNames.map((plan, colIdx) => (
    //     <div key={plan} className="w-full rounded-xl overflow-hidden flex flex-col gap-4">
    //       <table className="min-w-full table-auto text-left border-collapse border border-border">
    //         <thead className="text-text-light">
    //           <tr>
    //             <th colSpan={2} className="h5 p-6 border-none">Features</th>
    //             <th
    //               className={`text-[20px] w-[10%] leading-[34px] font-semibold p-6 text-center ${
    //                 colIdx === 1 ? "bg-dark rounded-t-3xl" : "border-none"
    //               }`}
    //             >
    //               {plan}
    //             </th>
    //           </tr>
    //         </thead>
    //         <tbody>
    //           {pricingFeatures.map((feature, rowIdx) => (
    //             <tr key={rowIdx}>
    //               <td colSpan={2} className="p-6 border-none">
    //                 <div className="flex flex-col gap-[5px] my-5">
    //                   <h6>{feature.name}</h6>
    //                   <span className="sm text-default max-w-[230px]">{feature.description}</span>
    //                 </div>
    //               </td>
    //               <td
    //                 className={`p-6 text-center ${
    //                   colIdx === 1 ? "bg-dark" : "border-none"
    //                 } ${rowIdx === pricingFeatures.length - 1 && colIdx === 1 ? "rounded-b-3xl" : ""}`}
    //               >
    //                 <div className="max-w-[140px] h-[3.125vw] flex items-center justify-center mx-auto text-sm leading-5 text-default">
    //                   {feature.values[colIdx] === "active" ? (
    //                     <Image src="/images/table/active.svg" width={24} height={24} alt="✔" />
    //                   ) : feature.values[colIdx] === "cross" ? (
    //                     <Image src="/images/table/cross.svg" width={24} height={24} alt="✖" />
    //                   ) : (
    //                     feature.values[colIdx]
    //                   )}
    //                 </div>
    //               </td>
    //             </tr>
    //           ))}
    //         </tbody>
    //       </table>
    //     </div>
    //   ))}
    // </div>
  );
}
