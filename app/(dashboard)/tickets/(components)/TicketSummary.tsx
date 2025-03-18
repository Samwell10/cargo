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
    HIGH: "bg-[#FD6321]",
    MEDIUM: "bg-[#4759FF]",
    LOW: "bg-[#129E85]",
  };
  const prioritybgColorMap: Record<string, string> = {
    HIGH: "bg-[#FD632152]",
    MEDIUM: "bg-[#4757E814]",
    LOW: "bg-[#129E8514]",
  };
  const statusColorMap: Record<string, string> = {
    NEW: "bg-[#FD6321]",
    OPEN: "bg-[#4759FF]",
    PENDING_PAYMENT:"bg-[#129E85]",
    CLOSED: "bg-green-500",
  };
  const statusbgColorMap: Record<string, string> = {
    NEW: "bg-[#FD632152]",
    OPEN: "bg-[#4757E814]",
    PENDING_PAYMENT:"bg-[#129E8514]",
    CLOSED: "bg-green-200",
  };


  return (
    <div className='w-full bg-white dark:bg-[#111] text-black dark:text-white p-4 rounded-[24px] border border-[#F1F1F1] dark:border-gray-700'>
      {/* Title & Status */}
      <div className='flex items-center gap-2'>
        <h2 className='text-[24px] font-[500] font-satoshi'>{ticket.name}</h2>
        <div
            className={`w-fit text-xs flex items-center gap-1 bg-[transparent] dark:bg-gray-800 p-[8px] border border-[#EAECF0] rounded-[999px]`}
          >
            <div className={`w-2 h-2 rounded-[50%] flex items-center justify-center ${
                  statusbgColorMap[ticket.status]
                }`}>
              <div className={`w-1 h-1 rounded-[50%] ${
                  statusColorMap[ticket.status]
                }`}
              >
              </div>
            </div>
            <span className='text-black capitalize'>{ticket.status.toLowerCase()}</span>
          </div>
      </div>

      {/* Ticket Info Grid */}
      <div className='flex items-center justify-between w-full mt-4 gap-2'>
        {/* Ticket Type */}
        <div className='flex flex-col text-sm'>
          <span className='text-gray-500 mb-[16px] dark:text-gray-400'>Ticket Type</span>
          <div className='w-fit text-xs flex items-center gap-1 bg-[transparent] dark:bg-gray-800 p-[10px] border border-[#EAECF0] rounded-[999px]'>
            <TypeIcon className='w-4 h-4 text-gray-600 dark:text-gray-300' />
            <span className="ml-2 capitalize">{ticket.ticket_type.replace("_", " ").toLowerCase()}</span>
          </div>
        </div>

        {/* Priority */}
        <div className='flex flex-col text-sm w-1/4'>
          <span className='text-gray-500 mb-[16px] dark:text-gray-400'>Priority</span>
          <div
            className={`w-fit text-xs flex items-center gap-1 bg-[transparent] dark:bg-gray-800 p-[8px] border border-[#EAECF0] rounded-[999px]`}
          >
            <div className={`w-2 h-2 rounded-[50%] flex items-center justify-center ${
                  prioritybgColorMap[ticket.priority_level]
                }`}>
              <div className={`w-1 h-1 rounded-[50%] ${
                  priorityColorMap[ticket.priority_level]
                }`}
              >
              </div>
            </div>
            <span className='text-black capitalize'>{ticket.priority_level.toLowerCase()}</span>
          </div>
        </div>

        {/* Assignees */}
        <div className='flex flex-col text-sm w-1/3'>
          <span className='text-gray-500 mb-[16px] dark:text-gray-400'>Assigned to</span>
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
