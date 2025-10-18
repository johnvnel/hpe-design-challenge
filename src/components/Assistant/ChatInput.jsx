import React from "react";

export default function ChatInput({ value, onChange, onSend }) {
  return (
    <div className="p-4 border-t bg-white">
      <div className="flex gap-3 items-stretch h-28">
        {/* Left side - Stacked icon buttons */}
        <div className="flex flex-col justify-between py-0.5 space-y-1">
            <button 
                title="Hearing aid"
                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
                <img src="/ear.svg" alt="Hearing aid" className="w-5 h-5" />
            </button>
            <button 
                title="Language"
                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
                <img src="/lang.svg" alt="Language" className="w-5 h-5" />
            </button>
            <button 
                title="Voice input"
                className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
                <img src="/mic.svg" alt="Microphone" className="w-5 h-5" />
            </button>
        </div>


        {/* Center - Text input */}
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="This is where I type"
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-[#e9f03f] focus:border-transparent text-sm leading-relaxed"
            rows={1}
            onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
                }
        }}
/>

        {/* Right side - Send button */}
        <button 
          onClick={onSend} 
          className="w-12 rounded-xl bg-[#e9f03f] flex items-center justify-center hover:bg-[#e9f03f]/90 transition-all shadow-sm hover:shadow-md flex-shrink-0"
        >
          <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}