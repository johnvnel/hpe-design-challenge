import React from "react";

export default function LocationMap({ onConfirm }) {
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
        <div className="p-4 space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-red-500">📍</span>
            <span className="font-medium">Pick-up point</span>
          </div>
          <div className="text-gray-600">
            Thanisandra main road<br/>
            Bangalore - 560077
          </div>
          <div className="flex items-center gap-2 text-red-500">
            <span>📞</span>
            <span>Phone number</span>
          </div>
          <div className="text-gray-600">+919876543</div>
        </div>
      </div>
      <button 
        onClick={onConfirm}
        className="w-full py-3 bg-[#e9f03f] rounded-lg font-medium hover:bg-[#e9f03f]/80 transition-all"
      >
        Yes
      </button>
    </div>
  );
}