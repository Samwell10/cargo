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
import { useGetNotificationQuery, useGetPendingTaskQuery, useUpdateTaskStatusMutation } from "@/redux/appData";
import { DollarSign, FileText, Loader2, RefreshCw, Truck } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { useState } from "react";

export default function RecentActivity() {
  const {
    data: notifications,
    isLoading: isLoadingNotifications,
    isError: isErrorNotifications,
  } = useGetNotificationQuery(undefined);
  const {
    data: task,
    isLoading: LoadingTask,
    isError: ErrorTask,
  } = useGetPendingTaskQuery(undefined);
  const [loadingTaskId, setLoadingTaskId] = useState(null);
    const [updateTaskStatus] = useUpdateTaskStatusMutation();
  // if (isLoadingNotifications) return <div>Loading notifications...</div>;
  // if (isErrorNotifications || !notifications)
  //   return <div>Error loading notifications.</div>;
console.log("this is task", task)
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
  // const activities = notifications && notifications.map((msg: any) => ({
  //   id: msg.id,
  //   title: msg.title,
  //   description: msg.message,
  //   time: formatTime(msg.timestamp),
  //   icon: getIcon(msg.related_object_type),
  // }));
  const toggleTaskCompletion = async (ticketId:any, taskId:any, currentStatus:boolean) => {
    setLoadingTaskId(taskId);
    try {
      await updateTaskStatus({id: ticketId, taskId, isCompleted: !currentStatus }).unwrap();
    } catch (error) {
      console.error("Failed to update task:", error);
    }finally {
      setLoadingTaskId(null); // Reset loading state
    }
  };
  return (
    <div className='h-full space-y-4 '>
      {/* Header */}
      <div className='flex justify-between items-center mb-4'>
        <div className='flex items-center gap-2'>
          <h2 className='font-satoshi font-[600] text-[16px] text-gray-900 dark:text-gray-100'>
            Recent Pending Task
          </h2>
          <span className='text-sm bg-blue-500 text-white rounded-full px-2 py-0.5'>
            {task && task.data?.length}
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
      {/* {isLoadingNotifications ? (
        <Loader2 className='animate-spin' />
      ) : activities?.length > 0 ? (
        <ul className='space-y-4 overflow-auto max-h-[180px]'>
          {activities.map((activity: any) => {
            const IconComponent = activity.icon;
            return (
              <li key={activity.id} className='flex items-center gap-4 mb-[19px]'>
         
                <div className='w-[50px] h-[50px] flex items-center justify-center bg-[#FAFAFA] border border-[#EAECF0] dark:bg-[#242424] rounded-lg'>
                  <IconComponent className=' text-gray-500 dark:text-gray-300' />
                </div>
          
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
      )} */}
      <div className='space-y-4 h-[85%] overflow-y-auto scrollbar-thin scrollbar-thumb-[#161616] scrollbar-track-[#F6F6F6]'>
          {LoadingTask ? (
            <p className="text-gray-500 text-sm">Loading tasks...</p>
          ) : task?.data?.length > 0 ? (
            task?.data?.map((task:any, index:any) => (
              <div key={task.id} className='flex items-center gap-4 relative'>
                {/* Checkbox Placeholder */}
                <div
                className="w-5 h-5 rounded-full border border-gray-500 dark:border-gray-600 flex items-center justify-center cursor-pointer"
              >
                {loadingTaskId === task.id ? (
                  <Loader2 className="w-4 h-4 text-gray-500 animate-spin" />
                ) : (
                  <input
                    type="checkbox"
                    checked={task.is_completed}
                    onChange={() => toggleTaskCompletion(task.ticket_uid, task.task_id, task.is_completed)}
                    className="w-5 h-5 rounded-full border border-gray-500 dark:border-gray-600 cursor-pointer appearance-none checked:bg-blue-500 checked:border-blue-500 flex items-center justify-center relative before:content-['✔'] before:text-white before:text-xs before:font-bold before:opacity-0 checked:before:opacity-100"
                  />
                )} 
              </div>
                {/* Task details */}
                <div className='flex-1'>
                  <p className={`text-sm text-black dark:text-white font-medium ${task.is_completed ? "line-through text-gray-500 dark:text-gray-400" : "text-black dark:text-white"}`}>{task.task_description}</p>
                  <span className='text-xs text-gray-500 dark:text-gray-400'>Due date:{new Date(task.due_date).toLocaleDateString('en-US', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })} •{" "}
                  {new Date(task.due_date).toLocaleTimeString()}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No tasks available.</p>
          )}
        </div>
    </div>
  );
}
