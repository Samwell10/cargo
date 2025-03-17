import { format } from "date-fns";

export default function TicketTimestamps({
  created_at,
  lastUpdate,
}: {
  created_at: string;
  lastUpdate: string;
}) {
  return (
    <div className='grid grid-cols-2 gap-4'>
      {/* Creation Time */}
      <div className='bg-white dark:bg-[#111] text-black dark:text-white rounded-[24px] border border-[#F1F1F1] dark:border-gray-700 p-4 '>
        <p className='text-sm text-gray-600 dark:text-gray-400  mb-[16px]'>
          Creation Time
        </p>
        <p className='text-black dark:text-white text-[16px] font-[400]'>
          {created_at
            ? format(new Date(created_at), "dd MMM yyyy, HH:mm")
            : "N/A"}
        </p>
      </div>

      {/* Last Update */}
      <div className='bg-white dark:bg-[#111] text-black dark:text-white rounded-[24px] border border-[#F1F1F1] dark:border-gray-700 p-4'>
        <p className='text-sm text-gray-600 dark:text-gray-400 mb-[16px]'>Last Update</p>
        <p className='text-black dark:text-white text-[16px] font-[400]'>
          {lastUpdate}
        </p>
      </div>
    </div>
  );
}
