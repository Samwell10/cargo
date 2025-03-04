

export function TicketDescription({ description }: { description: string }) {
  return (
    <div className='bg-white dark:bg-[#111] text-black dark:text-white p-4 rounded-lg shadow-md border dark:border-gray-700 mt-4'>
      <h2 className='text-lg font-semibold mb-2'>Description</h2>
      <p className='text-sm text-gray-600 dark:text-gray-400 border p-2 rounded-[16px]'>{description}</p>
    </div>
  );
}
