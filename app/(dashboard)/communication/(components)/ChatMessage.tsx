"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Trash, Reply, Star, Pencil, MoreHorizontal } from "lucide-react";

interface ChatMessageProps {
  name: { username: string };
  message: string;
  timestamp: string;
  avatar: string;
}

export default function ChatMessage({
  name,
  message,
  timestamp,
  avatar,
}: ChatMessageProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative flex items-start p-3 rounded-lg transition-all duration-300 ${
        isHovered ? "bg-gray-100 dark:bg-gray-800" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Avatar & Status Indicator */}
      <div className='relative'>
        <Image
          src={avatar}
          alt={`${name}'s avatar`}
          width={40}
          height={40}
          className='rounded-full'
        />
        <span className='absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-white dark:border-gray-800'></span>
      </div>

      {/* Message Content */}
      <div className='ml-3 flex-1'>
        <div className='flex items-center space-x-2'>
          <span className='font-semibold text-gray-900 dark:text-white'>
            {name.toString()}
          </span>
          <span className='text-xs text-gray-500'>{timestamp}</span>
        </div>
        <p className='text-gray-800 dark:text-gray-300'>{message}</p>
      </div>

      {/* Action Icons (Appear on Hover or Click for Mobile) */}
      {isHovered && (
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
      )}
    </div>
  );
}
