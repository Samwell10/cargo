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
  PanelRightOpen,
  ChevronDown,
  ChevronUp,
  X,
  Edit2,
  Save,
} from "lucide-react";
import ChatMessage from "./ChatMessage";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import {
  useCreateChatNotepadMutation,
  useCreateChatRoomMutation,
  useGetChatLinksQuery,
  useGetChatMessagesQuery,
  useGetChatNotepadQuery,
  useGetChatRoomsQuery,
  useGetTimelinesQuery,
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
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchTermLink, setSearchTermLink] = useState('');
  const [messageSearch, setmessageSearch] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };
  const {
    data: allRooms,
    isLoading,
    refetch,
  } = useGetChatRoomsQuery(undefined);
  const {
    data: links,
    isLoadingLinks,
  } = useGetChatLinksQuery(room);
  const {
    data: timeline,
    isLoadingTimelines,
  } = useGetTimelinesQuery(room);
  const {
    data: search,
    isLoadingSearch,
  } = useGetTimelinesQuery(room, messageSearch);
  const {
    data: noteData,
    isLoadingNote,
  } = useGetChatNotepadQuery(room);
  const [
    createNote,
     { isLoading: isLoadingCreate , error},
    ] = useCreateChatNotepadMutation();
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
console.log(timeline,"Timeline")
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
  const handleSearchMessage = (e) => {
    const value = e.target.value;
    setmessageSearch(value);
    // onSearchChange?.(value);
  };
  const clearSearch = () => {
    setSearchTerm('');
    // onSearchChange?.('');
  };
  
  // Filter chats based on search term
  const filteredChats = chats.filter((chat) =>
    `${chat.receiver.first_name} ${chat.receiver.last_name}`
      .toLowerCase()
      .includes(searchTerm)
  );

  const handleSaveNote = async (e) => {
    const credentials = {content: e.target.value};
    try {
      await createNote({
        room_name: room,
        credentials
      });
    } catch (error) {
      console.error('Failed to save note', error);
    }
  };
    
  const renderSearchResults = () => {
    if (!messageSearch) {
      return (
        <div className="flex flex-col items-center justify-center h-full space-y-4 text-center">
          <div className="w-32 h-32 bg-[#FAFAFA] border border-[#EAECF0] rounded-full flex items-center justify-center">
            <Search className="w-14 h-14 text-[#161616]" />
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold">Search messages</h3>
            <p className="text-gray-400 text-sm">
              between You and {activeChat}
              <br />
              in this conversation.
            </p>
          </div>
        </div>
      );
    }

    if (isLoadingSearch) {
      return (
        <div className="text-center text-gray-400 py-4">
          Searching...
        </div>
      );
    }

    if (!search || search.length === 0) {
      return (
        <div className="text-center text-gray-400 py-4">
          No messages found
        </div>
      );
    }

    return (
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {search.map((message) => (
          <div 
            key={message.id} 
            className="bg-gray-800 rounded-lg p-3"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                {message.sender === 'You' ? 'Y' : message.sender[0]}
              </div>
              <div>
                <p className="text-white text-sm font-medium">
                  {message.sender}
                </p>
                <p className="text-xs text-gray-400">
                  {message.timestamp}
                </p>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              {message.text.replace(new RegExp(messageSearch, 'gi'), (match) => 
                `<mark class="bg-green-500 bg-opacity-30 text-green-300">${match}</mark>`
              )}
            </p>
          </div>
        ))}
      </div>
    );
  };
  const dropdownContents = {
    'Activity Timeline': (
      <div className="p-3 bg-white dark:bg-gray-800 rounded-b-lg">
       <div className="">
          {isLoadingTimelines ? (
              <div className="text-center text-gray-400 py-4">Loading...</div>
          ) : timeline?.length > 0 ? (
            <div className="space-y-4">
              {timeline?.map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className="relative pl-8 pb-4 last:pb-0"
                  >
                    {/* Vertical line */}
                    {index < timeline?.length - 1 && (
                      <div 
                        className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-gray-700"
                      />
                    )}
                    
                    {/* Checkmark icon */}
                    <div className="absolute left-0 top-0">
                      <CheckCircle2 
                        className={`w-6 h-6 ${
                          activity.event_type==="ENDED" 
                            ? 'text-green-500' 
                            : 'text-gray-500'
                        }`} 
                      />
                    </div>
                    
                    {/* Activity details */}
                    <div>
                      <p className="font-medium text-sm">
                        {activity.contract}
                      </p>
                      <p className="text-xs text-gray-400">
                        {activity.description}
                      </p>
                    </div>
                </div>
              ))}
            </div>
          ): (
            <div className="text-center text-gray-400 py-4">No Activity found</div>
          )}
        </div>
      </div>
    ),
    'Search Message': (
      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-b-lg">
        <div className="relative">
            {messageSearch && (
              <button 
                onClick={clearSearch}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white z-10"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <input 
              type="text" 
              placeholder="Search" 
              value={messageSearch}
              onChange={handleSearchMessage}
              className="w-full pl-10 pr-3 py-2 bg-white border border-[#F1F1F1] rounded-md text-[#161616] 
                placeholder-[#161616] placeholder-[14px] focus:outline-none focus:ring-2 focus:ring-[#161616]"
            />
            <Search 
              className={`absolute right-3 top-1/2 -translate-y-1/2 
                ${messageSearch ? 'text-green-500' : 'text-gray-400'}`} 
            />
        </div>
        <div className="min-h-[300px] flex items-center justify-center">
          {renderSearchResults()}
        </div>
      </div>
    ),
    'Files and links': (
      <div className="bg-white rounded-b-lg w-full">
        <div className="p-4">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search" 
              value={searchTermLink}
              onChange={(e) => setSearchTermLink(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-white border border-[#F1F1F1] rounded-md text-[#161616] placeholder-[#161616] placeholder-[14px] focus:outline-none focus:ring-2 focus:ring-[#161616]"
            />
          </div>
          {/* <div className="flex mb-3 space-x-2">
            {['All', 'Files', 'Links'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-md text-sm transition-colors ${
                  activeTab === tab 
                    ? 'bg-green-500 text-black' 
                    : 'text-gray-400 hover:bg-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div> */}
          {isLoadingLinks ? (
            <div className="text-center text-gray-400 py-4">Loading...</div>
          ) : links?.data.length > 0 ? (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {links?.data.map((item)=>{
                return(
                  <div 
                    key={item.id} 
                    className="flex items-center space-x-3 p-2 hover:bg-gray-700 rounded-md cursor-pointer"
                  >
                      <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center">
                        {/* <FileText className="w-4 h-4 text-white" /> */}
                        <LinkIcon className="w-5 h-5 text-green-500" />
                      </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">
                        {item.link}
                      </p>
                      <p className="text-xs text-gray-400">
                        {item.sender} · {item.timestamp}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center text-gray-400 py-4">No items found</div>
          )}
        </div>
    </div>
    ),
    'Personal notepad': (
      <div className="p-3 bg-white rounded-b-lg">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Edit2 className="w-5 h-5 text-gray-400" />
            <span className="text-[#161616] font-medium">Personal Notepad</span>
          </div>

          {isLoadingNote ? (
            <div className="text-center text-gray-400 py-4">
              Loading note...
            </div>
          ) : (
            <div className="relative">
              <textarea
                defaultValue={noteData?.data?.content || ''}
                onBlur={handleSaveNote}
                placeholder="Start typing your note here..."
                className={`w-full min-h-[250px] bg-[#1A1A1A] rounded-lg p-3 text-white 
                  border border-transparent focus:border-green-500 focus:outline-none`}
              />
              {!noteData?.data?.content && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-500 pointer-events-none">
                  No notes yet
                </div>
              )}
            </div>
          )}

          <div className="text-xs text-gray-400">
            Note: Your changes will be saved automatically when you stop typing
          </div>

          {isLoadingCreate && (
            <div className="text-xs text-green-500">
              Saving...
            </div>
          )}
        </div>
      </div>
    )
  };

  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };
console.log("this is chat", chats)
  return (
    <div className="flex items-stretch gap-[10px]">
      <div className={`flex h-[83vh] ${isCollapsed ? "w-[75%]" : "w-[100%]"} transition-width duration-300 mt-[0px] gap-[10px] bg-white dark:bg-[#1B1B1B] text-black dark:text-white rounded-[16px]`}>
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
            {/* <div className="w-[45px] h-[45px] flex items-center justify-center rounded-full bg-[#FAFAFA] border border-[#EAECF0]">
              <button
                onClick={toggleSidebar}
                className="text-[#1a1a1a] dark:text-gray-300"
              >
                {isCollapsed ? "→" : "←"}
              </button>
            </div> */}
          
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
            <div className="w-[45px] h-[45px] flex items-center justify-center rounded-full bg-[#FAFAFA] border border-[#EAECF0]">
              <PanelRightOpen  onClick={toggleSidebar} className='w-5 h-5 text-gray-500 dark:text-gray-400' />
            </div>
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
      </div>
       {/* Right Sidebar */}
       {isCollapsed && (
       <div className='w-[25%] h-[83vh] overflow-y-auto transition-width duration-300 bg-white rounded-[16px] p-4'>
          <div className='flex flex-col items-center space-y-3 mt-5'>
            <div className='w-20 h-20 flex items-center justify-center rounded-full bg-[#FAFAFA] border border-[#EAECF0]'>
              <p className="text-[16px] font-satoshi font-[700] text-[#161616]">
                  NN
              </p>
            </div>
            <p className='text-lg font-bold text-gray-900 dark:text-white'>
              {activeChat}
            </p>
          </div>
          <div className='mt-4 overflow-y-auto flex-1 space-y-2'>
            {Object.entries(dropdownContents).map(([title, content]) => (
              <div key={title} className="w-full">
                <button 
                  onClick={() => toggleDropdown(title)}
                  className={`w-full flex items-center justify-between p-3 
                    ${openDropdown === title 
                      ? 'bg-gray-200 dark:bg-gray-600' 
                      : 'bg-gray-100 dark:bg-gray-700'} 
                    rounded-lg text-[#161616] text-[14px] dark:text-white transition-all duration-300`}
                >
                  {title}
                  {openDropdown === title ? (
                    <ChevronUp className='w-5 h-5 text-gray-500 dark:text-gray-400' />
                  ) : (
                    <ChevronDown className='w-5 h-5 text-gray-500 dark:text-gray-400' />
                  )}
                </button>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out 
                    border border-[#F1F1F1] rounded-b-[16px]
                    ${openDropdown === title 
                      ? 'grid-rows-[1fr] opacity-100' 
                      : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    {openDropdown === title && content}
                  </div>
                </div>
              </div>
            ))}

            {/* <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white mb-2'>
              Activity Timeline
              <MoreVertical className='w-5 h-5 text-gray-500 dark:text-gray-400' />
            </button>
            <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white mb-2'>
              Search Message
              <Users className='w-5 h-5 text-gray-500 dark:text-gray-400' />
            </button>
            <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white mb-2'>
              Files and links
              <FileText className='w-5 h-5 text-gray-500 dark:text-gray-400' />
            </button>
            <button className='w-full flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white'>
              Personal notepad
              <Edit className='w-5 h-5 text-gray-500 dark:text-gray-400' />
            </button> */}
          </div>
        </div>
       )}
    </div>
  );
};

export default MessagesPage;
