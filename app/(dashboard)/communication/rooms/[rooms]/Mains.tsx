"use client";
import dynamic from "next/dynamic";
import React from "react";

const MessagesPage = dynamic(() => import("../../(components)/MessagesPage"), {
  ssr: false,
});

const Mains = ({ rooms }: { rooms: string }) => {

  return (
    <div className='min-h-screen w-full bg-white dark:bg-gray-800 text-black dark:text-white rounded-[16px] p-2'>
      <MessagesPage room={rooms} />
    </div>
  );
};
export default Mains;
