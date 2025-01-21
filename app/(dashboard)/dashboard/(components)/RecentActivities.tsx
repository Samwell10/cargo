import { DollarSign, FileText, RefreshCw } from "lucide-react";

const activities = [
  {
    title: "Payment Processed",
    description: "$50,000 USD to ABC Corp",
    icon: DollarSign,
    badge: "New",
    time: "2 min ago",
  },
  {
    title: "Document Verification",
    description: "Payment Escrow #12",
    icon: FileText,
    time: "5 min ago",
  },
  {
    title: "Contract Updates",
    description: "Payment Escrow #13",
    icon: FileText,
    time: "5 min ago",
  },
  {
    title: "Contract Updates",
    description: "Payment Escrow #13",
    icon: FileText,
    time: "5 min ago",
  },
];

export default function RecentActivity() {
  return (
    <div className="p-4 rounded-[16px] border bg-white dark:bg-gray-800 dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <h2 className="font-satoshi font-semibold text-gray-900 dark:text-gray-100">
            Recent Activity
          </h2>
          <span className="text-sm bg-blue-500 text-white rounded-full px-2 py-0.5">
            2
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition"
            aria-label="Refresh"
          >
            <RefreshCw className="h-4 w-4 text-gray-500 dark:text-gray-300" />
          </button>
          <button
            className="text-sm font-medium text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition"
            aria-label="See More"
          >
            See More
          </button>
        </div>
      </div>

      {/* Activity List */}
      <ul className="space-y-4 overflow-auto h-[180px]">
        {activities.map((activity, index) => (
          <li key={index} className="flex items-start gap-4">
            {/* Icon */}
            <div className="flex-shrink-0 p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <activity.icon className="h-6 w-6 text-gray-500 dark:text-gray-300" />
            </div>
            {/* Details */}
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {activity.title}
                </h3>
                {activity.badge && (
                  <span className="text-xs text-blue-500 bg-blue-100 dark:text-blue-400 dark:bg-blue-900 px-2 py-0.5 rounded-full">
                    {activity.badge}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {activity.description}
              </p>
            </div>
            {/* Time */}
            <div className="text-xs text-gray-400 dark:text-gray-500">
              {activity.time}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
