"use client";

import React, { useEffect, useRef, useState } from "react";
import { ThumbsUp, ThumbsDown, Send, Bot, User2 } from "lucide-react";
import { useSelector } from "react-redux";
import { useCreateChatRoomMutation } from "@/redux/appData";
import { RootState } from "@/redux/store";
import { Input } from "../ui/input";
import ReactMarkdown from "react-markdown";

import { Button } from "../ui/button";
import { Message } from "@/app/(dashboard)/communication/(components)/MessagesPage";

// interface Message {
//   id: string;
//   sender: {
//     username: string;
//   };
//   content: string;
//   message: string;
//   timestamp: string;
//   fileUrl?: string;
//   fileType?: string;
// }

// export interface Message {
//   id?: string;
//   sender: string;
//   message: string;
//   timestamp?: string;
//   fileUrl?: string;
//   fileType?: string;
//   isAI: boolean;
// }

// export default function ChatAI() {

//   const [input, setInput] = useState("");
//   const [isThinking, setIsThinking] = useState(false);
//   const [isChatStarted, setIsChatStarted] = useState(false);

//    const [messages, setMessages] = useState<Message[]>([]);
//    const [socket, setSocket] = useState<WebSocket | null>(null);
//    const [message, setMessage] = useState("");
//    const [selectedFile, setSelectedFile] = useState<File | null>(null);
//    const messagesEndRef = useRef<HTMLDivElement | null>(null);
//    const fileInputRef = useRef<HTMLInputElement | null>(null);
//    const username = useSelector((state: RootState) => state.user.username);

//    const [createChatRoom] = useCreateChatRoomMutation();
//    React.useEffect(() => {
//      if (socket) {
//        socket.onmessage = (event) => {
//          const newMessage = JSON.parse(event.data);
//         //  refetch(); // Fetch new chat list when a new message arrives
//        };
//      }
//    }, [socket]);

//   //  const { data } = useGetChatMessagesQuery(roomName, { skip: !roomName });

//    useEffect(() => {
//      const createRoom = async () => {
//        try {
//          await createChatRoom({ name: roomName }).unwrap();
//        } catch (error) {
//          console.error("❌ Failed to create chat room:", error);
//        }
//      };

//      if (roomName) createRoom();

//      const token = getCookie("access_token");
//      const ws = new WebSocket(
//        `wss://cargopaid.onrender.com/ws/chat/${roomName}/?token=${token}/`
//      );

//      ws.onopen = () => console.log("🔵 WebSocket connected!");
//      ws.onmessage = (event) => {
//        const data = JSON.parse(event.data);
//        setMessages((prevMessages) => [...prevMessages, data]);
//      };
//      ws.onerror = (error) => console.error("❌ WebSocket error:", error);
//      ws.onclose = () => console.log("❌ WebSocket disconnected.");

//      setSocket(ws);
//      return () => ws.close();
//    }, [roomName, createChatRoom]);

//    useEffect(() => {
//      if (data?.data) {
//        setMessages(
//          data.data.map((msg: Message) => ({
//            id: msg.id,
//            sender: msg.sender.username,
//            message: msg.content,
//            timestamp: msg.timestamp,
//            fileUrl: msg.fileUrl || null,
//            fileType: msg.fileType || null,
//          }))
//        );
//      }
//    }, [data]);

//    useEffect(() => {
//      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//    }, [messages]);

//    const handleSendMessage = () => {
//      if (!socket || (!message.trim() && !selectedFile)) return;

//      let payload: any = { sender: username };

//      if (message.trim()) {
//        payload.message = message;
//      }

//      if (selectedFile) {
//        const reader = new FileReader();
//        reader.onloadend = () => {
//          payload.fileUrl = reader.result;
//          payload.fileType = selectedFile.type;
//          socket.send(JSON.stringify(payload));
//          setSelectedFile(null);

//          // refetch();
//        };
//        reader.readAsDataURL(selectedFile);
//      } else {
//        socket.send(JSON.stringify(payload));
//        // refetch();
//      }

//      setMessage("");
//    };

//    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
//      if (event.target.files && event.target.files[0]) {
//        setSelectedFile(event.target.files[0]);
//      }
//    };

//   const sendMessage = () => {
//     if (!input.trim()) return;
//     setIsChatStarted(true);
//     setMessages([...messages, { sender: "user", text: input }]);
//     setInput("");
//     setIsThinking(true);

//     setTimeout(() => {
//       setMessages((prev) => [
//         ...prev,
//         {
//           sender: "ai",
//           text: "Great to have you here! What's on your mind today?",
//         },
//       ]);
//       setIsThinking(false);
//     }, 1500);
//   };

//   return (

//     <div className='flex flex-col h-full pb-10'>
//       {/* Chat Messages (Flex-grow to fill available space) */}
//       <div className='flex-1 overflow-y-auto p-2 space-y-3  no-scrollbar  '>
//         {!isChatStarted ? (
//           <WelcomeScreen />
//         ) : (
//           <>
//             {messages.map((msg, index) => (
//               <ChatBubble key={index} sender={msg.sender} text={msg.text} />
//             ))}
//             {isThinking && <ThinkingState />}
//           </>
//         )}
//       </div>

//       {/* Input Box (No fixed position, placed at bottom naturally) */}
//       <div className='p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center'>
//         <input
//           type='text'
//           className='flex-1 p-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none dark:bg-gray-800 dark:text-white text-sm'
//           placeholder='Ask anything...'
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />
//         <button
//           onClick={sendMessage}
//           className='ml-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 p-2 rounded-full'
//         >
//           <Send className='w-5 h-5' />
//         </button>
//       </div>
//     </div>
//   );
// }

