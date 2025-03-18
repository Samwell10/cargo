import { CheckCircle, Plus } from "lucide-react";
import { ITicket } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TicketUpcomingTasks({ ticket }: { ticket: ITicket }) {
  return (
    <div className='bg-white dark:bg-[#111] text-black dark:text-white p-4 rounded-[24px] border border-[#F1F1F1] dark:border-gray-700'>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-[18px] font-[500] font-satoshi'>
          Upcoming Task{" "}
          <span className='text-blue-500 text-sm'>
            {ticket?.upcomingTasks?.length}
          </span>
        </h2>
        <Button variant='outline' size='sm' className='flex items-center gap-2'>
          <Plus size={14} /> Add New Task
        </Button>
      </div>
      {/* Task List */}
      <div className='space-y-4'>
        {ticket?.upcomingTasks?.map((task, index) => (
          <div key={index} className='flex items-start gap-4 relative'>
            {/* Checkbox Placeholder */}
            <div className='w-5 h-5 border rounded-full border-gray-500 dark:border-gray-600 flex-shrink-0' />

            {/* Task details */}
            <div className='flex-1'>
              <p className='text-sm text-black dark:text-white font-medium'>
                {task.task}
              </p>
              <span className='text-xs text-gray-500 dark:text-gray-400'>
                Due date {task.dueDate}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Task Input */}
      <div className='mt-4 p-3 bg-gray-200 dark:bg-gray-800 rounded-lg flex flex-col gap-2'>
        <Input
          placeholder='Type your task...'
          className='bg-transparent border-none focus:ring-0 text-black dark:text-white placeholder-gray-500'
          // value={taskText}
          // onChange={(e) => setTaskText(e.target.value)}
        />
        <Input
          type='datetime-local'
          className='bg-transparent border-none focus:ring-0 text-gray-500 dark:text-white placeholder-gray-500'
          // value={dueDate}
          // onChange={(e) => setDueDate(e.target.value)}
        />
        <div className='flex items-center gap-2'>
          <Button variant='ghost' size='sm' 
          // onClick={() => { setTaskText(""); setDueDate(""); }}
          >
            Cancel
          </Button>
          <Button variant='default' size='sm'>
            Create
          </Button>
        </div>
      </div>
    </div>
  );
}
