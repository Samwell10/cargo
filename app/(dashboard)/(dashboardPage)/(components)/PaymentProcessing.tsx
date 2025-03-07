import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function PaymentProcessing() {
  const payments = [
    {
      name: "Biffco Enterprises Ltd.",
      date: "21 Desember, 2024",
      time: "02:40 AM",
      status: "Received",
      amount: "$645 USD",
    },
    {
      name: "Barone LLC.",
      date: "21 Desember, 2024",
      time: "02:40 AM",
      status: "Received",
      amount: "$745 USD",
    },
  ];

  return (
    <div className="p-4 bg-white dark:bg-[#1F1F1F] rounded-[16px] space-y-4 border dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="font-satoshi font-semibold text-black dark:text-white">
          Payment Processing
        </h2>
        <Button size="sm" variant={"secondary"}>
          See more <ChevronRight />
        </Button>
      </div>

      {/* Payments List */}
      <ul className="space-y-4 overflow-auto min-h-[100px]">
        {payments.map((payment, index) => (
          <li
            key={index}
            className="flex justify-between items-center border-t pt-2 border-gray-200 dark:border-gray-700 dark:bg-[#242424]"
          >
            <div>
              <h3 className="text-sm font-medium text-black dark:text-white">
                {payment.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {payment.date} • {payment.time}
              </p>
            </div>
            <span className="text-xs text-green-500 bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded-full inline-block mt-1">
              {payment.status}
            </span>
            <p className="text-sm font-semibold text-black dark:text-white">
              {payment.amount}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
