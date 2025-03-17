import { CheckCircle } from "lucide-react";
import { ITicket } from "@/lib/types";
import { format } from "date-fns";

export default function TicketActivity({ ticket }: { ticket: ITicket }) {
  return (
    <div className='bg-white dark:bg-[#111] text-black dark:text-white p-4 rounded-[24px] border border-[#F1F1F1] dark:border-gray-700'>
      <h2 className='text-[18px] font-[500] font-satoshi mb-4'>Ticket Activity</h2>
      <div className='relative space-y-6'>
        {ticket?.ticketActivity?.map((activity, index) => (
          <div key={index} className='flex items-start relative'>
            {/* Vertical line connector */}
            {index !== ticket.ticketActivity.length - 1 && (
              <span className='absolute left-[14px] top-6 w-[2px] h-full bg-gray-500 dark:bg-gray-600' />
            )}

            {/* Check icon */}
            <div className='flex-shrink-0'>
              <CheckCircle className='w-5 h-5 text-gray-400 dark:text-gray-500' />
            </div>

            {/* Activity details */}
            <div className='flex-1 flex justify-between items-center ml-4'>
              <p className='text-sm text-gray-600 dark:text-gray-300'>
                <span className='font-semibold'></span>{" "}
                {activity.activity}
              </p>
              <span className='text-xs text-gray-500 dark:text-gray-400'>
                {activity?.time
                  ? format(new Date(activity.time), "dd MMM yyyy, HH:mm")
                  : "N/A"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
