"use client";

import { useState } from "react";
import { ThumbsUp, ThumbsDown, Send, Bot, User2 } from "lucide-react";

export default function ChatAI() {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>(
    []
  );
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isChatStarted, setIsChatStarted] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    setIsChatStarted(true);
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Great to have you here! What's on your mind today?",
        },
      ]);
      setIsThinking(false);
    }, 1500);
  };

  return (
    // <div className='flex flex-col h-full bg-blue-500'>
    //   {/* Chat Messages */}
    //   <div className='flex-grow overflow-y-auto p-2 space-y-3 '>
    //     {!isChatStarted ? (
    //       <WelcomeScreen />
    //     ) : (
    //       <>
    //         {messages.map((msg, index) => (
    //           <ChatBubble key={index} sender={msg.sender} text={msg.text} />
    //         ))}
    //         {isThinking && <ThinkingState />}
    //       </>
    //     )}
    //   </div>

    //   {/* Input Box */}
    //   <div className='fixed bottom-0 w-full shadow-sm p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center'>
    //     <input
    //       type='text'
    //       className='flex-1 p-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none dark:bg-gray-800 dark:text-white text-sm'
    //       placeholder='Ask anything...'
    //       value={input}
    //       onChange={(e) => setInput(e.target.value)}
    //       onKeyDown={(e) => e.key === "Enter" && sendMessage()}
    //     />
    //     <button
    //       onClick={sendMessage}
    //       className='ml-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 p-2 rounded-full'
    //     >
    //       <Send className='w-5 h-5' />
    //     </button>
    //   </div>
    // </div>

    <div className='flex flex-col h-full pb-10'>
      {/* Chat Messages (Flex-grow to fill available space) */}
      <div className='flex-1 overflow-y-auto p-2 space-y-3 flex flex-col justify-end '>
        {!isChatStarted ? (
          <WelcomeScreen />
        ) : (
          <>
            {messages.map((msg, index) => (
              <ChatBubble key={index} sender={msg.sender} text={msg.text} />
            ))}
            {isThinking && <ThinkingState />}
          </>
        )}
      </div>

      {/* Input Box (No fixed position, placed at bottom naturally) */}
      <div className='p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center'>
        <input
          type='text'
          className='flex-1 p-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none dark:bg-gray-800 dark:text-white text-sm'
          placeholder='Ask anything...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className='ml-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 p-2 rounded-full'
        >
          <Send className='w-5 h-5' />
        </button>
      </div>
    </div>
  );
}

/** Chat Bubble Component */

const ChatBubble = ({ sender, text }: { sender: string; text: string }) => {
  const isUser = sender === "user";

  return (
    <div className={`flex items-start space-x-2 ${isUser ? "" : ""}`}>
      {/* User & AI Avatar */}
      {!isUser && (
        <div className='p-2 flex rounded-[16px] bg-purple-500 text-white font-bold'>
          <Bot className='w-5 h-5 text-black' />
        </div>
      )}
      {isUser && (
        <div className='p-2 flex rounded-[16px] bg-green-500 text-white font-bold'>
          <User2 className='w-5 h-5 text-black' />
        </div>
      )}

      {/* Message Text */}
      <div className='max-w-[75%] text-gray-900 dark:text-white text-sm'>
        {text}

        {/* Like/Dislike only for AI Messages */}
        {!isUser && (
          <div className='flex space-x-2 mt-1 text-gray-500'>
            <button className='p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700'>
              <ThumbsUp className='w-4 h-4' />
            </button>
            <button className='p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700'>
              <ThumbsDown className='w-4 h-4' />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/** AI Thinking State */
const ThinkingState = () => (
  <div className='flex items-center space-x-2 text-purple-500 dark:text-purple-400'>
    <span className='animate-pulse'>Working on it...</span>
  </div>
);

/** Welcome Screen */
const WelcomeScreen = () => (
  <div className='flex flex-col items-center text-center p-2 justify-center h-full'>
    <div className='bg-gray-100 dark:bg-gray-800 p-3 rounded-full'>
      <img src='/bot-icon.png' alt='Bot' className='w-10 h-10' />
    </div>
    <h2 className='mt-3 text-xl font-semibold text-gray-900 dark:text-gray-200'>
      Hi there,
    </h2>
    <p className='text-purple-500 dark:text-purple-400 font-medium'>
      Let's get you set up!
    </p>
    <button className='mt-3 text-purple-500 underline text-sm'>
      What's new?
    </button>

    <div className='mt-4 space-y-2 w-full'>
      <GuideItem
        title='Setup guide'
        description='First task: Get the right hardware for your business'
      />
      <GuideItem title='How does Shopify work?' />
      <GuideItem title='What kind of products can I sell?' />
      <GuideItem title='Where can I sell my products?' />
    </div>
  </div>
);

/** Guide Item */
const GuideItem = ({
  title,
  description,
}: {
  title: string;
  description?: string;
}) => (
  <button className='w-full flex flex-col p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-left text-sm'>
    <span className='font-medium text-gray-900 dark:text-white'>{title}</span>
    {description && (
      <span className='text-gray-500 dark:text-gray-400 text-xs'>
        {description}
      </span>
    )}
  </button>
);
