"use client";
import { ModeToggle } from "@/components/local/theme-toggle";
import { Input } from "@/components/ui/input";
import {
  Search,
  Globe,
  Bell,
  LogOut,
  Sun,
  Moon,
  Settings,
  User2,
  Bot,
  Clock,
  Edit,
  X,
  Loader2,
  Menu,
} from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ChatAI from "./ChatAI";
import { Separator } from "../ui/separator";
import { useLogoutMutation } from "@/redux/appData";
import { getCookie } from "@/lib/session";

export default function Header({
  open,
  setOpen,
  openSidebar,
  setOpenSidebar,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  openSidebar: boolean;
  setOpenSidebar: (open: boolean) => void;
}) {
  const [languageCode, setLanguageCode] = useState<string>("en");
  const codeMap: { en: string; fr: string; es: string } = {
    en: "en",
    fr: "fr",
    es: "es",
  };

  return (
    <div className='flex items-center justify-between p-3 w-full bg-secondary   sticky top-0 dark:bg-[#161616] z-50'>
      {/* Search Bar */}
      <h1 className='hidden md:block text-[24px] font-bold text-[#161616] dark:text-gray-300 font-satoshi'>
        cargopaid
      </h1>
      <Menu
        onClick={() => setOpenSidebar(!openSidebar)}
        className='w-6 h-6 cursor-pointer md:hidden'
      />
      <div className='relative flex items-center lg:w-1/3 w-1/2'>
        <Search className='absolute left-4 text-gray-500 dark:text-gray-400 w-4 h-4' />
        <Input
          type='text'
          placeholder='Search'
          className='pl-10 bg-transparent focus:outline-none text-sm text-gray-700 dark:text-gray-300 w-full rounded-[999px] dar2:placeholder-gray-500'
        />
      </div>

      {/* Action Buttons */}
      <div className='flex items-center gap-2'>
        {/* Language Selector */}
        {/* <div className='hidden lg:block'>
          <Select
            onValueChange={(value: "en" | "fr" | "es") => {
              // Update language code based on selected value
              setLanguageCode(codeMap[value]);
            }}
          >
            <SelectTrigger className='flex gap-2 items-center  px-2 py-1 rounded-full'>
              <Globe className='w-4 h-4 text-gray-500 dark:text-gray-400' />
              <span className='ml-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
                {languageCode}
              </span>
            </SelectTrigger>
            <SelectContent className='dark:bg-gray-800'>
              <SelectItem value='en'>English</SelectItem>
              <SelectItem value='fr'>French</SelectItem>
              <SelectItem value='es'>Spanish</SelectItem>
            </SelectContent>
          </Select>
        </div> */}

        <button className='flex items-center  px-2 py-1 rounded-[16px] hover:border hover:border-gray-200 dark:hover:border-gray-700'>
          <Bot
            onClick={() => setOpen(!open)}
            className='w-5 h-5 text-gray-500 dark:text-gray-400'
          />
          {/* <span className='ml-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
            Notification
          </span> */}
        </button>

        {/* Notifications */}
        <button className='flex items-center  px-2 py-1 rounded-[12px] hover:border hover:border-gray-200 dark:hover:border-gray-700'>
          <Bell className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          {/* <span className='ml-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
            Notification
          </span> */}
        </button>
        {/* Profile */}
        <UserProfileComponent />

        {/* Icons for Mobile */}
        {/* <div className='flex lg:hidden items-center gap-4'>
          <Globe className='w-6 h-6 text-gray-500 dark:text-gray-400' />
          <Bell className='w-6 h-6 text-gray-500 dark:text-gray-400' />
          <div className='w-6 h-6 flex items-center justify-center bg-gray-300 dark:bg-gray-600 rounded-full text-sm font-semibold text-black dark:text-white'>
            TS
          </div>
        </div> */}
      </div>
      <SkipperAi open={open} setOpen={(open) => setOpen(open)} />
    </div>
  );
}

function UserProfileComponent() {
  const { setTheme } = useTheme();
  const [logout, { isLoading }] = useLogoutMutation();
  const refreshToken = getCookie("refresh_token");
  const [openSettings, setOpenSettings] = useState(false);
  const handleLogout = async () => {
    const credentials = {
      refresh_token: refreshToken,
    };
    await logout(credentials);
  };
  const user = useSelector((state: RootState) => state.user);
  const initials = getInitials(user?.first_name, user?.last_name);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className='flex items-center  px-2 py-1 rounded-[12px] hover:border hover:border-gray-200 dark:hover:border-gray-700'>
          <div className='w-[25px] h-[25px] border rounded-full border-gray-200'>
            {user && user?.profile_image ? (
              <Image
                src={`${user.profile_image}`}
                width={23}
                height={23}
                className='rounded-full '
                alt=''
              />
            ) : (
              <div className='w-full h-full  flex items-center justify-center bg-gray-300 dark:bg-gray-600 rounded-[12px] text-sm font-semibold text-black dark:text-white'>
                {initials}
              </div>
            )}
          </div>

          <div className='hidden lg:block ml-2'>
            <p className='text-sm font-medium text-black dark:text-white'>
              {user?.first_name} {user?.last_name}
            </p>
          </div>
        </div>{" "}
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-56'>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {/* <DropdownMenuItem>
            <User2 /> Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem> */}
          <DropdownMenuItem onClick={() => setOpenSettings(true)}>
            <Settings /> Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              {" "}
              <Sun className='h-[1rem] w-[1rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
              <Moon className='absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
              Theme
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>{" "}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          {isLoading ? (
            <Loader2 className=' animate-spin' />
          ) : (
            <LogOut className='' />
          )}
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
      <SettingsDrawer open={openSettings} setOpen={setOpenSettings} />
    </DropdownMenu>
  );
}

