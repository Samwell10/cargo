"use client";

import { DataTable } from "@/components/local/table/data-table";
import { paymentColumns } from "@/components/local/table/paymentColumns";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IPayment } from "@/lib/types";
import { useGetBillingTransactionsQuery } from "@/redux/appData";
import { ListFilter, Loader2, Upload } from "lucide-react";
import Image from "next/image";
import React from "react";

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
  const { data, isLoading } = useGetBillingTransactionsQuery(undefined);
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
            {isLoading ? (
              <Loader2 className='animate-spin' />
            ) : (
              <DataTable
                title={"Active Payment"}
                columns={paymentColumns}
                data={data}
              />
            )}{" "}
          </div>
        </TabsContent>

        <TabsContent value='history'>
          <div className='border rounded-[16px] p-2 flex flex-col gap-3 dark:bg-[#1F1F1F]'>
            <div className='flex items-center justify-between'>
              <h2 className='font-satoshi font-semibold'>Payment History</h2>

              {/* <div className='flex items-center gap-2'>
                <Button variant={"secondary"} size='sm'>
                  <ListFilter className='' /> Filter
                </Button>

                <Button size={"sm"}>
                  <Upload className='mr-1' /> Export
                </Button>
              </div> */}
            </div>

            {/* <div className='space-y-4'>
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
                    <div className='flex flex-col gap-2'>
                      <p className='font-semibold'>{item.company}</p>
                      <p className='text-sm text-[#191919] dark:text-gray-300'>
                        {item.date} {item.time}
                      </p>
                    </div>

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
            </div> */}

            <div className='space-y-4'>
              {data?.length > 0 ? (
                data.map((item: any, index: any) => {
                  // Set colors based on payment status
                  let statusColor = "status_gray"; // Default for completed/cancelled
                  if (item.status === "PENDING") statusColor = "status_yellow";
                  if (item.status === "In Progress")
                    statusColor = "status_blue";

                  return (
                    <div
                      key={index}
                      className={`border p-2 rounded-[16px] flex justify-between items-center dark:bg-[#242424] ${
                        item.status === "PENDING" ||
                        item.status === "In Progress"
                          ? "border-yellow-500"
                          : "border-gray-500"
                      }`}
                    >
                      {/* Sender Info */}
                      <div className='flex flex-col gap-2'>
                        <p className='font-semibold'>{item.sender}</p>
                        <p className='text-sm text-[#191919] dark:text-gray-300'>
                          {new Date(item.created_at).toLocaleDateString()}{" "}
                          {new Date(item.created_at).toLocaleTimeString()}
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
                          />
                          {item.status}
                        </span>
                        <p className='font-semibold'>
                          ${parseFloat(item.amount).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className='text-gray-500 text-center'>
                  No payments available
                </p>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
