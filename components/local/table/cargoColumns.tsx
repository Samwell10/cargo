//@ts-nocheck
"use client";

import { Button } from "@/components/ui/button";
import { IPayment } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";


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

export const cargoColumns: ColumnDef<IPayment>[] = [
  // {
  //   id: "select",
  //   header: ({ table }) => (
  //     <Checkbox
  //       checked={
  //         table.getIsAllPageRowsSelected() ||
  //         (table.getIsSomePageRowsSelected() && "indeterminate")
  //       }
  //       onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
  //       aria-label='Select all'
  //     />
  //   ),
  //   cell: ({ row }) => (
  //     <Checkbox
  //       checked={row.getIsSelected()}
  //       onCheckedChange={(value) => row.toggleSelected(!!value)}
  //       aria-label='Select row'
  //     />
  //   ),
  //   enableSorting: false,
  //   enableHiding: false,
  // },
  {
    accessorKey: "contract",
    header: "ID",
  },
  {
    // Dynamic column based on user role
    id: "party",
    header: () => {
      // Get the signed-in user from the Redux store
      const user = useSelector((state: RootState) => state.user);
      // If the user is an agent, display "Client", otherwise "Agent"
      return user.role === "AGENT" ? "Client" : "Agent";
    },
    cell: ({ row }) => {
      // Get the signed-in user from Redux
      const user = useSelector((state: RootState) => state.user);
      // Choose the name based on role
      const name =
        user.role === "AGENT"
          ? row.original.client_data?.name || "Unknown Client"
          : row.original.freight_agent_data?.name || "Unknown Agent";

      return (
        <div className='flex items-center gap-2 font-semibold'>
          <div className='rounded-full flex items-center justify-center border-2 p-2'>
            {getInitials(name)}
          </div>
          <span>{name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "cargo_status",
    header: "Status",
    cell: ({ row }) => {
      const status: "In Progress" | "Completed" =
        row.getValue("cargo_status");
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
          {row.getValue("cargo_status")}
        </span>
      );
    },
  },
  // {
  //   accessorKey: "milestone",
  //   header: "Milestone",
  // },

  // {
  //   accessorKey: "documentStatus",
  //   header: "Document Status",
  // },

  // {
  //   accessorKey: "releaseTrigger",
  //   header: "Release Trigger",
  // },

  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const cargo = row.original;

      return (
        <Button
          size={"sm"}
          variant={"secondary"}
          className='rounded-[16px] border p-2 font-semibold'
          // onClick={() => window.location.href(`/payment/`)}
        >
          <Link href={`/cargo/${cargo.id}`}>Details</Link>
        </Button>
      );
    },
  },
];
