"use client";

export default function PricingTableDesktop() {
  return (
    <h2>V2</h2>
    // <div className="overflow-x-auto hidden md:block">
    //   <table className="min-w-full table-auto text-left">
    //     <thead className="text-text-light">
    //       <tr>
    //         <th colSpan={2} className="h5 p-6 border-none">Features</th>
    //         {planNames.map((plan, idx) => (
    //           <th
    //             key={plan}
    //             scope="col"
    //             className={`p-6 h5 text-center ${idx === 1 ? "bg-dark rounded-t-3xl" : "border-none"}`}
    //           >
    //             {plan}
    //           </th>
    //         ))}
    //       </tr>
    //     </thead>
    //     <tbody>
    //       {pricingFeatures.map((feature, rowIdx) => (
    //         <tr key={rowIdx}>
    //           <td colSpan={2} className="p-6 border-none">
    //             <div className="flex flex-col gap-[5px] my-5">
    //               <h6>{feature.name}</h6>
    //               <span className="sm text-default max-w-[230px]">{feature.description}</span>
    //             </div>
    //           </td>
    //           {feature.values.map((val, colIdx) => (
    //             <td
    //               key={colIdx}
    //               className={`p-6 text-center ${
    //                 colIdx === 1 ? "bg-dark" : "border-none"
    //               } ${rowIdx === pricingFeatures.length - 1 && colIdx === 1 ? "rounded-b-3xl" : ""}`}
    //             >
    //               <div className="max-w-[140px] h-[3.125vw] flex items-center justify-center mx-auto text-sm leading-5 text-default">
    //                 {val === "active" ? (
    //                   <Image src="/images/table/active.svg" width={24} height={24} alt="✔" />
    //                 ) : val === "cross" ? (
    //                   <Image src="/images/table/cross.svg" width={24} height={24} alt="✖" />
    //                 ) : (
    //                   val
    //                 )}
    //               </div>
    //             </td>
    //           ))}
    //         </tr>
    //       ))}
    //     </tbody>
    //   </table>
    // </div>
  );
}
