"use client";

import { ISmartContract } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { MoreVertical } from "lucide-react";
import Image from "next/image";

export const smartContractColumns: ColumnDef<ISmartContract>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "parties",
    header: "Parties",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status: "Pending Review" | "Success" = row.getValue("status");
      const statusColor =
        status === "Pending Review" ? "status_blue" : "status_green";
      return (
        <span className="flex items-center gap-2 rounded-[16px] border p-2 lg:w-[80%]">
          <Image
            src={`/images/${statusColor}.png`}
            width={10}
            height={10}
            alt=""
            className=""
          />
          {row.getValue("status")}
        </span>
      );
    },
  },
  {
    accessorKey: "milestone",
    header: "Milestone",
  },

  {
    accessorKey: "document",
    header: "Document",
    cell: ({ row }) => {
      return (
        <span className="rounded-[16px] border p-2">
          {row.getValue("document")}
        </span>
      );
    },
  },

  {
    accessorKey: "releaseSchedule",
    header: "Release Schedule",
    cell: ({ row }) => {
      const date = row.getValue("releaseSchedule") as string; // Assert it's a string
      const formattedDate = new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
      }).format(new Date(date));
      return <span className="">{formattedDate}</span>;
    },
  },

  {
    id: "actions",
    cell: ({ row }) => {
      const contract = row.original;

      return (
        <span className="cursor-pointer flex items-center justify-center border py-2 rounded-full hover:bg-gray-300">
          <MoreVertical
            className=" w-4 h-4"
            onClick={() => console.log(contract)}
          />
        </span>
      );
    },
  },
];
