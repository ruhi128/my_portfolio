"use client";
import { useState } from "react";
 
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Projects", "Resume", "Contact"];
 
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-xl">Your Name</span>
 
        {/* Desktop links */}
        <div className="hidden md:flex gap-6">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-blue-600">
              {l}
            </a>
          ))}
        </div>
 
        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          Menu
        </button>
      </div>
 
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-4">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>
              {l}
            </a>
            ))}
        </div>
      )}
    </nav>
  );
}