// /** Chat Bubble Component */

// const ChatBubble = ({ sender, text }: { sender: string; text: string }) => {
//   const isUser = sender === "user";

//   return (
//     <div className={`flex items-start space-x-2 ${isUser ? "" : ""}`}>
//       {/* User & AI Avatar */}
//       {!isUser && (
//         <div className='p-2 flex rounded-[16px] bg-purple-500 text-white font-bold'>
//           <Bot className='w-5 h-5 text-black' />
//         </div>
//       )}
//       {isUser && (
//         <div className='p-2 flex rounded-[16px] bg-green-500 text-white font-bold'>
//           <User2 className='w-5 h-5 text-black' />
//         </div>
//       )}

//       {/* Message Text */}
//       <div className='max-w-[75%] text-gray-900 dark:text-white text-sm'>
//         {text}

//         {/* Like/Dislike only for AI Messages */}
//         {!isUser && (
//           <div className='flex space-x-2 mt-1 text-gray-500'>
//             <button className='p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700'>
//               <ThumbsUp className='w-4 h-4' />
//             </button>
//             <button className='p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700'>
//               <ThumbsDown className='w-4 h-4' />
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// /** AI Thinking State */
// const ThinkingState = () => (
//   <div className='flex items-center space-x-2 text-purple-500 dark:text-purple-400'>
//     <span className='animate-pulse'>Working on it...</span>
//   </div>
// );

// /** Welcome Screen */
// const WelcomeScreen = () => (
//   <div className='flex flex-col items-center text-center p-2 justify-center h-full'>
//     <div className='bg-gray-100 dark:bg-gray-800 p-3 rounded-full'>
//       {/* <img src='/bot-icon.png' alt='Bot' className='w-10 h-10' /> */}
//       <Bot className='w-10 h-10' />
//     </div>
//     <h2 className='mt-3 text-xl font-semibold text-gray-900 dark:text-gray-200'>
//       Hi there,
//     </h2>
//     <p className='text-purple-500 dark:text-purple-400 font-medium'>
//       Let's get you set up!
//     </p>
//     <button className='mt-3 text-purple-500 underline text-sm'>
//       What's new?
//     </button>

//     <div className='mt-4 space-y-2 w-full'>
//       <GuideItem
//         title='Setup guide'
//         description='First task: Get the right hardware for your business'
//       />
//       <GuideItem title='How does Shopify work?' />
//       <GuideItem title='What kind of products can I sell?' />
//       <GuideItem title='Where can I sell my products?' />
//     </div>
//   </div>
// );

// /** Guide Item */
// const GuideItem = ({
//   title,
//   description,
// }: {
//   title: string;
//   description?: string;
// }) => (
//   <button className='w-full flex flex-col p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-left text-sm'>
//     <span className='font-medium text-gray-900 dark:text-white'>{title}</span>
//     {description && (
//       <span className='text-gray-500 dark:text-gray-400 text-xs'>
//         {description}
//       </span>
//     )}
//   </button>
// );

export default function ChatAI({
  messages,
  input,
  setInput,
  handleSendMessage,
  isChatStarted,
  messagesEndRef,
}: {
  messages: Message[];
  input: string;
  setInput: (val: string) => void;
  handleSendMessage: () => void;
  isChatStarted: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement>;
}) {
  return (
    <div className='flex flex-col h-full'>
      <div className='flex-1 overflow-y-auto p-2 space-y-3 no-scrollbar'>
        {!isChatStarted ? (
          <WelcomeScreen />
        ) : (
          <>
            {messages.map((msg, index) => (
              <ChatBubble
                key={index}
                isAI={msg.isAI as boolean}
                text={msg.message}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <div className=' p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1b1b1b] flex items-center'>
        <Input
          type='text'
          className='flex-1 p-2 border rounded-lg dark:bg-gray-800 dark:text-white text-sm'
          placeholder='Ask anything...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
        />
        <Button className='ml-2 p-2 w-[30px] h-[30px] rounded-full flex item-center justify-center' onClick={handleSendMessage}>
          <Send className='' />
        </Button>
      </div>
    </div>
  );
}

const ChatBubble = ({ text, isAI }: { text: string; isAI: boolean }) => {
  // const username = useSelector((state: RootState) => state.user.username);

  // const isUser = sender === username;
  return (
    <div className={`flex items-start space-x-2`}>
      {isAI && (
        <>
          <Bot className='w-5 h-5 text-black bg-purple-500 p-2 rounded-full' />
          <div className='max-w-[75%] text-gray-900 dark:text-white text-sm'>
            <AIResponse response={text} />
          </div>
        </>
      )}
      {!isAI && (
        <>
          <User2 className='w-5 h-5 text-black bg-green-500 p-2 rounded-full' />
          <div className='max-w-[75%] text-gray-900 dark:text-white text-sm'>
            {text}
          </div>
        </>
      )}
    </div>
  );
};

const AIResponse = ({ response }: { response: string }) => {
  return (
    <div className='prose dark:prose-invert'>
      <ReactMarkdown>{response}</ReactMarkdown>
    </div>
  );
};

const WelcomeScreen = () => (
  <div className='flex flex-col items-center text-center p-2 justify-center h-full'>
    <Bot className='w-10 h-10 bg-gray-100 dark:bg-gray-800 p-3 rounded-full' />
    <h2 className='mt-3 text-xl font-semibold text-gray-900 dark:text-gray-200'>
      Hi there,
    </h2>
    <p className='text-purple-500 dark:text-purple-400 font-medium'>
      Let's get you set up!
    </p>
  </div>
);
