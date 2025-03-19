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

export default function PaymentReport() {
  const { data, isLoading } = useGetBillingTransactionsQuery(undefined);
  return (
    <div className=''>
      <Tabs defaultValue='history' className=''>
        {/* <TabsList className='bg-transparent '>
          <TabsTrigger
            className='data-[state=active]:shadow-none'
            value='history'
          >
            Payment History
          </TabsTrigger>
        </TabsList> */}
        <Separator />
        {/* <TabsContent value='active'>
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
        </TabsContent> */}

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
                data.map((transaction: any, index: any) => {
                  // Set colors based on payment status
                  return (
                    <li
              key={transaction.id || index}
              className='flex justify-between items-center border p-[16px] border-[#EAECF0] rounded-[16px] dark:border-gray-700 dark:bg-[#242424]'
            >
              <div>
                <h3 className='text-sm font-medium text-black dark:text-white'>
                  {transaction?.sender?.business_name ||
                    transaction?.sender?.name ||
                    "Unknown Sender"}
                </h3>
                <p className='text-xs text-gray-500 dark:text-gray-400'>
                {new Date(transaction.created_at).toLocaleDateString('en-US', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })} •{" "}
                  {new Date(transaction.created_at).toLocaleTimeString()}
                </p>
              </div>
              <span
                className={`capitalize flex items-center gap-2 text-xs font-medium p-[5px] rounded-full border border-[#EAECF0]`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    transaction.status === "PENDING"
                      ? " bg-red-500"
                      : transaction.status === "RECEIVED"
                      ? "bg-[#4759FF]"
                      : " bg-[#129E85]"
                  }`}
                />
                {transaction.status.toLowerCase()}
              </span>
              <p className='text-sm font-semibold text-black dark:text-white'>
                ${transaction.amount || "0.00"} USD
              </p>
            </li>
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
