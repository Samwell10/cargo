"use client";
import dynamic from "next/dynamic";
import React from "react";

const MessagesPage = dynamic(() => import("../../(components)/MessagesPage"), {
  ssr: false,
});

const Mains = ({ rooms }: { rooms: string }) => {

  return (
    <div className=''>
      <MessagesPage room={rooms} />
    </div>
  );
};
export default Mains;
