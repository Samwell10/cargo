//@ts-nocheck

// import React, { useEffect, useState, useRef } from "react";
// import { Mic, Video, Send } from "lucide-react";
// import { Separator } from "@/components/ui/separator";
// import { getCookie } from "@/lib/session";
// import {
//   api,
//   useCreateChatRoomMutation,
//   useGetChatMessagesQuery,
// } from "@/redux/appData";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "@/redux/store";

// interface Message {
//   id: string;
//   sender: {
//     username: string;
//   };

//   content: string;
//   message: string;
//   timestamp: string;
// }

// const ChatComponent = ({ roomName }: { roomName: string }) => {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [socket, setSocket] = useState<WebSocket | null>(null);
//   const [message, setMessage] = useState("");
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);
//   const username = useSelector((state: RootState) => state.user.username);

//   const [createChatRoom] = useCreateChatRoomMutation();
//   const { data, isLoading: isFetchingMessage } = useGetChatMessagesQuery(
//     roomName,
//     { skip: !roomName }
//   );

//   console.log(data && data, messages);
//   useEffect(() => {
//     const createRoom = async () => {
//       try {
//         await createChatRoom({ name: roomName }).unwrap();
//         console.log("✅ Chat room created successfully");
//       } catch (error) {
//         console.error("❌ Failed to create chat room:", error);
//       }
//     };

//     if (roomName) createRoom();

//     const token = getCookie("access_token");
//     console.log(token);
//     const ws = new WebSocket(
//       `wss://cargopaid.onrender.com/ws/chat/${roomName}/?token=${token}`
//     );

//     ws.onopen = () => {
//       console.log("🔵 WebSocket connected!");
//     };

//     ws.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       console.log("📩 Received message:", data);
//       setMessages((prevMessages) => [...prevMessages, data]);
//     };

//     ws.onerror = (error) => {
//       console.error("❌ WebSocket error:", error);
//     };

//     ws.onclose = () => {
//       console.log("❌ WebSocket disconnected.");
//     };

//     setSocket(ws);

//     return () => {
//       console.log("Cleaning up WebSocket connection...");
//       ws.close();
//     };
//   }, [roomName, createChatRoom]);

//   useEffect(() => {
//     if (data && data.data) {
//       setMessages(
//         data.data.map((msg: Message) => ({
//           id: msg.id,
//           sender: msg.sender.username,
//           message: msg.content,
//           timestamp: msg.timestamp,
//         }))
//       );
//     }
//   }, [data]);

//   useEffect(() => {
//     if (messagesEndRef.current) {
//       messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   }, [messages]);
//   const dispatch = useDispatch();

//   const sendMessage = () => {
//     if (socket && message.trim() !== "") {
//       console.log("📤 Sending message:", message);
//       socket.send(JSON.stringify({ message: message, sender: username }));
//       setMessage("");
//     } else {
//       console.log("⚠️ No message to send.");
//     }
//   };

//   return (
//     <div className='h-[87vh] dark:bg-gray-900 text-black dark:text-white flex flex-col items-center rounded-[16px] border'>
//       {/* Header */}
//       <div className='w-full max-w-2xl p-4 flex justify-between items-center'>
//         <h1 className='text-lg font-semibold'>{roomName}</h1>
//         <div className='flex space-x-4'>
//           <Mic className='w-6 h-6 text-gray-600 dark:text-gray-400 cursor-pointer' />
//           <Video className='w-6 h-6 text-gray-600 dark:text-gray-400 cursor-pointer' />
//         </div>
//       </div>
//       <Separator />

//       {/* Chat Messages */}
//       <div className='w-full max-w-2xl mt-4 flex flex-col space-y-3 overflow-y-auto flex-grow no-scrollbar p-2'>
//         {messages
//           .sort(
//             (a, b) =>
//               new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
//           )
//           .map((msg, index) => (
//             <div
//               key={index}
//               className={`max-w-xs p-3 rounded-[16px] flex ${
//                 (msg.sender as unknown) === username
//                   ? "bg-primary dark:bg-white dark:text-primary text-white self-end text-white"
//                   : "dark:bg-gray-700 self-start text-black dark:text-white border"
//               }`}
//             >
//               <div>{msg.message}</div>
//             </div>
//           ))}
//         <div ref={messagesEndRef} />
//       </div>

//       {/* Input Box */}
//       <div className='p-3 w-full max-w-2xl mt-4'>
//         <div className='flex items-center border dark:bg-gray-800 p-3 rounded-[16px]'>
//           <input
//             type='text'
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             placeholder='Type a message...'
//             className='w-full bg-transparent outline-none text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 px-2'
//           />
//           <Send
//             className='w-6 h-6 text-blue-500 cursor-pointer'
//             onClick={sendMessage}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatComponent;

