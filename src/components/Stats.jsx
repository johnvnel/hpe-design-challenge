import React from "react";

const Stat = ({value, text, icon}) => (
  <div className="flex-1 text-center px-6">
    <div className="flex items-center justify-center gap-4 mb-2">
      <img src={icon} alt="" className="w-8 h-8" />
      <div className="text-4xl font-semibold">{value}</div>
    </div>
    <div className="text-sm text-gray-600 max-w-xs mx-auto">{text}</div>
  </div>
);

export default function Stats(){
  return (
    <section className="bg-white py-12">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6 items-start">
    <Stat 
      value="772k"
      icon="/smiley.svg"
      text="That's the number of patients we've treated and made happy with our services and down-to-earth staff." 
      className="leading-[2rem]" // custom line-height
    />
    <Stat 
      value="64%"
      icon="/piggy.svg"
      text="On average, our services cost 1/3 of what you would pay to other hospitals; which means that you get top class services for an affordable rate." 
      className="leading-[2rem]"
    />
    <Stat 
      value="24/7"
      icon="/clock.svg"
      text="We have 21 locations spread across the city with all hospitals having all services; and doctors who will attend emergency calls within minutes." 
      className="leading-[2rem]"
    />
  </div>
</section>

  );
}