export default function TicketTimestamps({
  creationTime,
  lastUpdate,
}: {
  creationTime: string;
  lastUpdate: string;
}) {
  return (
    <div className='grid grid-cols-2 gap-4'>
      {/* Creation Time */}
      <div className='bg-white dark:bg-[#111] text-black dark:text-white shadow-md border dark:border-gray-700 p-4 rounded-lg '>
        <p className='text-sm text-gray-600 dark:text-gray-400'>
          Creation Time
        </p>
        <p className='text-black dark:text-white text-base font-medium'>
          {creationTime}
        </p>
      </div>

      {/* Last Update */}
      <div className='bg-white dark:bg-[#111] text-black dark:text-white shadow-md border dark:border-gray-700 p-4 rounded-lg'>
        <p className='text-sm text-gray-600 dark:text-gray-400'>Last Update</p>
        <p className='text-black dark:text-white text-base font-medium'>
          {lastUpdate}
        </p>
      </div>
    </div>
  );
}
