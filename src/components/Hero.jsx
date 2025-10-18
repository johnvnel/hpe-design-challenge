import React from "react";

export default function Hero(){
  return (
    <section>
      <div className="max-w-7xl mx-auto px-6 py-12 flex items-center justify-between gap-8">
        {/* Hero Text - Left side */}
        <div className="flex-1">
          <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight text-site-black">
            You're in <span className="hero-highlight">Great Hands</span>
          </h1>
        </div>

        {/* Address - Right side */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          {/* Distance with icon */}
          <div className="flex flex-col items-center gap-1">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2C8.1 2 5 5.1 5 9c0 7 7 13 7 13s7-6 7-13c0-3.9-3.1-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
            <span className="font-medium">1.2 km</span>
          </div>
          
          {/* Address */}
          <div className="text-right leading-relaxed">
            Yeshwanthpur Industrial<br/>
            Area, Phase 1, Yeshwanthpur,<br/>
            Bengaluru, Karnataka<br/>
            560022
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="w-full">
        <img 
          src="/hero.jpg" 
          alt="Hospital care" 
          className="w-full object-cover h-96" 
        />
      </div>
    </section>
  );
}