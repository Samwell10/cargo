"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Trash, Reply, Star, Pencil, MoreHorizontal } from "lucide-react";

interface ChatMessageProps {
  name: { username: string };
  message: string;
  timestamp: string;
  avatar: string;
  messageref:any
}

export default function ChatMessage({
  name,
  message,
  timestamp,
  avatar,
  isSender,
  messageref
}: ChatMessageProps  & { isSender: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className={`relative flex items-start p-3 rounded-lg transition-all duration-300 ${
        isHovered ? "bg-gray-100 dark:bg-gray-800" : ""
      }  ${
        isSender ? "justify-end text-right" : "justify-start text-left"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // ref={messageref}
    >
      {/* Avatar & Status Indicator */}
      {/* <div className='relative'>
        <Image
          src={avatar}
          alt={`${name}'s avatar`}
          width={40}
          height={40}
          className='rounded-full'
        />
        <span className='absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-white dark:border-gray-800'></span>
      </div> */}

      {/* Message Content */}
      <div className={`ml-3 px-5 py-3 max-w-xs  ${
          isSender
            ? "bg-gray-300 text-black self-end rounded-tl-[16px] rounded-tr-[16px] rounded-bl-[16px]"
            : "bg-gray-100 text-black rounded-tl-[16px] rounded-tr-[16px] rounded-br-[16px]"
        }`}
      >
         <div className="flex items-center space-x-2">
          {!isSender && (
            <span className="font-[300] text-[10px]">{name.toString()}</span>
          )}
          <span className="text-[10px] text-gray-500">{timestamp}</span>
        </div>
        {/* <div className='flex items-center space-x-2'>
          <span className='font-semibold text-gray-900 dark:text-white'>
            {name.toString()}
          </span>
          <span className='text-xs text-gray-500'>{timestamp}</span>
        </div> */}
        <p className='text-[14px] font-[400] dark:text-gray-300'>{message}</p>
      </div>

      {/* Action Icons (Appear on Hover or Click for Mobile) */}
      {/* {isHovered && (
        <TooltipProvider>
          <div className='absolute right-3 top-1 flex space-x-2 bg-white dark:bg-gray-900 p-1 rounded-lg shadow-md'>
            <Tooltip>
              <TooltipTrigger>
                <Reply className='w-4 h-4 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer' />
              </TooltipTrigger>
              <TooltipContent>Reply</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger>
                <Star className='w-4 h-4 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer' />
              </TooltipTrigger>
              <TooltipContent>Star</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger>
                <Pencil className='w-4 h-4 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer' />
              </TooltipTrigger>
              <TooltipContent>Edit</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger>
                <Trash className='w-4 h-4 text-red-500 hover:text-red-700 cursor-pointer' />
              </TooltipTrigger>
              <TooltipContent>Delete</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger>
                <MoreHorizontal className='w-4 h-4 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer' />
              </TooltipTrigger>
              <TooltipContent>More</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      )} */}
    </div>
  );
}
