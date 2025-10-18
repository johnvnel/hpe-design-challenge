import React from "react";

export default function Header(){
  return (
    <header className="bg-site-black text-white">
      <div className="max-w-[1440px] mx-auto px-8 py-3 flex items-center justify-between">

        {/* Logo on the left */}
        <div className="flex items-center">
          <a href="#" className="transition-opacity hover:opacity-80">
            <img 
              src="/logo.svg" 
              alt="Logo" 
              className="h-8 w-auto"
            />
          </a>
        </div>

        {/* Navigation on the right */}
        <div className="flex items-center gap-8">
          <button className="bg-site-lime px-5 py-2 rounded-md font-medium shadow-md text-black transition-all hover:bg-site-lime/90 hover:shadow-lg hover:scale-105 hover:font-semibold">
            Book Appointment
          </button>
          
          <nav className="flex gap-8 text-sm text-white/80">
            <a href="#" className="relative group hover:font-semibold transition-all">
              Doctors
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-site-lime transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="relative group hover:font-semibold transition-all">
              Departments
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-site-lime transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="relative group hover:font-semibold transition-all">
              Contact
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-site-lime transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          <img 
            src="/assistant.jpg" 
            alt="avatar" 
            className="w-10 h-10 rounded-full border-2 border-white object-cover"
          />
        </div>
      </div>
    </header>
  );
}