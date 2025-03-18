"use client";

import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CreditCard,
  File,
  FileText,
  MoreHorizontal,
  Users2,
} from "lucide-react";
import { ITicket } from "@/lib/types";
import { useState } from "react";
import ViewTicket from "@/app/(dashboard)/tickets/(components)/ViewTicket";
import NewTicket from "@/app/(dashboard)/tickets/(components)/NewTicket";
import Link from "next/link";
import { format } from "date-fns";

const priorityColors: Record<string, string> = {
  HIGH: "bg-[#FD6321]", // Red for High priority
  MEDIUM: "bg-[#E9EB60]", // Yellow for Medium priority
  LOW: "bg-[#4759FF]", // Blue for Low priority
};
const prioritybgColors: Record<string, string> = {
  HIGH: "bg-[#FD632152]", // Red for High priority
  MEDIUM: "bg-[#E9EB6052]", // Yellow for Medium priority
  LOW: "bg-[#4759FF52]", // Blue for Low priority
};

// Helper function to get initials from name
function getInitials(name: string | undefined) {
  if (!name) return "NA";
  const names = name.trim().split(/\s+/);
  return names.length === 1
    ? names[0].slice(0, 2).toUpperCase()
    : (names[0][0] + names[names.length - 1][0]).toUpperCase();
}

// Ticket Type Icons
const typeIcons: Record<string, React.ElementType> = {
  PAYMENT_ISSUES: CreditCard,
  DOCUMENT_VERIFICATION: File,
  SMART_CONTRACT: FileText,
  GENERAL_SUPPORT: Users2,
  GROUPAGE: File,
};

// Status Colors Mapping
const statusColors: Record<string, string> = {
  New: "status_blue",
  "In Progress": "status_orange",
  Completed: "status_green",
};

// **Ticket Table Columns Definition**
export const ticketColumns: ColumnDef<ITicket>[] = [
  {
    accessorKey: "ticket_uid",
    header: "Ticket ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "ticket_type",
    header: "Type",
    size: undefined,
    cell: ({ row }) => {
      const type = row.getValue("ticket_type") as keyof typeof typeIcons;
      const TypeIcon = typeIcons[type] || File;

      return (
        <span className='w-fit flex items-center gap-2 rounded-[999px] border p-[8px]  whitespace-nowrap'>
          <TypeIcon className='w-3 h-3' />
          <p className='text-[12px] font-[500] capitalize'>
            {type.replace("_", " ").toLowerCase()}
          </p>
        </span>
      );
    },
  },
  // {
  //   accessorKey: "status",
  //   header: "Status",
  //   cell: ({ row }) => {
  //     const status = row.getValue("status") as keyof typeof statusColors;
  //     const statusColor = statusColors[status] || "status_grey";

  //     return (
  //       <Button
  //         variant='outline'
  //         size='sm'
  //         type='button'
  //         className='flex items-center gap-2 rounded-[16px]'
  //       >
  //         <Image
  //           src={`/images/${statusColor}.png`}
  //           width={10}
  //           height={10}
  //           alt=''
  //         />
  //         {status}
  //       </Button>
  //     );
  //   },
  // },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return(
        <span className='w-fit flex items-center gap-2 rounded-[999px] border p-[7px]'>
          <div className={`w-3 h-3 rounded-full flex items-center justify-center bg-[#4759FF52]`}>
            <span className={`w-1.5 h-1.5 rounded-full bg-[#4759FF]`} />
          </div>
          <p className="text-[12px] font-[500] capitalize">{status.toLowerCase()}</p>
        </span>
      )
    },
  },
  {
    accessorKey: "priority_level",
    header: "Priority",
    cell: ({ row }) => {
      const priority = row.getValue("priority_level") as string;
      const colorClass = priorityColors[priority] || "bg-gray-400";
      const bgcolorClass = prioritybgColors[priority] || "bg-gray-400";
      return (
        <span className='w-fit flex items-center gap-2 rounded-[999px] border p-[7px]'>
          <div className={`w-3 h-3 rounded-full flex items-center justify-center ${bgcolorClass}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${colorClass}`} />
          </div>
          <p className='text-[12px] font-[500] capitalize'>
            {priority.toLowerCase()}
          </p>
        </span>
      );
    },
  },
  // {
  //   accessorKey: "assignee",
  //   header: "Assignee",
  //   cell: ({ row }) => {
  //     const assignee = row.getValue("assignee") as string[];
  //     return (
  //       <div className='flex'>
  //         {assignee.map((person: string) => (
  //           <div
  //             key={person}
  //             className='rounded-full flex items-center justify-center border-2 p-1 text-xs'
  //           >
  //             {getInitials(person)}
  //           </div>
  //         ))}
  //       </div>
  //     );
  //   },
  // },
  {
    accessorKey: "created_at",
    header: "Creation Time",
    cell: ({ row }) => {
      const created_at = row.getValue("created_at") as string;

      // Format the date using `date-fns`
      const formattedDate = created_at
        ? format(new Date(created_at), "dd MMM yyyy, HH:mm")
        : "N/A";

      return <span>{formattedDate}</span>;
    },
  },
  // {
  //   accessorKey: "documents",
  //   header: "Documents",
  //   cell: ({ row }) => {
  //     const documentUrl = row.getValue("documents") as string;
  //     return documentUrl ? (
  //       <Link
  //         href={`https://your-cdn-url.com/${documentUrl}`}
  //         target='_blank'
  //         className='text-blue-500 underline'
  //       >
  //         View Document
  //       </Link>
  //     ) : (
  //       <span className='text-gray-500'>No document</span>
  //     );
  //   },
  // },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row, table }) => {
      const [openView, setOpenView] = useState(false);
      const [openEdit, setOpenEdit] = useState(false);
      const ticketData = row.original;
      const tickets = table.options.data;

      return (
        <>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='ghost' size='icon'>
                <MoreHorizontal className='w-4 h-4' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem onClick={() => setOpenView(true)}>
                View Ticket
              </DropdownMenuItem>
              {/* <DropdownMenuItem onClick={() => setOpenEdit(true)}>
                Edit
              </DropdownMenuItem> */}
              <DropdownMenuItem className='text-red-500'>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ViewTicket
            open={openView}
            setOpen={setOpenView}
            ticket={ticketData}
            tickets={tickets}
          />

          <NewTicket
            open={openEdit}
            setOpen={setOpenEdit}
            ticket={ticketData}
          />
        </>
      );
    },
  },
];
