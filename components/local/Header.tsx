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
import {
  useGetNotificationQuery,
  useGetSkipperMessagesQuery,
  useGetSkipperRoomsQuery,
  useLogoutMutation,
} from "@/redux/appData";
import { getCookie } from "@/lib/session";

export default function Header({
  open,
  setOpen,
  openSidebar,
  setOpenSidebar,
  openNotification,
  setOpenNotification
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  openNotification:boolean;
  setOpenNotification:(openNotification: boolean)=> void;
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
    <div className='flex items-center justify-between h-[56px] px-[20px] w-full sticky top-0 bg-[#1A1A1A] dark:bg-[#1B1B1B] z-50'>
      {/* Search Bar */}
      <h1 className='hidden md:block ml-[10px] text-[24px] font-satoshi text-[#FAFAFA] dark:text-gray-300'>
        cargopaid
      </h1>
      <Menu
        onClick={() => setOpenSidebar(!openSidebar)}
        className='w-6 h-6 cursor-pointer md:hidden'
      />
      <div className='relative flex items-center  lg:w-1/3 w-3/10'>
        <Search className='absolute left-4 text-gray-500 dark:text-gray-400 w-4 h-4' />
        <Input
          type='text'
          placeholder='Search'
          className='pl-10 bg-[#303030] focus:outline-none text-sm text-gray-700 dark:text-gray-300 w-full rounded-[999px] dark:placeholder-gray-500'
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

        <button className='w-[35px] h-[35px] flex items-center justify-center rounded-full border border-[#5C5C5C] dark:hover:border-gray-700'>
          <Bot
            onClick={() => setOpen(!open)}
            className='w-5 h-5 text-white dark:text-gray-400'
          />
          {/* <span className='ml-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
            Notification
          </span> */}
        </button>

        {/* Notifications */}
        <button className='w-[35px] h-[35px] flex items-center justify-center rounded-full border border-[#5C5C5C] dark:hover:border-gray-700'>
          <Bell onClick={() => setOpenNotification(!openNotification)} className='w-5 h-5 text-white dark:text-gray-400' />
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
      {/* <SkipperAi open={open} setOpen={(open) => setOpen(open)}/> */}
      <Notification open={openNotification} setOpen={(openNotification) => setOpen(openNotification)} />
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
          <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-[#FAFAFA] border border-[#EAECF0]">
            <p className="text-[14px] font-satoshi font-[700] text-[#161616]">
              {user?.first_name[0]}
              {user?.last_name[0]}
            </p>
          </div>

          <div className='hidden lg:block ml-2'>
            <p className='text-sm font-medium text-[#FAFAFA] dark:text-white'>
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
import { format } from "date-fns";
import { Message } from "@/app/(dashboard)/communication/(components)/MessagesPage";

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

  const {
    data: skipperRooms,
    isLoading,
    refetch: refetchRooms,
  } = useGetSkipperRoomsQuery(undefined);

  const skipperChatsData = skipperRooms?.data || [];
  console.log("ffff", skipperChatsData);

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
    refetchRooms();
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

    if (open && !roomName) {
      const newRoom = generateRoomName();
      console.log("🆕 Creating new room:", newRoom);
      setRoomName(newRoom);
      connectWebSocket(newRoom);
    } else {
      if (roomName && open) connectWebSocket(roomName);
      console.log("🔄 Reusing existing room:", roomName);
    }
  }, [open, roomName]);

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

  const { data: skipperMessages, refetch } = useGetSkipperMessagesQuery(
    roomName,
    {
      skip: !roomName,
    }
  );

  console.log("skipper messages", skipperMessages);

  const handleChatSelection = (room: string) => {
    console.log("Load chat:", room);
    setRoomName(room);
    refetch();
    // Load messages for selected chat...
  };

  useEffect(() => {
    if (skipperMessages?.data.length > 0) {
      setMessages(
        skipperMessages?.data.map((msg: any) => ({
          id: msg.id,
          sender:
            msg.sender.first_name && msg.sender.last_name
              ? `${msg.sender.first_name} ${msg.sender.last_name}`
              : msg.sender.username, // Fallback to username if name is missing
          message: msg.content,
          timestamp: msg.timestamp,
          profile_image: msg.sender.profile_image || "/default-profile.png", // Fallback image
          isAI: msg.sender.username === "skipper-ai", // Flag AI messages
        }))
      );
      setIsChatStarted(true);
    }
  }, [skipperMessages]);

  useEffect(() => {
    if (!roomName) return; // Avoid fetching if no room is selected

    console.log("Fetching messages for room:", roomName);
    refetch(); // Ensure messages are always fresh when the room changes
  }, [roomName, refetch]);

  const createNewRoom = () => {
    const newRoom = generateRoomName(); // Generate a unique room name
    setRoomName(newRoom);
    connectWebSocket(newRoom); // Establish WebSocket connection for the new room
    setMessages([]); // Clear chat history for the new room
    setIsChatStarted(false);

    console.log("🆕 New room created:", newRoom);
  };

  return (
    <Sheet open={open} onOpenChange={() => {}} modal={false}>
      <SheetContent
        className='p-0 rounded-t-[16px] border shadow-md dark:bg-[#1b1b1b]'
        pushPage
      >
        <SheetHeader className='py-1'>
          <div className='flex items-center justify-between w-full px-2'>
            {/* <span className='cursor-pointer opacity-70'>
              <Clock className='h-5 w-5' />
            </span> */}
            <ChatHistoryDropdown
              chatHistory={skipperChatsData}
              onSelectChat={handleChatSelection}
            />
            <SheetTitle className='text-base'>Skipper</SheetTitle>
            <span className='flex items-center gap-3'>
              <Edit
                onClick={createNewRoom}
                className='h-5 w-5 cursor-pointer opacity-70'
              />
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



import { DollarSign, FileText, RefreshCw, Truck } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { useRouter } from "next/navigation";

export function Notification({
  open,
  setOpen,
}: {  
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const router = useRouter();

  const handleRedirect = (title:string) => {
    if (title.toLowerCase().includes("contract")) {
      router.push("/contract");
    } 
    // else if (title.toLowerCase().includes("cargo")) {
    //   router.push("/cargo");
    // }
  };
  const {
      data: notifications,
      isLoading: isLoadingNotifications,
      isError: isErrorNotifications,
  } = useGetNotificationQuery(undefined);
// Map the related_object_type to a corresponding icon.
  const getIcon = (relatedType: string) => {
    switch (relatedType) {
      case "Payment":
        return DollarSign;
      case "Contract":
        return FileText;
      case "Cargo":
        return Truck;
      default:
        return FileText;
    }
  };
  console.log("noti", notifications);




  // Format the timestamp to relative time.
  const formatTime = (timestamp: string) => {
    return formatDistanceToNow(parseISO(timestamp), { addSuffix: true });
  };

  // Map the notifications to an array of activities.
  const activities = notifications && notifications.map((msg: any) => ({
    id: msg.id,
    title: msg.title,
    description: msg.message,
    time: formatTime(msg.timestamp),
    icon: getIcon(msg.related_object_type),
  }));

  return (
    <Sheet open={open} onOpenChange={() => {}} modal={false}>
      <SheetContent
        className='p-4 rounded-t-[16px] border shadow-md dark:bg-[#1b1b1b]'
        pushPage
      >
        <div className='h-full space-y-4 '>
          {/* Header */}
          <div className='flex justify-between items-center mb-4'>
            <div className='flex items-center gap-2'>
              <h2 className='font-satoshi font-[600] text-[16px] text-gray-900 dark:text-gray-100'>
                Recent Activity
              </h2>
              <span className='text-sm bg-blue-500 text-white rounded-full px-2 py-0.5'>
                {activities && activities?.length}
              </span>
            </div>
            
          </div>

          {/* Activity List */}
          {isLoadingNotifications ? (
            <Loader2 className='animate-spin' />
          ) : activities?.length > 0 ? (
            <ul className='space-y-4 overflow-auto max-h-[180px]'>
              {activities.map((activity: any) => {
                const IconComponent = activity.icon;
                return (
                  <li key={activity.id} className='flex items-center gap-4 mb-[19px]' onClick={() => handleRedirect(activity.title)}>
                    {/* Icon */}
                    <div className='w-[40px] h-[40px] flex items-center justify-center bg-[#FAFAFA] border border-[#EAECF0] dark:bg-[#242424] rounded-lg'>
                      <IconComponent className=' text-gray-500 text-[10px] dark:text-gray-300' />
                    </div>
                    {/* Details */}
                    <div className='flex-1'>
                      <div className='flex justify-between items-center'>
                        <h3 className='text-[14px] font-[500] font-satoshi text-gray-900 dark:text-gray-100'>
                          {activity.title}
                        </h3>
                      </div>
                      <p className='text-[10px] text-gray-500 font-[400] dark:text-gray-400'>
                        {activity.description}
                      </p>
                    </div>
                    {/* Time */}
                    <div className='text-[10px] text-gray-400 dark:text-gray-500'>
                      {activity.time}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className='text-center text-gray-500 dark:text-gray-400'>
              No Activities found.
            </p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function ChatHistoryDropdown({
  chatHistory,
  onSelectChat,
}: {
  chatHistory: any;
  onSelectChat: any;
}) {
  // Sort chat history, handling cases where first_message is null
  // const sortedChats = [...chatHistory].sort((a, b) => {
  //   const timeA = a.first_message?.timestamp
  //     ? new Date(a.first_message.timestamp).getTime()
  //     : 0;
  //   const timeB = b.first_message?.timestamp
  //     ? new Date(b.first_message.timestamp).getTime()
  //     : 0;
  //   return timeB - timeA;
  // });

  const sortedChats = [...chatHistory]
    .filter((chat) => chat.first_message) // Remove chats without messages
    .sort(
      (a, b) =>
        new Date(b.first_message.timestamp).getTime() -
        new Date(a.first_message.timestamp).getTime()
    );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <span className='cursor-pointer opacity-70'>
          <Clock className='h-5 w-5' />
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent className='ml-[180px] w-[200px] dark:bg-[#1b1b1b] bg-white shadow-md rounded-lg '>
        <DropdownMenuLabel className='text-base font-semibold px-2 py-1'>
          Chat History
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className='max-h-[200px] overflow-y-auto'>
          {sortedChats.length > 0 ? (
            sortedChats.map((chat) => {
              const chatName = chat.first_message?.message || "No message";
              const timestamp = chat.first_message?.timestamp
                ? format(new Date(chat.first_message.timestamp), "MMM d, HH:mm")
                : "Unknown time";

              return (
                <DropdownMenuItem
                  key={chat.id}
                  className='cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 flex justify-between'
                  onClick={() => onSelectChat(chat.name)}
                >
                  <span>{chatName}</span>
                  {/* <span className='text-xs text-gray-500'>{timestamp}</span> */}
                </DropdownMenuItem>
              );
            })
          ) : (
            <p className='text-sm px-3 py-2 text-gray-500'>No chat history</p>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
