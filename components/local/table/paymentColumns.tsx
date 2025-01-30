"use client";

import { Button } from "@/components/ui/button";
import { IPayment } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import Link from "next/link";

export const paymentColumns: ColumnDef<IPayment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Select row'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "client",
    header: "Client",
    cell: ({ row }) => {
      function getInitials(name: string | undefined) {
        if (!name) return "NA"; // Return "NA" if no name is found

        const names = name.trim().split(/\s+/); // Split by spaces
        const nameCount = names.length;

        if (nameCount === 1) {
          return names[0].slice(0, 2).toUpperCase(); // First two letters of the single name
        } else {
          return (names[0][0] + names[nameCount - 1][0]).toUpperCase(); // First and last initials
        }
      }

      return (
        <div className='flex items-center gap-2 font-semibold'>
          <div className=' rounded-full flex items-center justify-center border-2 p-2 '>
            {getInitials(row.getValue("client"))}
          </div>
          <span>{row.getValue("client")}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "statusTracking",
    header: "Status Tracking",
    cell: ({ row }) => {
      const status: "In Progress" | "Completed" =
        row.getValue("statusTracking");
      const statusColor =
        status === "In Progress" ? "status_blue" : "status_green";
      return (
        <span className='flex items-center gap-2 rounded-[16px] border p-1'>
          <Image
            src={`/images/${statusColor}.png`}
            width={10}
            height={10}
            alt=''
            className=''
          />
          {row.getValue("statusTracking")}
        </span>
      );
    },
  },
  {
    accessorKey: "milestone",
    header: "Milestone",
  },

  {
    accessorKey: "documentStatus",
    header: "Document Status",
  },

  {
    accessorKey: "releaseTrigger",
    header: "Release Trigger",
  },

  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <Button
          size={"sm"}
          variant={"secondary"}
          className='rounded-[16px] border p-2 font-semibold'
          // onClick={() => window.location.href(`/payment/`)}
        >
          <Link href={`/payment/${payment.id}`}>Details</Link>
        </Button>
      );
    },
  },
];
