import { Calendar, ChevronLeft, ChevronRight, MapPin, Truck } from "lucide-react";

export default function CargoDetails() {
  return (
    <div className='border p-2 bg-white dark:bg-gray-800 rounded-[16px] space-y-4'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <h2 className='text-sm font-medium text-gray-600 dark:text-gray-300'>
          Cargo ID{" "}
          <span className='font-semibold text-black dark:text-white'>
            #GRP123456
          </span>
        </h2>
        <div className='flex items-center gap-2'>
          <span className=' h-7 text-xs text-white bg-blue-500 px-2 py-0.5 rounded-full flex items-center gap-1'>
            In Transit <Truck className='w-4 h-4 text-white' />
          </span>
          <button
            className='p-2 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition'
            aria-label='Previous'
          >
            <ChevronLeft className='text-gray-500 dark:text-gray-300' />
          </button>
          <button
            className='p-2 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition'
            aria-label='Next'
          >
            <ChevronRight className='text-gray-500 dark:text-gray-300' />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className='space-y-3'>
        <div className='flex items-center gap-4'>
          <MapPin className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          <div>
            <h3 className='text-sm text-gray-500 dark:text-gray-400'>Route</h3>
            <p className='text-sm font-medium text-black dark:text-white'>
              New York to London
            </p>
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <Calendar className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          <div>
            <h3 className='text-sm text-gray-500 dark:text-gray-400'>
              Estimated Delivery Date
            </h3>
            <p className='text-sm font-medium text-black dark:text-white'>
              24 July, 2024 (3 Days)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