const getInitials = (firstName: string, lastName: string) => {
  if (!firstName || !lastName) return "";

  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

// export function SkipperAi({
//   open,
//   setOpen,
// }: {
//   open: boolean;
//   setOpen: (open: boolean) => void;
// }) {

//   return (
//     <Sheet open={open} onOpenChange={() => {}} modal={false}>
//       <SheetContent className='p-0 rounded-t-[16px] border shadow-md' pushPage>
//         <SheetHeader className='py-1 '>
//           <div className='flex items-center justify-between w-full px-2'>
//             <span className=''>
//               <div className='cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'>
//                 <Clock className='h-5 w-5' />
//                 <span className='sr-only'>history</span>
//               </div>{" "}
//             </span>
//             <SheetTitle className='text-base'>Skipper</SheetTitle>
//             <span className='flex items-center gap-3'>
//               <div className='cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'>
//                 <Edit className='h-5 w-5' />
//                 <span className='sr-only'>Edit</span>
//               </div>{" "}
//               <div
//                 onClick={() => setOpen(!open)}
//                 className='cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'
//               >
//                 <X className='h-5 w-5' />
//                 <span className='sr-only'>Close</span>
//               </div>
//             </span>
//           </div>
//           <Separator className='my-2 w-full' />
//         </SheetHeader>
//         <div className='h-full flex flex-col'>
//           <ChatAI />
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// }

import React, { useEffect, useRef } from "react";
import { ThumbsUp, ThumbsDown, Send } from "lucide-react";
import { useSelector } from "react-redux";
import { useCreateChatRoomMutation } from "@/redux/appData";
import { RootState } from "@/redux/store";
import Image from "next/image";
import { base_url } from "@/lib/constants";
import { SettingsDrawer } from "./Settings";

interface Message {
  id?: string;
  sender: string;
  message: string;
  timestamp?: string;
  fileUrl?: string;
  fileType?: string;
}

export function SkipperAi({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [roomName, setRoomName] = useState<string | null>(null);
  const [isChatStarted, setIsChatStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const username = useSelector((state: RootState) => state.user.username);

  const generateRoomName = () => {
    return `${username.replace(/[-\s]+/g, "").toLowerCase()}_${Date.now()}`;
  };

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    if (!socket || socket.readyState !== WebSocket.OPEN) {
      console.error("❌ WebSocket is not open. Unable to send message.");
      return;
    }

    const payload = { sender: username, message: input };

    // Send message via WebSocket
    socket.send(JSON.stringify(payload));

    // Optimistically update UI before receiving WebSocket response
    // setMessages((prev) => [...prev, payload]);

    setInput("");
    setIsChatStarted(true);
  };

  // Cleanup WebSocket when component unmounts
  useEffect(() => {
    if (!open) {
      console.log("🛑 Closing WebSocket...");
      if (socket) {
        socket.close();
      }
      setRoomName(null); // Reset room name when chat is closed
      setMessages([]); // Clear chat messages
      setIsChatStarted(false);

      return;
    }

    if (open) {
      const newRoom = roomName || generateRoomName();
      console.log("fff", newRoom);
      setRoomName(newRoom);
      // setRoomName("simonehatfield5502_1740043765611");
      connectWebSocket(newRoom);
    }
  }, [open]);

  const connectWebSocket = (room: string) => {
    const token = getCookie("access_token");
    const ws = new WebSocket(
      `${base_url}ws/skipper/chat/${room}/?token=${token}`
    );

    ws.onopen = () => console.log("🔵 WebSocket connected!");
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setMessages((prevMessages) => {
        // Prevent duplicate messages
        if (prevMessages.some((msg) => msg.message === data.message)) {
          return prevMessages;
        }
        return [...prevMessages, data];
      });
    };
    ws.onerror = (error) => console.error("❌ WebSocket error:", error);
    ws.onclose = () => console.log("❌ WebSocket disconnected.");

    setSocket(ws);
  };

  return (
    <Sheet open={open} onOpenChange={() => {}} modal={false}>
      <SheetContent className='p-0 rounded-t-[16px] border shadow-md dark:bg-[#1b1b1b]' pushPage>
        <SheetHeader className='py-1'>
          <div className='flex items-center justify-between w-full px-2'>
            <span className='cursor-pointer opacity-70'>
              <Clock className='h-5 w-5' />
            </span>
            <SheetTitle className='text-base'>Skipper</SheetTitle>
            <span className='flex items-center gap-3'>
              <Edit className='h-5 w-5 cursor-pointer opacity-70' />
              <X
                className='h-5 w-5 cursor-pointer opacity-70'
                onClick={() => setOpen(false)}
              />
            </span>
          </div>
          <Separator className='my-2 w-full' />
        </SheetHeader>

        <div className='h-full flex flex-col'>
          <ChatAI
            messages={messages}
            input={input}
            setInput={setInput}
            handleSendMessage={handleSendMessage}
            isChatStarted={isChatStarted}
            messagesEndRef={messagesEndRef}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
