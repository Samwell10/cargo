import { DollarSign, ListChecks, Lock, UserRoundPlus } from "lucide-react";

export default function MobileSteps() {
  return (
    <div className="grid grid-cols-4 gap-4 p-2">
      {/* Step 1 */}
      <div className="flex-shrink-0">
        <div className="w-8 h-8 flex items-center justify-center text-primary rounded-full border bg-[#F1F1F1] dark:bg-gray-800 dark:border-gray-700">
          <UserRoundPlus className="w-5 h-5" />
        </div>
        <p className="mt-2 text-sm font-medium text-[#161616] dark:text-gray-100">
          Create Account
        </p>
      </div>

      {/* Step 2 */}
      <div className="flex-shrink-0">
        <div className="w-8 h-8 flex items-center justify-center text-[#161616]/50 rounded-full border bg-[#F1F1F1] dark:bg-gray-800 dark:border-gray-700">
          <DollarSign className="w-5 h-5" />
        </div>
        <p className="mt-2 text-sm font-medium text-[#161616]/50 dark:text-gray-400">
          Payment Setup
        </p>
      </div>

      {/* Step 3 */}
      <div className="flex-shrink-0">
        <div className="w-8 h-8 flex items-center justify-center text-[#161616]/50 rounded-full border bg-[#F1F1F1] dark:bg-gray-800 dark:border-gray-700">
          <Lock className="w-5 h-5" />
        </div>
        <p className="mt-2 text-sm font-medium text-[#161616]/50 dark:text-gray-400">
          Secure Transactions
        </p>
      </div>

      {/* Step 4 */}
      <div className="flex-shrink-0">
        <div className="w-8 h-8 flex items-center justify-center text-[#161616]/50 rounded-full border bg-[#F1F1F1] dark:bg-gray-800 dark:border-gray-700">
          <ListChecks className="w-5 h-5" />
        </div>
        <p className="mt-2 text-sm font-medium text-[#161616]/50 dark:text-gray-400">
          Track Payments
        </p>
      </div>
    </div>
  );
}
