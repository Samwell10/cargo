"use client";
import { Loader2 } from "lucide-react";
import Image from "next/image";

const ChatListItem = ({
  setRoomName,
  isLoading,
  data,
  refetch,
}: {
  setRoomName: (roomName: string) => void;
  isLoading: boolean;
  data: any;
  refetch: () => void;
}) => {
  const chatsData = data?.data || [];
  console.log(data && data);

  if (isLoading) {
    return (
      <div>
        <Loader2 className='animate-spin' />
      </div>
    );
  }

  const chats = [...chatsData].sort((a: any, b: any) => {
    const timeA = new Date(a.last_message?.timestamp || 0).getTime();
    const timeB = new Date(b.last_message?.timestamp || 0).getTime();

    return timeB - timeA;
  });

  return (
    <div className='grid space-y-2'>
      {chats.map((chat: any) => (
        <div
          key={chat.id}
          className='bg-white border dark:bg-gray-800 rounded-[16px] p-4 hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer flex items-center relative'
          onClick={() => {
            setRoomName(chat.name);
          }}
        >
          {/* Profile Picture */}
          <div className='flex-shrink-0 w-12 h-12 rounded-full overflow-hidden mr-4'>
            <Image
              src={"/default-avatar.png"}
              alt={`${chat.last_message?.sender}'s profile`}
              className='w-full h-full object-cover rounded-full bg-gray-300'
              width={50}
              height={50}
            />
          </div>

          {/* Chat Details */}
          <div className='flex-1 w-[60%]'>
            <h2 className='text-[16px] line-clamp-1 font-medium truncate text-gray-900 dark:text-gray-100 w-[80%]'>
              {chat.last_message?.sender}
            </h2>
            <p className='text-sm text-gray-500 dark:text-gray-400 truncate mb-2 w-[85%]'>
              {chat.last_message?.message}
            </p>
          </div>

          {/* Timestamp at Bottom Right */}
          <div className='absolute bottom-2 right-2 text-xs text-gray-400 dark:text-gray-500'>
            {new Date(chat?.last_message?.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatListItem;
