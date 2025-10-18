import React from "react";

export default function TimeSlots({ slots, onSelect, selectedSlot }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {slots.map(slot => (
        <button
          key={slot}
          onClick={() => onSelect(slot)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            selectedSlot === slot 
              ? 'bg-[#e9f03f] text-black shadow-lg ring-2 ring-[#e9f03f]/50 scale-105' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {slot}
        </button>
      ))}
    </div>
  );
}