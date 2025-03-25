"use client"
import { Button } from "@/components/ui/button";
import { Files, Plus } from "lucide-react";
import React from "react";
import CurrencyExchange from "./(components)/CurrencyExchange";
import PaymentReport from "./(components)/PaymentReport";
import NewPayment from "./(components)/NewPayment";

export default function Payment() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className='h-full col-span-12 flex flex-col space-y-3 w-full overflow-y-auto bg-white dark:bg-[#1B1B1B] text-black dark:text-white rounded-[16px] p-2'>
      <div className='flex items-center justify-between'>
        <h2 className='text-xl lg:text-2xl font-medium font-satoshi'>
          Payment
        </h2>
        <Button onClick={() => setOpen(!open)} size={"sm"}>
          <Plus className='mr-2' />
          New Payment
        </Button>
      </div>

      {/* <div className=' grid grid-cols-3 gap-3'>
        <div className=' space-y-2 flex flex-col  p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white'>
          <span className='flex items-center gap-2'>
            <span className='border flex items-center justify-center w-8 h-8 bg-secondary rounded-[12px]'>
              <Files className='w-4 h-4' />
            </span>
            <p className='text-sm font-semibold'>Cross-Border</p>
          </span>
          <span className='text-base'>Instant international transfers</span>
        </div>

        <div className='space-y-2 flex flex-col  p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white'>
          <span className='flex items-center gap-2'>
            <span className='border flex items-center justify-center w-8 h-8 bg-secondary rounded-[12px]'>
              <Files className='w-4 h-4' />
            </span>
            <p className='text-sm font-semibold'>Exchange </p>
          </span>
          <span className='text-base'>Real-time FX rates</span>
        </div>

        <div className='space-y-2 flex flex-col  p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white'>
          <span className='flex items-center gap-2'>
            <span className='border flex items-center justify-center w-8 h-8 bg-secondary rounded-[12px]'>
              <Files className='w-4 h-4' />
            </span>
            <p className='text-sm font-semibold'>Blockchain </p>
          </span>
          <span className='text-base'>On-chain transactions</span>
        </div>
      </div> */}
      <CurrencyExchange />
      <PaymentReport />

      <NewPayment open={open} setOpen={(open) => setOpen(open)} />
    </div>
  );
}
