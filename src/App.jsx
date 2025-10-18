import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Assistant from "./components/Assistant";

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Header />
      <Hero />
      <Stats />
      <Assistant />
      <footer className="py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} John Vishwas Nelson
      </footer>
    </div>
  );
}