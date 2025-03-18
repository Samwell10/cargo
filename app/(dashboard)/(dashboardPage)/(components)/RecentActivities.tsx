// const activities = [
//   {
//     title: "Payment Processed",
//     description: "$50,000 USD to ABC Corp",
//     icon: DollarSign,
//     badge: "New",
//     time: "2 min ago",
//   },
//   {
//     title: "Document Verification",
//     description: "Payment Escrow #12",
//     icon: FileText,
//     time: "5 min ago",
//   },
//   {
//     title: "Contract Updates",
//     description: "Payment Escrow #13",
//     icon: FileText,
//     time: "5 min ago",
//   },
//   {
//     title: "Contract Updates",
//     description: "Payment Escrow #13",
//     icon: FileText,
//     time: "5 min ago",
//   },
// ];

// export default function RecentActivity() {
//   const {
//     data: notifications,
//     isLoading: isLoadingNotifications,
//     isError: isErrorNotifications,
//   } = useGetNotificationQuery(undefined);
//   console.log("stats", notifications);
//   return (
//     <div className='p-4 rounded-[16px] border bg-white dark:bg-gray-800 dark:border-gray-700'>
//       {/* Header */}
//       <div className='flex justify-between items-center mb-4'>
//         <div className='flex items-center gap-2'>
//           <h2 className='font-satoshi font-semibold text-gray-900 dark:text-gray-100'>
//             Recent Activity
//           </h2>
//           <span className='text-sm bg-blue-500 text-white rounded-full px-2 py-0.5'>
//             2
//           </span>
//         </div>
//         <div className='flex items-center gap-2'>
//           <button
//             className='p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition'
//             aria-label='Refresh'
//           >
//             <RefreshCw className='h-4 w-4 text-gray-500 dark:text-gray-300' />
//           </button>
//           <button
//             className='text-sm font-medium text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition'
//             aria-label='See More'
//           >
//             See More
//           </button>
//         </div>
//       </div>

//       {/* Activity List */}
//       <ul className='space-y-4 overflow-auto h-[180px]'>
//         {activities.map((activity, index) => (
//           <li key={index} className='flex items-start gap-4'>
//             {/* Icon */}
//             <div className='flex-shrink-0 p-2 bg-gray-100 dark:bg-gray-700 rounded-lg'>
//               <activity.icon className='h-6 w-6 text-gray-500 dark:text-gray-300' />
//             </div>
//             {/* Details */}
//             <div className='flex-1'>
//               <div className='flex justify-between items-center'>
//                 <h3 className='text-sm font-medium text-gray-900 dark:text-gray-100'>
//                   {activity.title}
//                 </h3>
//                 {activity.badge && (
//                   <span className='text-xs text-blue-500 bg-blue-100 dark:text-blue-400 dark:bg-blue-900 px-2 py-0.5 rounded-full'>
//                     {activity.badge}
//                   </span>
//                 )}
//               </div>
//               <p className='text-sm text-gray-500 dark:text-gray-400'>
//                 {activity.description}
//               </p>
//             </div>
//             {/* Time */}
//             <div className='text-xs text-gray-400 dark:text-gray-500'>
//               {activity.time}
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

"use client";
import { useGetNotificationQuery } from "@/redux/appData";
import { DollarSign, FileText, Loader2, RefreshCw, Truck } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";

export default function RecentActivity() {
  const {
    data: notifications,
    isLoading: isLoadingNotifications,
    isError: isErrorNotifications,
  } = useGetNotificationQuery(undefined);

  // if (isLoadingNotifications) return <div>Loading notifications...</div>;
  // if (isErrorNotifications || !notifications)
  //   return <div>Error loading notifications.</div>;

  // Map the related_object_type to a corresponding icon.
  const getIcon = (relatedType: string) => {
    switch (relatedType) {
      case "Payment":
        return DollarSign;
      case "Contract":
        return FileText;
      case "Cargo":
        return Truck;
      default:
        return FileText;
    }
  };

  // Format the timestamp to relative time.
  const formatTime = (timestamp: string) => {
    return formatDistanceToNow(parseISO(timestamp), { addSuffix: true });
  };

  // Map the notifications to an array of activities.
  const activities = notifications && notifications.map((msg: any) => ({
    id: msg.id,
    title: msg.title,
    description: msg.message,
    time: formatTime(msg.timestamp),
    icon: getIcon(msg.related_object_type),
  }));

  return (
    <div className='h-full space-y-4 '>
      {/* Header */}
      <div className='flex justify-between items-center mb-4'>
        <div className='flex items-center gap-2'>
          <h2 className='font-satoshi font-[600] text-[16px] text-gray-900 dark:text-gray-100'>
            Recent Activity
          </h2>
          <span className='text-sm bg-blue-500 text-white rounded-full px-2 py-0.5'>
            {activities && activities?.length}
          </span>
        </div>
        {/* <div className='flex items-center gap-2'>
          <button
            className='p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition'
            aria-label='Refresh'
          >
            <RefreshCw className='h-4 w-4 text-gray-500 dark:text-gray-300' />
          </button>
          <button
            className='text-sm font-medium text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition'
            aria-label='See More'
          >
            See More
          </button>
        </div> */}
      </div>

      {/* Activity List */}
      {isLoadingNotifications ? (
        <Loader2 className='animate-spin' />
      ) : activities?.length > 0 ? (
        <ul className='space-y-4 overflow-auto max-h-[180px]'>
          {activities.map((activity: any) => {
            const IconComponent = activity.icon;
            return (
              <li key={activity.id} className='flex items-center gap-4 mb-[19px]'>
                {/* Icon */}
                <div className='w-[50px] h-[50px] flex items-center justify-center bg-[#FAFAFA] border border-[#EAECF0] dark:bg-[#242424] rounded-lg'>
                  <IconComponent className=' text-gray-500 dark:text-gray-300' />
                </div>
                {/* Details */}
                <div className='flex-1'>
                  <div className='flex justify-between items-center'>
                    <h3 className='text-[16px] font-[500] font-satoshi text-gray-900 dark:text-gray-100'>
                      {activity.title}
                    </h3>
                  </div>
                  <p className='text-[14px] text-gray-500 font-[400] dark:text-gray-400'>
                    {activity.description}
                  </p>
                </div>
                {/* Time */}
                <div className='text-xs text-gray-400 dark:text-gray-500'>
                  {activity.time}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className='text-center text-gray-500 dark:text-gray-400'>
          No Activities found.
        </p>
      )}
    </div>
  );
}
