"use client";
import React from "react";
import dynamic from "next/dynamic";
import ChatListItem from "../(components)/ChatListItem";

const ChatComponent = dynamic(() => import("../(components)/ChatComponent"), {
  ssr: false,
});

const Mains = ({ id }: { id: string }) => {
    const [roomName, setRoomName] = React.useState("");
  
  return (
    <div className='space-y-5'>
      <div className='flex items-center justify-between'>
        <h2 className='text-xl lg:text-2xl font-medium font-satoshi'>
          Communication
        </h2>
      </div>
      <div className='grid grid-cols-12 space-x-5'>
        <div className='col-span-4'>
          {/* <ChatListItem setRoomName={(roomName) => setRoomName(roomName)} /> */}
        </div>
        <div className='col-span-8'>
          {/* <ChatComponent
            setRoomName={(roomName) => setRoomName(roomName)}
            roomName={id}
          /> */}
        </div>
      </div>
    </div>
  );
};
export default Mains;
