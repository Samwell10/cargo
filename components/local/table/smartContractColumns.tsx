// @ts-nocheck
"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ISmartContract } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontalIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const smartContractColumns: ColumnDef<ISmartContract>[] = [
  {
    accessorKey: "uid",
    header: "ID",
  },
  {
    accessorKey: "client_data",
    header: "Parties",
    cell: ({ row }) => {
      const clientData = row.original?.client_data || {};
      const freightAgentData = row.original?.freight_agent_data || {};

      const clientName =
        clientData?.business_name || clientData?.name || "Unknown Client";
      const freightAgentName =
        freightAgentData?.name || "Unknown Freight Agent";

      // Function to truncate text
      const truncate = (text, maxLength = 10) => {
        return text.length > maxLength
          ? text.substring(0, maxLength) + "..."
          : text;
      };

      return `${truncate(clientName)} and ${truncate(freightAgentName)}`;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string; // Ensure it's a string

      // Define a mapping of statuses to colors
      const statusColorMap: Record<string, string> = {
        DRAFT: "status_blue",
        ACTIVE: "status_blue",
        COMPLETED: "status_green",
        CANCELLED: "status_red",
      };

      // Get the color class or default to "status_grey"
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
    accessorKey: "milestone",
    header: "Milestone",
  },

  // {
  //   accessorKey: "document",
  //   header: "Document",
  //   cell: ({ row }) => {
  //     return (
  //       <span className='rounded-[16px] border p-2'>
  //         {row.getValue("document")}
  //       </span>
  //     );
  //   },
  // },

  // {
  //   accessorKey: "releaseSchedule",
  //   header: "Release Schedule",
  //   cell: ({ row }) => {
  //     const date = row.getValue("releaseSchedule");

  //     let formattedDate = "N/A"; // Default if value is missing or invalid

  //     if (typeof date === "string" && !isNaN(Date.parse(date))) {
  //       formattedDate = new Intl.DateTimeFormat("en-GB", {
  //         dateStyle: "medium",
  //       }).format(new Date(date));
  //     }

  //     return <span>{formattedDate}</span>;
  //   },
  // },

  {
    id: "actions",
    cell: ({ row }) => {
      const contract = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='ghost' className='h-8 w-8 p-0'>
              <span className='sr-only'>Open menu</span>
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuLabel>Actions</DropdownMenuLabel>

            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Link href={`/communication/rooms/${contract.uid}`}>
                Message Client
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={`contract/contract-creation/${contract.uid}`}>
                Edit contract
              </Link>
            </DropdownMenuItem>
            {contract.status === "DRAFT" && (
              <DropdownMenuItem>Delete Contract</DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
