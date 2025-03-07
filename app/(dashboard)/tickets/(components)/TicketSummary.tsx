import { Badge } from "@/components/ui/badge";
import { ITicket } from "@/lib/types";
import { CreditCard, File, FileText, Users2 } from "lucide-react";

export default function TicketSummary({ ticket }: { ticket: ITicket }) {
  // const typeMap: Record<string, React.ElementType> = {
  //   "Payment Issues": CreditCard,
  //   "Document Verification": File,
  //   "Smart Contract": FileText,
  //   "General Support": Users2,
  // };

  const typeMap: Record<string, React.ElementType> = {
    PAYMENT_ISSUES: CreditCard,
    DOCUMENT_VERIFICATION: File,
    SMART_CONTRACT: FileText,
    GENERAL_SUPPORT: Users2,
    GROUPAGE: File,
  };

  const TypeIcon = typeMap[ticket.ticket_type] || File;
  const priorityColorMap: Record<string, string> = {
    HIGH: "bg-red-500",
    MEDIUM: "bg-yellow-500",
    LOW: "bg-green-500",
  };
  const statusColorMap: Record<string, string> = {
    New: "bg-gray-400",
    "In Progress": "bg-blue-500",
    Completed: "bg-green-500",
  };

  return (
    <div className='w-full bg-white dark:bg-[#111] text-black dark:text-white p-4 rounded-lg shadow-md border dark:border-gray-700'>
      {/* Title & Status */}
      <div className='flex items-center gap-2'>
        <h2 className='text-lg font-semibold'>{ticket.name}</h2>
        <Badge
          className={`text-xs px-2 py-1 rounded-full ${
            statusColorMap[ticket.status]
          }`}
        >
          {ticket.status}
        </Badge>
      </div>

      {/* Ticket Info Grid */}
      <div className='flex items-center justify-between w-full mt-4 gap-2'>
        {/* Ticket Type */}
        <div className='flex flex-col text-sm w-1/2'>
          <span className='text-gray-500 dark:text-gray-400'>Ticket Type</span>
          <div className='text-xs flex items-center gap-1 bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded-[16px]'>
            <TypeIcon className='w-4 h-4 text-gray-600 dark:text-gray-300' />
            <span className="ml-2">{ticket.ticket_type.replace("_", " ")}</span>
          </div>
        </div>

        {/* Priority */}
        <div className='flex flex-col text-sm w-1/4'>
          <span className='text-gray-500 dark:text-gray-400'>Priority</span>
          <div
            className={`text-xs flex items-center gap-2 px-2 py-1 rounded-[16px] ${
              priorityColorMap[ticket.priority_level]
            }`}
          >
            <span className='text-white'>{ticket.priority_level}</span>
          </div>
        </div>

        {/* Assignees */}
        <div className='flex flex-col text-sm w-1/3'>
          <span className='text-gray-500 dark:text-gray-400'>Assigned to</span>
          <div className='flex items-center'>
            {ticket?.assignee?.length > 0 ? (
              ticket.assignee.map((person) => (
                <span
                  key={person}
                  className='w-8 h-8 flex items-center justify-center bg-gray-300 dark:bg-gray-700 text-black dark:text-white rounded-full text-xs font-semibold'
                >
                  {person}
                </span>
              ))
            ) : (
              <span className='w-8 h-8 flex items-center justify-center bg-gray-300 dark:bg-gray-700 text-black dark:text-white rounded-full text-xs font-semibold'>
                {"nil"}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
