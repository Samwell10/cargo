"use client";
import { useEffect, useRef, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/local/dashboard-sidebar";
import Header from "@/components/local/Header";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSelector } from "react-redux";
import { Message } from "./communication/(components)/MessagesPage";
import { RootState } from "@/redux/store";
import { useGetSkipperMessagesQuery, useGetSkipperRoomsQuery } from "@/redux/appData";
import { base_url } from "@/lib/constants";
import { getCookie } from "@/lib/session";
import { Clock, Edit, X } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { SheetTitle } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import ChatAI from "@/components/local/ChatAI";
import { motion } from "framer-motion";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  useEffect(() => {
    console.log(openSidebar);
  }, [openSidebar]);
  const isMobile = useIsMobile();
  const slideInVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  };
  const contentVariants = {
    closed: { 
      width: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    open: { 
      width: "calc(126% - 320px)", // Adjust width when Skipper is open
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };
  return (
    // <div className='bg-secondary min-h-screen flex flex-col '>
    <div className="h-screen bg-[#1A1A1A] flex flex-col overflow-hidden">
      <Header
          openSidebar={openSidebar}
          setOpenSidebar={(openSidebar) => setOpenSidebar(openSidebar)}
          open={open}
          setOpen={(open) => setOpen(open)}
          openNotification={openNotification}
          setOpenNotification={(openNotification) => setOpenNotification(openNotification)}
        />
      <div className={`flex flex-1 overflow-hidden  
        ${open ? "grid grid-cols-[1fr,320px]" : "grid grid-cols-[1fr]"} 
        gap-[5px]`}>
        <div 
          className={`transition-width duration-300 grid grid-cols-[auto,1fr] bg-[#F1F1F1] h-full rounded-t-[24px] dark:bg-[#161616] overflow-hidden content`}
          // animate={open ? "open" : "closed"}
          // variants={contentVariants}
        >
          <SidebarProvider openSidebar={openSidebar}>
            <DashboardSidebar />
          </SidebarProvider>
          <div className='dark:bg-[#1B1B1B] p-[24px] transition-all duration-300 h-full overflow-y-auto overflow-x-hidden'>
            <div className={`transition-all duration-300 w-full h-full ${open && !isMobile ? "mr-[25%]" : ""}`}>
              {children}
            </div>
          </div>
        </div>
        <motion.div 
          variants={slideInVariants}
          initial="hidden"
          animate={open ? "visible" : "hidden"}
          exit="exit"
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="w-3/10 h-full bg-white rounded-t-[24px] transition-width duration-300"
        >
          {open && <SkipperAi open={open} setOpen={(open: boolean | ((prevState: boolean) => boolean)) => setOpen(open)}/>}
        </motion.div>
      </div>
    </div>
  );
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
  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // }, [messages]);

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
  return(
    <>
      <div>
        <div className='flex items-center justify-between w-full px-2 py-4'>
          {/* <span className='cursor-pointer opacity-70'>
            <Clock className='h-5 w-5' />
          </span> */}
          <ChatHistoryDropdown
            chatHistory={skipperChatsData}
            onSelectChat={handleChatSelection}
          />
          <p className='text-base'>Skipper</p>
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
        <div className='h-[79vh] flex flex-col'>
          <ChatAI
            messages={messages}
            input={input}
            setInput={setInput}
            handleSendMessage={handleSendMessage}
            isChatStarted={isChatStarted}
            messagesEndRef={messagesEndRef}
          />
        </div>
      </div>
    </>
  )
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

