//@ts-nocheck
"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  MoreVertical,
  Paperclip,
  Users,
  FileText,
  Edit,
  Send,
  ListFilter,
  MoreHorizontalIcon,
  Loader2,
} from "lucide-react";
import ChatMessage from "./ChatMessage";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import {
  useCreateChatRoomMutation,
  useGetChatMessagesQuery,
  useGetChatRoomsQuery,
} from "@/redux/appData";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { getCookie } from "@/lib/session";
import { base_url } from "@/lib/constants";

export interface Message {
  id: string;
  sender: {
    username: string;
  };
  content: string;
  message: string;
  timestamp: string;
  profile_image: string;
  fileUrl?: string;
  fileType?: string;
  isAI?: boolean;
}

const MessagesPage = ({ room }: { room: string | null }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const username = useSelector((state: RootState) => state.user.username);
  const firstName = useSelector((state: RootState) => state.user.first_name);
  const lastName = useSelector((state: RootState) => state.user.last_name);
  const [roomName, setRoomName] = React.useState(room || "");
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };
  const {
    data: allRooms,
    isLoading,
    refetch,
  } = useGetChatRoomsQuery(undefined);
  const [activeChat, setActiveChat] = useState(room || "");
  console.log("actice chat", activeChat);
  const chatsData = allRooms?.data || [];
  console.log("chdata",chatsData);
  
  // useEffect(() => {
  //   if (room && chatsData.length) {
  //     // Search for the room in chatsData
  //     const matchedRoom = chatsData.find((chat) => chat.name === room);
  //     console.log("match", matchedRoom)
  //     if (matchedRoom) {
  //       // Update roomName with the receiver's name
  //       setRoomName(`${matchedRoom.receiver.first_name} ${matchedRoom.receiver.last_name}`);
  //     }
  //   }
  // }, [room, chatsData]);
