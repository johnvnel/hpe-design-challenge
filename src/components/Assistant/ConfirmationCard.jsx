import React from "react";

export default function ConfirmationCard({ doctor, onConfirm }) {
  return (
    <div className="space-y-3">
      <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
        <div className="h-48 bg-gray-200 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📍</div>
              <div className="text-sm font-medium">JAKKUR</div>
              <div className="text-xs text-gray-600">ಜಕ್ಕೂರು</div>
              <div className="text-xs text-gray-600 mt-1">THANISANDRA</div>
              <div className="text-xs text-gray-600">ತಾನಿಸಂದ್ರ</div>
            </div>
          </div>
        </div>
        <div className="p-4 space-y-3 text-sm">
          <div className="grid grid-cols-2 gap-6">
            {/* Left column - Address */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-red-500">📍</span>
                <span className="font-medium">Pick-up point</span>
              </div>
              <div className="text-gray-600 text-xs leading-relaxed">
                Thanisandra main road<br/>
                Bangalore - 560077
              </div>
            </div>
            
            {/* Right column - Phone */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-red-500">📞</span>
                <span className="font-medium">Phone number</span>
              </div>
              <div className="text-gray-600 text-xs">
                +919876543
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-[#1a1a1a] text-white rounded-xl p-4 space-y-3 text-sm">
        {/* Green checkmark and title */}
        <div className="text-center pb-3 border-b border-white/10">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="font-semibold text-base">Appointment Confirmed</div>
        </div>
        
        <div className="flex items-center gap-3 pt-2">
          <img 
            src={doctor?.avatar} 
            alt="Dr" 
            className="w-14 h-14 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="font-medium">{doctor?.name}</div>
            <div className="text-xs text-gray-400">Monday 3pm - 5pm</div>
          </div>
        </div>
        
        <div className="h-32 bg-gray-700/30 rounded-lg flex items-center justify-center text-xs text-gray-400">
          Map Preview
        </div>
        
        <div className="text-xs pt-2 border-t border-white/10">
          <div className="grid grid-cols-2 gap-6">
            {/* Left - Address */}
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className="text-red-400">📍</span>
                <span className="font-medium">Location</span>
              </div>
              <div className="text-gray-400 leading-relaxed">
                Thanisandra main road<br/>
                Bangalore - 560077
              </div>
            </div>
            
            {/* Right - Phone */}
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className="text-red-400">📞</span>
                <span className="font-medium">Contact</span>
              </div>
              <div className="text-gray-400">
                +919876543
              </div>
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={onConfirm}
        className="w-full py-3 bg-[#e9f03f] rounded-lg font-medium hover:bg-[#e9f03f]/80 transition-all"
      >
        Confirm Appointment
      </button>
    </div>
  );
}