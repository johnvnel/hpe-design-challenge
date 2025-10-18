import React from "react";

export default function ChatHeader({ onClose }) {
  return (
    <div className="bg-[#e9f03f] p-4 flex items-center gap-3 justify-between">
      <div className="flex items-center gap-3">
        <img 
          src="/assistant.jpg" 
          alt="Sonia" 
          className="w-12 h-12 rounded-full border-2 border-white object-cover"
        />
        <div>
          <div className="font-semibold text-black">Virtual Assistant Sonia</div>
          <div className="text-xs text-black/70">Online</div>
        </div>
      </div>
      <button 
        onClick={onClose} 
        className="text-black text-xl px-2 hover:opacity-70"
      >
        ✕
      </button>
    </div>
  );
}