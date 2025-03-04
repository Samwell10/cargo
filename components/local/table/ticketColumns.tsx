"use client";

import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";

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

function getInitials(name: string | undefined) {
  if (!name) return "NA";
  const names = name.trim().split(/\s+/);
  const nameCount = names.length;
  return nameCount === 1
    ? names[0].slice(0, 2).toUpperCase()
    : (names[0][0] + names[nameCount - 1][0]).toUpperCase();
}

export const ticketColumns: ColumnDef<ITicket>[] = [
  {
    accessorKey: "ticketID",
    header: "Ticket ID",
  },
  {
    accessorKey: "subject",
    header: "Subject",
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("type") as string; // Ensure it's a string

      // Define a mapping of types to icons
      const typeMap: Record<string, React.ElementType> = {
        "Payment Issues": CreditCard,
        "Document Verification": File,
        "Smart Contract": FileText,
        "General Support": Users2,
      };

      const TypeIcon = typeMap[type] || File;

      // Capitalize first letter of each word in type
      const capitalizedType = type
        .split(" ")
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");

      return (
        <span className='flex items-center gap-2 rounded-[16px] border p-1'>
          <TypeIcon className='w-3 h-3' />{" "}
          <p className='text-xs'>{capitalizedType}</p>
        </span>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string; // Ensure it's a string

      // Define a mapping of statuses to colors
      const statusColorMap: Record<string, string> = {
        New: "status_blue",
        "In Progress": "status_orange",
        Completed: "status_green",
      };

      const statusColor = statusColorMap[status] || "status_grey";

      // Capitalize first letter of the status
      const capitalizedStatus =
        status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

      return (
        <Button
          variant='outline'
          size='sm'
          type='button'
          className='flex items-center gap-2 rounded-[16px]'
        >
          <Image
            src={`/images/${statusColor}.png`}
            width={10}
            height={10}
            alt=''
          />
          {capitalizedStatus}
        </Button>
      );
    },
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => (
      <span className='flex items-center justify-center gap-2 rounded-[16px] border p-1'>
        {row.getValue("priority")}
      </span>
    ),
  },
  {
    accessorKey: "assignee",
    header: "Assignee",
    cell: ({ row }) => {
      const assignee = row.getValue("assignee") as string[];
      return (
        <div className='flex'>
          {assignee.map((person: string) => (
            <div
              key={person}
              className='rounded-full flex items-center justify-center border-2 p-1 text-xs'
            >
              {getInitials(person)}
            </div>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "creationTime",
    header: "Creation Time",
  },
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
              <DropdownMenuItem onClick={() => setOpenEdit(true)}>
                Edit
              </DropdownMenuItem>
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
