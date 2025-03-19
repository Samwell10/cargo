// import { Button } from "@/components/ui/button";
// import { ChevronRight } from "lucide-react";

// export default function PaymentProcessing() {
//   const payments = [
//     {
//       name: "Biffco Enterprises Ltd.",
//       date: "21 Desember, 2024",
//       time: "02:40 AM",
//       status: "Received",
//       amount: "$645 USD",
//     },
//     {
//       name: "Barone LLC.",
//       date: "21 Desember, 2024",
//       time: "02:40 AM",
//       status: "Received",
//       amount: "$745 USD",
//     },
//   ];

//   return (
//     <div className="p-4 bg-white dark:bg-[#1F1F1F] rounded-[16px] space-y-4 border dark:border-gray-700">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h2 className="font-satoshi font-semibold text-black dark:text-white">
//           Payment Processing
//         </h2>
//         <Button size="sm" variant={"secondary"}>
//           See more <ChevronRight />
//         </Button>
//       </div>

//       {/* Payments List */}
//       <ul className="space-y-4 overflow-auto min-h-[100px]">
//         {payments.map((payment, index) => (
//           <li
//             key={index}
//             className="flex justify-between items-center border-t pt-2 border-gray-200 dark:border-gray-700 dark:bg-[#242424]"
//           >
//             <div>
//               <h3 className="text-sm font-medium text-black dark:text-white">
//                 {payment.name}
//               </h3>
//               <p className="text-xs text-gray-500 dark:text-gray-400">
//                 {payment.date} • {payment.time}
//               </p>
//             </div>
//             <span className="text-xs text-green-500 bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded-full inline-block mt-1">
//               {payment.status}
//             </span>
//             <p className="text-sm font-semibold text-black dark:text-white">
//               {payment.amount}
//             </p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

"use client";

import { Button } from "@/components/ui/button";
import { ChevronRight, Loader2 } from "lucide-react";
import { useGetBillingTransactionsQuery } from "@/redux/appData";
import Link from "next/link";

export default function PaymentProcessing() {
  const { data: transactions, isLoading } =
    useGetBillingTransactionsQuery(undefined);

  return (
    <div className='h-full space-y-4'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <h2 className='font-satoshi font-semibold text-black dark:text-white'>
          Payment Processing
        </h2>
        {transactions && transactions?.length > 0 && (
          <Link href={"/payment"}>
            <Button size='sm' variant={"secondary"}>
              See more <ChevronRight />
            </Button>
          </Link>
        )}
      </div>

      {/* Loading State */}
      {isLoading ? (
        <Loader2 className='animate-spin' />
      ) : transactions?.length > 0 ? (
        <ul className='space-y-4 h-[85%] overflow-y-auto scrollbar-thin scrollbar-thumb-[#161616] scrollbar-track-[#F6F6F6]'>
          {transactions?.map((transaction: any, index: number) => (
            <li
              key={transaction.id || index}
              className='flex justify-between items-center border p-[16px] border-[#EAECF0] rounded-[16px] dark:border-gray-700 dark:bg-[#242424]'
            >
              <div>
                <h3 className='text-sm font-medium text-black dark:text-white'>
                  {transaction?.sender?.business_name ||
                    transaction?.sender?.name ||
                    "Unknown Sender"}
                </h3>
                <p className='text-xs text-gray-500 dark:text-gray-400'>
                {new Date(transaction.created_at).toLocaleDateString('en-US', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })} •{" "}
                  {new Date(transaction.created_at).toLocaleTimeString()}
                </p>
              </div>
              <span
                className={`capitalize flex items-center gap-2 text-xs font-medium p-[5px] rounded-full border border-[#EAECF0]`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    transaction.status === "PENDING"
                      ? " bg-red-500"
                      : transaction.status === "RECEIVED"
                      ? "bg-[#4759FF]"
                      : " bg-[#129E85]"
                  }`}
                />
                {transaction.status.toLowerCase()}
              </span>
              <p className='text-sm font-semibold text-black dark:text-white'>
                ${transaction.amount || "0.00"} USD
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className='text-center text-gray-500 dark:text-gray-400'>
          No transactions found.
        </p>
      )}
    </div>
  );
}
