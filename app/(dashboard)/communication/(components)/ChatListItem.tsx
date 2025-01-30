import Image from "next/image";
import { useState } from "react";

const ChatListItem = () => {
  //   const [open, setOpen] = useState(false);
  //   const [currentChat, setCurrentChat] = useState(null);

  // Hardcoded chat data
  const chat = {
    room: "12345",
    receiverName: "John Doe",
    receiverAvatar: "/default-avatar.png",
    lastMessage: "Hey, how are you?",
    lastMessageTimestamp: new Date().toISOString(),
  };

  return (
    <div
      key={chat.room}
      className='bg-white border dark:bg-gray-800 rounded-[16px] p-4 hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer flex items-center relative'
      //   onClick={() => {
      //     setOpen((prev) => !prev);
      //     setCurrentChat(chat);
      //   }}
    >
      {/* Profile Picture */}
      <div className='flex-shrink-0 w-12 h-12 rounded-full overflow-hidden mr-4'>
        <Image
          src={chat.receiverAvatar}
          alt={`${chat.receiverName}'s profile`}
          className='w-full h-full object-cover rounded-full bg-gray-300'
          width={100}
          height={100}
        />
      </div>

      {/* Chat Details */}
      <div className='flex-1 w-[60%]'>
        <h2 className='text-[16px] line-clamp-1 font-medium truncate text-gray-900 dark:text-gray-100'>
          {chat.receiverName}
        </h2>
        <p className='text-sm text-gray-500 dark:text-gray-400 truncate mb-2 w-full'>
          {chat.lastMessage}
        </p>
      </div>

      {/* Timestamp at Bottom Right */}
      <div className='absolute bottom-2 right-2 text-xs text-gray-400 dark:text-gray-500'>
        {new Date(chat.lastMessageTimestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
    </div>
  );
};

export default ChatListItem;
