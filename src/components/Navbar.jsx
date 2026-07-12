"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "about", href: "#about" },
  { label: "projects", href: "#projects" },
  { label: "achievements", href: "#achievements" },
  { label: "contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-[var(--paper)]/95 backdrop-blur-sm border-b border-[var(--hairline)]" : "bg-transparent"
      }`}
    > 
      <nav className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#hero" className="font-mono text-sm font-semibold text-[var(--ink)] hover:text-[var(--pine)] transition-colors">
          ruhi<span className="text-[var(--pine)]">@</span>patil<span className="text-[var(--caption)]">:~$</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-sm text-[var(--ink-soft)] hover:text-[var(--pine)] px-3 py-1.5 transition-colors"
            >
              ./{l.label}
            </a>
          ))}
          <a
            href="/Ruhi_Patil_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 font-mono text-sm font-medium px-4 py-1.5 border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
          >
            resume.pdf
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden font-mono text-sm text-[var(--ink)] border border-[var(--hairline)] px-3 py-1.5"
        >
          {open ? "close" : "menu"}
        </button>
      </nav>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-[var(--paper)] border-b border-[var(--hairline)]`}
      >
        <div className="px-6 pb-6 pt-2 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-[var(--ink-soft)] hover:text-[var(--pine)] py-2 transition-colors"
            >
              ./{l.label}
            </a>
          ))}
          <a
            href="/Ruhi_Patil_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm font-medium mt-2 text-center py-2 border border-[var(--ink)] text-[var(--ink)]"
          >
            resume.pdf
          </a>
        </div>
      </div>
    </header>
  );
}