console.log(roomName,"receiver")
  const [createChatRoom] = useCreateChatRoomMutation();
  React.useEffect(() => {
    if (socket) {
      socket.onmessage = (event) => {
        const newMessage = JSON.parse(event.data);
        console.log(newMessage);
        setMessages((prev) => [
          ...prev,
          {
            id: newMessage.id,
            sender: `${newMessage.sender.first_name} ${newMessage.sender.last_name}`,
            message: newMessage.message, // Ensure correct key mapping
            timestamp: newMessage.timestamp,
            profile_image: newMessage.sender.profile_image,
          },
        ]);
        refetch(); // Fetch new chat list when a new message arrives
      };
    }

    //     setMessages((prev) => {
    //       const messageExists = prev.some((msg) => msg.id === newMessage.id);
    //       if (messageExists) return prev; // Prevent duplicate messages

    //       return [
    //         ...prev,
    //         {
    //           id: newMessage.id,
    //           sender: `${newMessage.sender.first_name} ${newMessage.sender.last_name}`,
    //           message: newMessage.message, // Ensure correct key mapping
    //           timestamp: newMessage.timestamp,
    //           profile_image: newMessage.sender.profile_image,
    //         },
    //       ];
    //     });

    //     refetch(); // Fetch new chat list when a new message arrives
    //   };
    // }
  }, [socket, refetch]);
  // useEffect(() => {
  //   if (socket) {
  //     socket.onmessage = (event) => {
  //       try {
  //         const newMessage = JSON.parse(event.data);
  
  //         // Ensure message is not duplicated
  //         setMessages((prev) => {
  //           const exists = prev.some((msg) => msg.id === newMessage.id);
  //           return exists ? prev : [...prev, newMessage];
  //         });
  
  //         messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  //       } catch (error) {
  //         console.error("Failed to parse WebSocket message:", error);
  //       }
  //     };
  //   }
  // }, [socket]);
  const { data: chatMessages } = useGetChatMessagesQuery(roomName, {
    skip: !roomName,
  });

  console.log("jjj", chatMessages);

  const connectWebSocket = (room: string) => {
    if (socket) {
      socket.close(); // Close existing WebSocket before reconnecting
    }

    const token = getCookie("access_token");
    const wsUrl = `${base_url}ws/chat/${room}/?token=${token}`;
    console.log("🔗 Connecting WebSocket:", wsUrl);

    const ws = new WebSocket(wsUrl);

    ws.onopen = () => console.log("✅ WebSocket connected.");
    
    // ws.onmessage = (event) => {
    //   try {
    //     const data = JSON.parse(event.data);
    //     console.log(event.data, "data");
    //     setMessages((prevMessages) => [...prevMessages, data]);
    //   } catch (error) {
    //     console.error("❌ Failed to parse WebSocket message:", error);
    //   }
    // };
    ws.onerror = (error) => console.error("❌ WebSocket error:", error);
    ws.onclose = () => console.log("❌ WebSocket disconnected.");

    setSocket(ws);
  };

  useEffect(() => {
    
    if (roomName) {
      setMessages([]); 
      createChatRoom({ name: roomName })
        .unwrap()
        .then(() => {
          connectWebSocket(roomName);
        })
        .catch((error) =>
          console.error("❌ Failed to create chat room:", error)
        );
    }
    return () => {
      if (socket) {
        socket.close(); // Properly close socket on component unmount
      }
    };
  }, [roomName]);

  // useEffect(() => {
  //   if (roomName) {
  //     createChatRoom({ name: roomName })
  //       .unwrap()
  //       .catch((error) =>
  //         console.error("❌ Failed to create chat room:", error)
  //       );
  //   }
  // }, [roomName]);


  // const handleSendMessage = () => {
  //   if (!socket || !message.trim()) return;

  //   const currentTimestamp = new Date().toISOString(); // Get current timestamp

  //   const payload = {
  //     sender: username,
  //     message,
  //     timestamp: currentTimestamp, // Add timestamp for optimistic update
  //   };

  //   // Optimistically update UI before WebSocket response
  //   // setMessages((prev) => [...prev, payload]);

  //   // Send message to WebSocket
  //   socket.send(JSON.stringify(payload));
  //   setMessage("");
  // };
  const handleSendMessage = () => {
    if (!socket || !message.trim()) return;

    const newMessage = {
      id: Date.now().toString(), 
      sender: `${firstName} ${lastName}`,
      message,
      timestamp: new Date().toISOString(),
      profile_image: "", 
    };

    // setMessages((prev) => {
    //   const exists = prev.some((msg) => msg.message === newMessage.message);
    //   return exists ? prev : [...prev, newMessage];
    // });
    // setMessages((prev) => [...prev, newMessage]);
    socket.send(JSON.stringify(newMessage));
    setMessage("");
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    if (chatMessages?.data) {
      setMessages((prev) => {
        const fetchedMessages = chatMessages.data.map((msg) => ({
          id: msg.id,
          sender: `${msg.sender.first_name} ${msg.sender.last_name}`,
          message: msg.content,
          timestamp: msg.timestamp,
          profile_image: msg.sender.profile_image,
        }));
  
        // Merge only unique messages
        const uniqueMessages = fetchedMessages.filter(
          (msg) => !prev.some((existing) => existing.id === msg.id)
        );
  
        return [...prev, ...uniqueMessages];
      });
    }
   
  }, [chatMessages]);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  // useEffect(() => {
  //   if (chatMessages?.data) {
  //     setMessages((prevMessages) => {
  //       const newMessages = chatMessages.data.map((msg: Message) => ({
  //         id: msg.id,
  //         sender: `${msg.sender.first_name} ${msg.sender.last_name}`,
  //         message: msg.content,
  //         timestamp: msg.timestamp,
  //         profile_image: msg.sender.profile_image,
  //       }));

  //       // Merge unique messages only
  //       const mergedMessages = [...prevMessages, ...newMessages].reduce(
  //         (acc, msg) => {
  //           if (!acc.some((m) => m.id === msg.id)) acc.push(msg);
  //           return acc;
  //         },
  //         []
  //       );

  //       return mergedMessages;
  //     });
  //   }
  // }, [chatMessages]);

  useEffect(() => {
    return () => {
      if (socket) socket.close();
    };
  }, [socket]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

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
  const handleSearch = (event) => {
    setSearchTerm(event.target.value.toLowerCase());
  };
  
  // Filter chats based on search term
  const filteredChats = chats.filter((chat) =>
    `${chat.receiver.first_name} ${chat.receiver.last_name}`
      .toLowerCase()
      .includes(searchTerm)
  );
console.log("this is chat", chats)
  return (
    <div className='flex h-[83vh] mt-[40px]  bg-white dark:bg-[#1B1B1B] text-black dark:text-white rounded-[16px]'>
      {/* Left Sidebar */}
      <div className={`${
        isCollapsed ? "w-[100px] flex flex-col justify-center" : "w-[30%]"
      } border-r p-4 flex flex-col transition-width duration-300`}>
        <div className='flex justify-between items-center mb-4'>
          {!isCollapsed && (
            <h2 className='text-lg font-[500] text-gray-900 dark:text-white'>
              Messages
            </h2>
          )}
          <div className="w-[45px] h-[45px] flex items-center justify-center rounded-full bg-[#FAFAFA] border border-[#EAECF0]">
            <button
              onClick={toggleSidebar}
              className="text-[#1a1a1a] dark:text-gray-300"
            >
              {isCollapsed ? "→" : "←"}
            </button>
          </div>
         
          {/* <div className='flex space-x-2 border rounded-full p-2'>
            <MoreHorizontalIcon className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          </div> */}
        </div>
        {!isCollapsed && (
          <div className='flex justify-between items-center mb-4'>
            <div className='relative flex items-center w-full'>
              <Search className='absolute left-4 text-gray-500 dark:text-gray-400 w-4 h-4' />
              <Input
                type='text'
                placeholder='Search'
                value={searchTerm}
                onChange={handleSearch}
                className='pl-10 bg-transparent focus:outline-none text-sm text-gray-700 dark:text-gray-300 w-full rounded-[999px]'
              />
            </div>{" "}
            {/* <div className='flex space-x-2'>
              <ListFilter className='w-5 h-5 text-gray-500 dark:text-gray-400' />
            </div> */}
          </div>
        )}
        {/* Chat List */}
        <div className='overflow-y-auto h-full overflow-x-hidden w-full'>
          {filteredChats?.map((chat: any, index) => (
            <div
              key={index}
              className={`p-3 rounded-[24px] cursor-pointer mb-2 flex items-center justify-between w-full ${
                activeChat === `${chat?.receiver?.first_name} ${chat?.receiver?.last_name}`
                  ? "border border-[#F1F1F1]"
                  : "bg-[transparent] dark:bg-gray-700 text-gray-900 dark:text-white"
              }`}
              onClick={() => {
                setActiveChat(`${chat?.receiver?.first_name} ${chat?.receiver?.last_name}`);
                setRoomName(chat?.name);
              }}
            >
              {/* Profile Picture */}
              <div className='flex items-center space-x-3 w-full min-w-0'>
                <div className='flex-shrink-0'>
                  {/* <Image
                    src={
                      chat?.profile_image ||
                      "http://res.cloudinary.com/dw1fqhlai/image/upload/v1734540380/user.png"
                    }
                    alt={`${chat?.last_message?.sender?.first_name}'s profile`}
                    width={40}
                    height={40}
                    className='w-full h-full object-cover'
                  /> */}
                  <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-[#FAFAFA] border border-[#EAECF0]">
                    <p className="text-[14px] font-satoshi font-[700] text-[#161616]">
                      {chat?.receiver?.first_name[0]}
                      {chat?.receiver?.last_name[0]}
                    </p>
                  </div>
                </div>

                {/* Chat Details */}
                {!isCollapsed && (
                  <div className='flex flex-col flex-grow min-w-0'>
                    <p className='text-sm font-semibold truncate'>
                      {chat?.receiver?.first_name}{" "}
                      {chat?.receiver?.last_name}
                    </p>
                    <p className='text-xs truncate text-gray-500 dark:text-gray-400'>
                      {chat?.last_message?.message}
                    </p>
                  </div>
                )}
              </div>

              {/* Timestamp (Top Right) */}
              {!isCollapsed && (
                <span className='text-[10px] text-gray-400 dark:text-gray-500 flex-shrink-0'>
                  {new Date(chat?.last_message?.timestamp).toLocaleTimeString(
                    [],
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* 
        <div
          className={`p-3 rounded-lg cursor-pointer ${
            activeChat === "Upwork Events"
              ? "bg-[#4759ff] text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
          }`}
          onClick={() => setActiveChat("Upwork Events")}
        >
          <p className='text-sm font-semibold'>Upwork Events</p>
          <p className='text-xs truncate'>Announcements from Upwork...</p>
        </div> */}
      </div>

      {/* Chat Section */}
      <div className={`${
        isCollapsed ? "w-[calc(100%-70px)]" : "w-[70%]"
      } border-r p-6 flex flex-col h-full`}>
        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-lg font-bold text-gray-900 dark:text-white'>
            {activeChat}
          </h2>
          <MoreVertical className='w-5 h-5 text-gray-500 dark:text-gray-400' />
        </div>
        {/* Message */}
        {/* <div className='overflow-y-auto flex-1'>
          <span className='flex items-center gap-2'>
            <p className='text-sm text-gray-500 dark:text-gray-400'>
              Tuesday, Jul 25, 2023
            </p>
            <Separator className='flex-1' />
          </span>
          <div className='space-y-2'>
            {Array.from({ length: 10 }).map((_, index) => (
              <ChatMessage
                key={index}
                name='john'
                avatar='http://res.cloudinary.com/dw1fqhlai/image/upload/v1734540380/user.png'
                message='Hello hope u are good?'
                timestamp='1:12pm'
              />
            ))}
          </div>
        </div> */}

        <div className='overflow-y-auto flex-1'>
          {messages
            .sort(
              (a, b) =>
                new Date(a.timestamp).getTime() -
                new Date(b.timestamp).getTime()
            )
            .reduce((acc: any[], msg, index, arr) => {
              const msgDate = new Date(msg.timestamp).toLocaleDateString();
              const prevMsgDate =
                index > 0
                  ? new Date(arr[index - 1].timestamp).toLocaleDateString()
                  : null;

              // If the message date is different from the previous one, insert a date header
              if (msgDate !== prevMsgDate) {
                acc.push(
                  <span
                    key={`date-${msgDate}`}
                    className='flex items-center gap-2 mt-4'
                  >
                    <p className='text-[10px] text-gray-500 dark:text-gray-400'>
                      {msgDate}
                    </p>
                    <Separator className='flex-1' />
                  </span>
                );
              }

              acc.push(
                <ChatMessage
                  key={index}
                  name={msg.sender}
                  avatar={msg.profile_image}
                  message={msg.message}
                  timestamp={new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  isSender={msg.sender === `${firstName} ${lastName}`}
                />
              );

              return acc;
            }, [])}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        {/* Message Input (Fixed at Bottom) */}
        <div className='p-3 bg-gray-200 dark:bg-gray-700 rounded-lg mt-4 flex items-center sticky bottom-0'>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            type='text'
            placeholder='Type a message...'
            className='flex-1 bg-transparent outline-none text-sm text-gray-600 dark:text-white placeholder-gray-400 dark:placeholder-gray-500'
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <Paperclip className='w-5 h-5 text-gray-500 dark:text-gray-400 ml-2' />
          <Send
            onClick={handleSendMessage}
            className={`cursor-pointer w-5 h-5 ml-2 transition-colors ${
              message.trim()
                ? "text-[#4759ff]" // Primary color when input is not empty
                : "text-gray-500 dark:text-gray-400" // Gray when empty
            }`}
          />
        </div>
      </div>

      {/* Right Sidebar */}
      {/* <div className='w-1/4  p-4 h-full'>
        <div className='flex flex-col items-center space-y-5 mt-5'>
          <div className='w-20 h-20 bg-[#4759ff] text-white flex items-center justify-center rounded-full font-semibold'>
            <Image
              src={
                "http://res.cloudinary.com/dw1fqhlai/image/upload/v1734540380/user.png"
              }
              alt={`${activeChat}'s profile`}
              width={40}
              height={40}
              className='w-full h-full object-cover'
            />
          </div>
          <p className='text-lg font-bold text-gray-900 dark:text-white'>
            {activeChat}
          </p>
        </div>
        <div className='mt-4 overflow-y-auto flex-1'>
          <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white mb-2'>
            Search messages
            <MoreVertical className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          </button>
          <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white mb-2'>
            People
            <Users className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          </button>
          <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white mb-2'>
            Files and links
            <FileText className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          </button>
          <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white'>
            Personal notepad
            <Edit className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          </button>
        </div>
      </div> */}
    </div>
  );
};

export default MessagesPage;
