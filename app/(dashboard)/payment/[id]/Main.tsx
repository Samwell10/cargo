"use client";
import React from "react";
import Documents from "./(components)/Document";
import Milestone from "./(components)/Milestone";
import ReleaseTrigger from "./(components)/ReleaseTrigger";
import BusinessInfo from "./(components)/BusinessInfo";
import { MessageCircle, PhoneCall, Truck, VideoIcon } from "lucide-react";
import { useCreateChatRoomMutation } from "@/redux/appData";
import Link from "next/link";

const Main = ({ id }: { id: string }) => {
  const documents = [{ name: "name-of-file.pdf", link: "/name-of-file.pdf" }];

  const milestones = [
    {
      date: "23 Nov",
      time: "9:00 AM",
      title: "Contract Signed",
      completed: true,
    },
    {
      date: "23 Nov",
      time: "9:00 AM",
      title: "Goods Shipped",
      completed: true,
    },
    {
      date: "24 Nov",
      time: "9:00 AM",
      title: "Shipped",
      location: "3605 Parker Rd.",
      completed: true,
    },
    {
      date: "Today",
      time: "9:00 AM",
      title: "On Transit",
      location: "775 Rolling Green Rd.",
      completed: false,
    },
  ];

  const releaseTriggers = {
    status: "Pending",
    triggers: [
      { title: "Goods Delivered", status: "Not Met", time: "1 hour ago" },
      {
        title: "Quality Inspection Passed",
        status: "Not Met",
        time: "2 min ago",
      },
    ],
  };

  const businessInfo = {
    eta: "24 July, 2024 (3 Days)",
    weight: "2200 lbs",
    route: "New York to London",
    total: "123 items",
    volume: "314.3 m",
    service: "Air Freight",
  };

  return (
    <div className='grid grid-cols-12 gap-3 p-4'>
      <div className='col-span-12 flex items-center gap-3'>
        <span className='font-satoshi text-xl'>Biffco Enterprises Ltd.</span>{" "}
        <span className='text-[#9a9a9a]'>#GRP123456</span>{" "}
        <span className='flex items-center gap-2 border rounded-[16px] p-1'>
          In Transit <Truck className='w-4 h-4' />
        </span>
      </div>
      <div className='col-span-12 border rounded-[16px] p-4 flex justify-between items-center'>
        <div className='flex items-center gap-2'>
          <span className='rounded-full p-2 w-8 h-8 bg-secondary text-center flex items-center justify-center'>
            JC
          </span>
          <h2 className=''>Biffco Enterprises Ltd.</h2>
        </div>{" "}
        <div className='flex items-center gap-2'>
          {/* <Link
            href={`/communication/?id=${id}`}
            className='rounded-[16px] p-2 border border-primary flex items-center gap-1 hover:bg-primary dark:bg-white dark:text-primary text-white hover:text-white cursor-pointer'
          >
            <MessageCircle className=' w-5 h-5' />{" "}
            <p className='text-sm'>Message Client</p>
          </Link> */}
          <span className='rounded-full p-2 w-10 h-10 bg-secondary flex items-center justify-center'>
            <PhoneCall className='text-[#9a9a9a] w-5 h-5' />
          </span>
          <span className='rounded-full p-2 w-10 h-10 bg-secondary flex items-center justify-center'>
            <VideoIcon className='text-[#9a9a9a] w-5 h-5' />
          </span>
        </div>
      </div>
      {/* Business Info */}
      <div className='col-span-12'>
        <BusinessInfo info={businessInfo} />
      </div>

      <div className='col-span-12 grid grid-cols-12 gap-4'>
        {/* Milestones */}
        <div className='col-span-6'>
          <Milestone milestones={milestones} />
        </div>

        {/* Documents and Release Triggers */}
        <div className='col-span-6 space-y-4'>
          <Documents documents={documents} />
          <ReleaseTrigger
            status={releaseTriggers.status}
            triggers={releaseTriggers.triggers}
          />
        </div>
      </div>
    </div>
  );
};

export default Main;