import React, { useEffect, useState, useRef } from "react";
import {
  Mic,
  Video,
  Send,
  Plus,
  File,
  Image as ImageIcon,
  ArrowLeft,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { getCookie } from "@/lib/session";
import {
  useCreateChatRoomMutation,
  useGetChatMessagesQuery,
  useGetChatRoomsQuery,
} from "@/redux/appData";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Message {
  id: string;
  sender: {
    username: string;
  };
  content: string;
  message: string;
  timestamp: string;
  fileUrl?: string;
  fileType?: string;
}

const ChatComponent = ({
  roomName,
  setRoomName,
  refetch,
}: {
  roomName: string;
  setRoomName: (roomName: string) => void;
  refetch: () => void;
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const username = useSelector((state: RootState) => state.user.username);

  const [createChatRoom] = useCreateChatRoomMutation();
  React.useEffect(() => {
    if (socket) {
      socket.onmessage = (event) => {
        const newMessage = JSON.parse(event.data);
        refetch(); // Fetch new chat list when a new message arrives
      };
    }
  }, [socket, refetch]);

  const { data } = useGetChatMessagesQuery(roomName, { skip: !roomName });

  const connectWebSocket = (room: string) => {
    if (socket) {
      socket.close(); // Close existing WebSocket before reconnecting
    }

    const token = getCookie("access_token");
    const wsUrl = `wss://cargopaid.onrender.com/ws/chat/${room}/?token=${token}`;
    console.log("🔗 Connecting WebSocket:", wsUrl);

    const ws = new WebSocket(wsUrl);

    ws.onopen = () => console.log("✅ WebSocket connected.");
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prevMessages) => [...prevMessages, data]);
    };
    ws.onerror = (error) => console.error("❌ WebSocket error:", error);
    ws.onclose = () => console.log("❌ WebSocket disconnected.");

    setSocket(ws);
  };

  useEffect(() => {
    if (roomName) {
      createChatRoom({ name: roomName })
        .unwrap()
        .then(() => {
          connectWebSocket(roomName);
        })
        .catch((error) =>
          console.error("❌ Failed to create chat room:", error)
        );
    }
  }, [roomName]);

  useEffect(() => {
    if (roomName) {
      createChatRoom({ name: roomName })
        .unwrap()
        .catch((error) =>
          console.error("❌ Failed to create chat room:", error)
        );
    }
  }, [roomName]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (!socket || !message.trim()) return;

    const payload = { sender: username, message };

    // Optimistically update UI before WebSocket response
    setMessages((prev) => [...prev, payload]);

    // Send message to WebSocket
    socket.send(JSON.stringify(payload));
    setMessage("");
  };

  useEffect(() => {
    if (data?.data) {
      setMessages(
        data.data.map((msg: Message) => ({
          id: msg.id,
          sender: msg.sender.username,
          message: msg.content,
          timestamp: msg.timestamp,
          fileUrl: msg.fileUrl || null,
          fileType: msg.fileType || null,
        }))
      );
    }
  }, [data]);

  useEffect(() => {
    return () => {
      console.log("Cleaning up WebSocket connection...");
      if (socket) socket.close();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  return (
    <div className='h-[87vh] dark:bg-gray-900 text-black dark:text-white flex flex-col items-center rounded-[16px] border'>
      {/* Header */}
      <div className='w-full max-w-2xl p-4 flex justify-between items-center'>
        <div className='flex items-center gap-2'>
          <ArrowLeft
            className='cursor-pointer w-6 h-6 text-gray-600 dark:text-gray-400'
            onClick={() => setRoomName("")}
          />
          <h1 className='text-lg font-semibold'>{roomName}</h1>
        </div>
        <div className='flex space-x-4'>
          <Mic className='w-6 h-6 text-gray-600 dark:text-gray-400 cursor-pointer' />
          <Video className='w-6 h-6 text-gray-600 dark:text-gray-400 cursor-pointer' />
        </div>
      </div>
      <Separator />

      {/* Chat Messages */}
      <div className='w-full max-w-2xl mt-4 flex flex-col space-y-3 overflow-y-auto flex-grow no-scrollbar p-2'>
        {messages
          .sort(
            (a, b) =>
              new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          )
          .map((msg, index) => (
            <div
              key={index}
              className={`max-w-xs p-3 rounded-[16px] flex ${
                (msg.sender as unknown) === username
                  ? "bg-primary dark:bg-white dark:text-primary text-white self-end"
                  : "dark:bg-gray-700 self-start text-black dark:text-white border"
              }`}
            >
              {msg.fileUrl ? (
                msg?.fileType?.startsWith("image") ? (
                  <img
                    src={msg.fileUrl}
                    alt='Sent file'
                    className='max-w-xs rounded'
                  />
                ) : (
                  <a href={msg.fileUrl} download className='text-blue-500'>
                    📄 Download File
                  </a>
                )
              ) : (
                <div>{msg.message}</div>
              )}
            </div>
          ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className='p-3 w-full max-w-2xl mt-4'>
        {selectedFile && (
          <div className='flex items-center mb-2 bg-gray-100 dark:bg-gray-800 p-2 rounded'>
            <p className='text-sm'>{selectedFile.name}</p>
            <button
              onClick={() => setSelectedFile(null)}
              className='ml-auto text-red-500'
            >
              ✖
            </button>
          </div>
        )}
        <div className='flex items-center border dark:bg-gray-800 p-3 rounded-[16px]'>
          <Popover>
            <PopoverTrigger>
              {" "}
              <Plus className='w-6 h-6 text-gray-500 cursor-pointer mr-2' />
            </PopoverTrigger>
            <PopoverContent className='w-40 p-0'>
              {" "}
              <div className=''>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className='flex items-center space-x-2 p-2'
                >
                  <ImageIcon className='w-5 h-5 text-gray-600' />
                  <span>Image</span>
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className='flex items-center space-x-2 p-2'
                >
                  <File className='w-5 h-5 text-gray-600' />
                  <span>Document</span>
                </button>
              </div>
            </PopoverContent>
          </Popover>
          <input
            type='file'
            ref={fileInputRef}
            hidden
            onChange={handleFileSelect}
          />
          <input
            type='text'
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder='Type a message...'
            className='w-full bg-transparent outline-none text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 px-2'
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <Send
            className='w-6 h-6 text-blue-500 cursor-pointer'
            onClick={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
};

export default ChatComponent;
