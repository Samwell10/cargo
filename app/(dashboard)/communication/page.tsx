// "use client";
// import React from "react";
// import dynamic from "next/dynamic";
// import ChatListItem from "./(components)/ChatListItem";
// import { useSearchParams } from "next/navigation";

// const ChatComponent = dynamic(() => import("./(components)/ChatComponent"), {
//   ssr: false,
// });

// export default function Communication() {
//   const searchParams = useSearchParams();
//   const id = searchParams.get("id");
//     const [roomName, setRoomName] = React.useState(id || "");

//   return (
//     <div className='space-y-5'>
//       <div className='flex items-center justify-between'>
//         <h2 className='text-xl lg:text-2xl font-medium font-satoshi'>
//           Communication
//         </h2>
//       </div>
//       <div className='grid grid-cols-12 space-x-5'>
//         <div className='col-span-4'>
//           <ChatListItem setRoomName={(roomName) => setRoomName(roomName)} />
//         </div>
//         <div className='col-span-8'>
//           <ChatComponent roomName={roomName} />
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import React from "react";
import dynamic from "next/dynamic";
import ChatListItem from "./(components)/ChatListItem";
import { useSearchParams } from "next/navigation";
import { useGetChatRoomsQuery } from "@/redux/appData";
import MessagesPage from "./(components)/MessagesPage";

const ChatComponent = dynamic(() => import("./(components)/ChatComponent"), {
  ssr: false,
});

export default function Communication() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return (
    <div className='min-h-screen col-span-12 flex flex-col space-y-3 w-full bg-white dark:bg-[#1B1B1B] text-black dark:text-white rounded-[16px]'>
      {/* <div className='grid grid-cols-12 gap-5'>
        <div
          className={`${
            roomName
              ? "hidden lg:block lg:col-span-4"
              : "col-span-12 lg:col-span-4"
          }`}
        >
          <ChatListItem data={data} isLoading={isLoading} refetch={refetch} setRoomName={setRoomName} />
        </div>

        <div
          className={`${
            roomName
              ? "col-span-12 lg:col-span-8"
              : "hidden lg:block lg:col-span-8"
          }`}
        >
          <ChatComponent
            setRoomName={(roomName) => setRoomName(roomName)}
            roomName={roomName}
            refetch={refetch}
          />
        </div>
      </div> */}

      <div className=''>
        <MessagesPage
          // allRooms={data}
          // isLoading={isLoading}
          // setRoomName={(roomName) => setRoomName(roomName)}
          room={id}
          // refetch={refetch}
        />
      </div>
    </div>
  );
}
