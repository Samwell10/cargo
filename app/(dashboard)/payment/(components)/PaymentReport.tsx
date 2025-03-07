"use client";

import { DataTable } from "@/components/local/table/data-table";
import { paymentColumns } from "@/components/local/table/paymentColumns";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IPayment } from "@/lib/types";
import { ListFilter, Upload } from "lucide-react";
import Image from "next/image";
import React from "react";


const data: IPayment[] = [
  {
    id: "ID0808129",
    client: "Jane Cooper",
    statusTracking: "In Progress",
    milestone: "Contract Signed",
    documentStatus: "Uploaded",
    releaseTrigger: "Goods Delivered",
  },
  {
    id: "ID0808128",
    client: "Eleanor Pena",
    statusTracking: "Completed",
    milestone: "Goods Shipped",
    documentStatus: "Pending",
    releaseTrigger: "Quality Inspection Passed",
  },
];

const history = [
  {
    company: "Biffco Enterprises Ltd.",
    status: "In Progress",
    amount: "$645 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
  {
    company: "Barone LLC.",
    status: "Completed",
    amount: "$745 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
  {
    company: "Acme Co.",
    status: "Completed",
    amount: "$745 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
  {
    company: "Big Kahuna Burger Ltd.",
    status: "Completed",
    amount: "$745 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
];

export default function PaymentReport() {
  return (
    <div className=''>
      <Tabs defaultValue='active' className=''>
        <TabsList className='bg-transparent '>
          <TabsTrigger
            className='data-[state=active]:shadow-none'
            value='active'
          >
            Active Payment
          </TabsTrigger>
          <TabsTrigger
            className='data-[state=active]:shadow-none'
            value='history'
          >
            Payment History
          </TabsTrigger>
        </TabsList>
        <Separator />
        <TabsContent value='active'>
          <div className=' col-span-12'>
            <DataTable
              title={"Active Payment"}
              columns={paymentColumns}
              data={data}
            />{" "}
          </div>
        </TabsContent>

        <TabsContent value='history'>
          <div className='border rounded-[16px] p-2 flex flex-col gap-3 dark:bg-[#1F1F1F]'>
            <div className='flex items-center justify-between'>
              <h2 className='font-satoshi font-semibold'>Payment History</h2>

              <div className='flex items-center gap-2'>
                <Button variant={"secondary"} size='sm'>
                  <ListFilter className='' /> Filter
                </Button>

                <Button size={"sm"}>
                  <Upload className='mr-1' /> Export
                </Button>
              </div>
            </div>

            <div className='space-y-4'>
              {history.map((item, index) => {
                const statusColor =
                  item.status === "In Progress"
                    ? "status_blue"
                    : "status_green";

                return (
                  <div
                    key={index}
                    className='border p-2 rounded-[16px] flex justify-between items-center dark:bg-[#242424]'
                  >
                    {/* Company Info */}
                    <div className='flex flex-col gap-2'>
                      <p className='font-semibold'>{item.company}</p>
                      <p className='text-sm text-[#191919] dark:text-gray-300'>
                        {item.date} {item.time}
                      </p>
                    </div>

                    {/* Status and Amount */}
                    <div className='flex items-center gap-3'>
                      <span className='flex items-center gap-2 rounded-[16px] border p-1'>
                        <Image
                          src={`/images/${statusColor}.png`}
                          width={10}
                          height={10}
                          alt=''
                          className=''
                        />
                        {item.status}
                      </span>
                      <p className='font-semibold'>{item.amount}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
