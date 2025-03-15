"use client"
import { Button } from "@/components/ui/button";
import { Files, Plus } from "lucide-react";
import React from "react";
import NewTicket from "./(components)/NewTicket";
import TicketReport from "./(components)/TicketReport";
import { useGetTicketStatsQuery } from "@/redux/appData";
// import Groupage from "./(components)/GroupageTest";

export default function Payment() {
  const {  isLoading, data:ticketStats, error} = useGetTicketStatsQuery(undefined);
  const [open, setOpen] = React.useState(false);
  return (
    <div className='col-span-12 flex flex-col space-y-3 w-full bg-white dark:bg-[#1b1b1b] text-black dark:text-white rounded-[16px] p-2'>
      <div className='flex items-center justify-between'>
        <h2 className='text-xl lg:text-2xl font-medium font-satoshi'>
          Tickets
        </h2>
        <Button onClick={() => setOpen(!open)} size={"sm"}>
          <Plus className='mr-1' />
          Quick New Ticket
        </Button>
      </div>

      <div className='grid grid-cols-3 gap-3'>
        <div className='space-y-2 flex flex-col  p-2 border rounded-[12px] bg-white dark:bg-[#1f1f1f] text-black dark:text-white'>
          <span className='flex items-center gap-2'>
            {/* <span className='border flex items-center justify-center w-8 h-8 bg-secondary rounded-[12px]'>
              <Files className='w-4 h-4' />
            </span> */}
            <p className='text-sm font-semibold'>Response Time</p>
          </span>
          <span className='text-[20px] font-semibold flex items-center gap-1'>
            {ticketStats?.response_time}
          </span>
        </div>

        <div className='space-y-2 flex flex-col  p-2 border rounded-[12px] bg-white dark:bg-[#1f1f1f] text-black dark:text-white'>
          <span className='flex items-center gap-2'>
            {/* <span className='border flex items-center justify-center w-8 h-8 bg-secondary rounded-[12px]'>
              <Files className='w-4 h-4' />
            </span> */}
            <p className='text-sm font-semibold'>Resolution Time</p>
          </span>
          <span className='text-[20px] font-semibold flex items-center gap-1'>
            {ticketStats?.resolution_time}
          </span>
        </div>

        <div className='space-y-2 flex flex-col  p-2 border rounded-[12px] bg-white dark:bg-[#1f1f1f] text-black dark:text-white'>
          <span className='flex items-center gap-2'>
            {/* <span className='border flex items-center justify-center w-8 h-8 bg-secondary rounded-[12px]'>
              <Files className='w-4 h-4' />
            </span> */}
            <p className='text-sm font-semibold'>Success Rate</p>
          </span>
          <span className='text-[20px] font-semibold flex items-center gap-1'>
            {ticketStats?.success_rate}
          </span>
        </div>
      </div>
      <TicketReport />

      <NewTicket open={open} setOpen={(open) => setOpen(open)} />
    </div>

    // <Groupage />
  );
}
