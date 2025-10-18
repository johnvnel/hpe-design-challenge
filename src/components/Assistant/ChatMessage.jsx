import React from "react";

export default function ChatMessage({ message }) {
  const isUser = message.from === "user";
  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div className={`${
        isUser 
          ? "bg-white text-black border border-gray-200" 
          : "bg-[#1a1a1a] text-white"
      } px-4 py-3 rounded-2xl shadow-sm max-w-[85%] whitespace-pre-wrap text-sm`}>
        {message.text}
      </div>
    </div>
  );
}