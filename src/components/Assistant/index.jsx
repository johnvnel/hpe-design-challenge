import React, { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import DoctorCard from "./DoctorCard";
import TimeSlots from "./TimeSlots";
import LocationMap from "./LocationMap";
import ConfirmationCard from "./ConfirmationCard";

export default function Assistant(){
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState("initial");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showDoctors, setShowDoctors] = useState(false);
  const [showSlots, setShowSlots] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [messages, setMessages] = useState([
    {id: 1, from: "bot", text: "Hey John 👋\n\nWhat can I help you with today?"}
  ]);
  const [value, setValue] = useState("");
  const bottom = useRef(null);

  const doctors = [
    { id: 1, name: "Dr. Shantha Subbai", specialty: "Orthopedic", avatar: "/dr1.jpg" },
    { id: 2, name: "Dr. Freddy Kruger", specialty: "Cardiologist", avatar: "/dr2.jpg" },
    { id: 3, name: "Dr. Asif Murphy", specialty: "Dermatologist", avatar: "/dr3.jpg" }
  ];

  const timeSlots = ["13:00 - 13:05", "13:00 - 14:00", "14:00 - 15:00"];

  useEffect(() => {
    bottom.current?.scrollIntoView({behavior:"smooth"});
  }, [messages, open, stage]);

  function addMessage(from, text) {
    setMessages(m => [...m, { id: Date.now() + Math.random(), from, text }]);
  }

  function handleUserMessage(text) {
    if (!text.trim()) return;
    addMessage("user", text);
    setValue("");

    setTimeout(() => {
      if (stage === "initial") {
        addMessage("bot", "Okay, I can do that!\n\nCan you tell me what happened, so I can find you the right doctor?");
        setTimeout(() => {
          setStage("doctors");
          setShowDoctors(true);
        }, 1000);
      } else if (stage === "doctors") {
        addMessage("bot", "I'm sorry to hear that! That must be painful. 😔\n\nCould you let me know what days and times you would prefer to come in, so I can find the right doctors and time slots?");
      }
    }, 800);
  }

  function handleDoctorSelect(doctor) {
    setSelectedDoctor(doctor);
    addMessage("user", `I'd like to book with ${doctor.name}`);
    setTimeout(() => {
      addMessage("bot", "Great! These are the available time slots:");
      setShowSlots(true);
      setStage("slots");
    }, 1000);
  }

  function handleSlotSelect(slot) {
    setSelectedSlot(slot);
    addMessage("user", `Book me for ${slot}`);
    setTimeout(() => {
      addMessage("bot", "Perfect! Can you confirm your location and contact details?");
      setShowLocation(true);
      setStage("location");
    }, 1000);
  }

  function handleLocationConfirm() {
    addMessage("user", "Yes");
    setShowLocation(false);
    setTimeout(() => {
      addMessage("bot", "Great! Please review your appointment details:");
      setShowConfirmation(true);
      setStage("confirm");
    }, 1000);
  }

  function handleFinalConfirm() {
    addMessage("user", "Confirm");
    setBookingComplete(true);
    setShowDoctors(false);
    setShowSlots(false);
    
    // Save the confirmed booking data before hiding the interactive card
    setConfirmedBooking({
      doctor: selectedDoctor,
      slot: selectedSlot
    });
    
    // Hide the interactive confirmation card
    setShowConfirmation(false);
    
    setTimeout(() => {
      addMessage("bot", "Awesome! Your appointment is confirmed. We'll send details to your email and phone.\n\nIs there anything else I can help you with?");
      setStage("complete");
    }, 1000);
  }

  return (
    <>
      {/* Slide-out chat panel */}
      <div className={`fixed top-0 right-0 h-full z-50 transform transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-full"
      } w-full md:w-96`}>
        <div className="h-full flex flex-col bg-white shadow-2xl">
          
          <ChatHeader onClose={() => setOpen(false)} />

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-4">
              {messages.map(m => <ChatMessage key={m.id} message={m} />)}

              {showDoctors && !bookingComplete && (
                <div className="space-y-3">
                  {doctors.map(doc => (
                    <DoctorCard 
                      key={doc.id} 
                      doctor={doc} 
                      onSelect={handleDoctorSelect}
                      isSelected={selectedDoctor?.id === doc.id}
                    />
                  ))}
                </div>
              )}

              {showSlots && !bookingComplete && (
                <TimeSlots 
                  slots={timeSlots} 
                  onSelect={handleSlotSelect}
                  selectedSlot={selectedSlot}
                />
              )}

              {showLocation && (
                <LocationMap onConfirm={handleLocationConfirm} />
              )}

              {showConfirmation && !bookingComplete && (
                <ConfirmationCard doctor={selectedDoctor} onConfirm={handleFinalConfirm} />
              )}

              {/* Show confirmed booking card after completion */}

                {bookingComplete && confirmedBooking && (
                <div className="bg-white rounded-xl overflow-hidden border border-green-500 shadow-lg">
                    <div className="bg-[#1a1a1a] text-white p-4 space-y-3 text-sm">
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
                        src={confirmedBooking.doctor?.avatar} 
                        alt="Dr" 
                        className="w-14 h-14 rounded-full object-cover"
                        />
                        <div className="flex-1">
                        <div className="font-medium">{confirmedBooking.doctor?.name}</div>
                        <div className="text-xs text-gray-400">Monday 3pm - 5pm</div>
                        </div>
                    </div>
                    
                    <div className="text-xs pt-3 border-t border-white/10">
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
                </div>
                )}

              <div ref={bottom} />
            </div>
          </div>

          <ChatInput 
            value={value} 
            onChange={setValue} 
            onSend={() => handleUserMessage(value)} 
          />
        </div>
      </div>

      {/* Floating bubble */}
        <div className="fixed bottom-6 right-6 z-40 flex items-center"> {/* changed items-end → items-center */}
        <div className="mr-3 hidden md:block">
            <div className="bg-[#e9f03f] px-4 py-2 rounded-full shadow-lg font-medium text-sm">
            Hey John! 👋
            </div>
        </div>
        <button
            onClick={() => setOpen(o => !o)}
            className="w-14 h-14 rounded-full shadow-xl bg-white flex items-center justify-center border-2 border-gray-200 hover:scale-105 transition-transform"
        >
            <img src="/assistant.jpg" alt="Sonia" className="w-12 h-12 rounded-full object-cover" />
        </button>
        </div>

    </>
  );
}