"use client";

import { Button } from "@/components/ui/button";
import { IPayment } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import Link from "next/link";

export const paymentColumns: ColumnDef<IPayment>[] = [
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
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "sender",
    header: "Client",
    cell: ({ row }) => {
      function getInitials(name: string | undefined) {
        if (!name) return "NA";
        const names = name.trim().split(/\s+/);
        return names.length > 1
          ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
          : names[0].slice(0, 2).toUpperCase();
      }

      return (
        <div className='flex items-center gap-2 font-semibold'>
          <div className='rounded-full flex items-center justify-center border-2 p-2'>
            {getInitials(row.getValue("sender"))}
          </div>
          <span>{row.getValue("sender")}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => (
      <span className='font-semibold'>
        ${parseFloat(row.getValue("amount")).toFixed(2)}
      </span>
    ),
  },
  {
    accessorKey: "transaction_type",
    header: "Transaction Type",
  },
  {
    accessorKey: "payment_type",
    header: "Payment Type",
  },
  // {
  //   accessorKey: "payment_method",
  //   header: "Payment Method",
  // },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status");
      const statusColor =
        status === "PENDING"
          ? "status_yellow"
          : status === "COMPLETED"
          ? "status_green"
          : "status_red";

      return (
        <span className='flex items-center gap-2 rounded-[16px] border p-1'>
          <Image
            src={`/images/${statusColor}.png`}
            width={10}
            height={10}
            alt=''
          />
          {status as string}
        </span>
      );
    },
  },
  {
    accessorKey: "created_at",
    header: "Created At",
    cell: ({ row }) => {
      const date = new Date(row.getValue("created_at"));
      return <span>{date.toLocaleDateString()}</span>;
    },
  },
  // {
  //   id: "actions",
  //   header: "Actions",
  //   cell: ({ row }) => {
  //     const payment = row.original;
  //     return (
  //       <Button
  //         size='sm'
  //         variant='secondary'
  //         className='rounded-[16px] border p-2 font-semibold'
  //       >
  //         <Link href={`/payment/${payment.id}`}>Details</Link>
  //       </Button>
  //     );
  //   },
  // },
];
