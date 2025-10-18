import React from "react";

export default function DoctorCard({ doctor, onSelect, isSelected }) {
  return (
    <div 
      onClick={() => onSelect(doctor)}
      className={`rounded-xl p-3 flex items-center justify-between border-2 cursor-pointer transition-all ${
        isSelected 
          ? 'bg-[#e9f03f]/20 border-[#e9f03f] shadow-lg' 
          : 'bg-white border-gray-200 hover:border-[#e9f03f] hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-3">
        <img 
          src={doctor.avatar} 
          alt={doctor.name} 
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <div className={`font-medium text-sm ${isSelected ? 'text-black' : ''}`}>
            {doctor.name}
          </div>
          <div className="text-xs text-gray-500">{doctor.specialty}</div>
        </div>
      </div>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
        isSelected 
          ? 'bg-[#e9f03f] shadow-md' 
          : 'bg-gray-200'
      }`}>
        {isSelected && (
          <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
    </div>
  );
}