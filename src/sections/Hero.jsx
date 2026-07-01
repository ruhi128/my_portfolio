"use client";
import { useEffect, useState } from "react";

const lines = [
  { prompt: "whoami", output: "Ruhi Patil - Developer" },
  { prompt: "cat status.txt", output: "4th-year Computer Engineering student, Open to internships" },
  { prompt: "ls skills/", output: "C · C++ · Java  · SQL " },
];

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [charsTyped, setCharsTyped] = useState(0);

  useEffect(() => {
    if (visibleLines >= lines.length) return;
    const current = lines[visibleLines].prompt;

    if (charsTyped < current.length) {
      const t = setTimeout(() => setCharsTyped((c) => c + 1), 35);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => v + 1);
        setCharsTyped(0);
      }, 450);
      return () => clearTimeout(t);
    }
  }, [charsTyped, visibleLines]);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 relative"
    >
      <div className="max-w-2xl w-full mx-auto">
        <div className="border border-[var(--hairline)] bg-[var(--card)] shadow-[6px_6px_0_0_var(--hairline)]">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--hairline)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4D0C4]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4D0C4]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4D0C4]" />
            <span className="font-mono text-xs text-[var(--caption)] ml-2">portfolio.sh</span>
          </div>

          <div className="p-6 sm:p-8 font-mono text-sm sm:text-base space-y-3 min-h-[180px]">
            {lines.slice(0, visibleLines).map((l, i) => (
              <div key={i}>
                <div className="flex gap-2">
                  <span className="text-[var(--pine)]">$</span>
                  <span className="text-[var(--ink)]">{l.prompt}</span>
                </div>
                <div className="text-[var(--ink-soft)] pl-4 mt-1">{l.output}</div>
              </div>
            ))}
            {visibleLines < lines.length && (
              <div className="flex gap-2">
                <span className="text-[var(--pine)]">$</span>
                <span className="text-[var(--ink)]">
                  {lines[visibleLines].prompt.slice(0, charsTyped)}
                </span>
                <span className="w-2 h-4 bg-[var(--ink)] cursor-blink inline-block" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold  text-[var(--ink)] tracking-tight mb-3">
            Ruhi Patil
          </h1>
          <p className="text-[var(--ink-soft)] max-w-md mx-auto leading-relaxed mb-8">
            Building full-stack web and Android applications, one project at a time.
            Currently sharpening DSA fundamentals alongside.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="#projects"
              className="font-mono text-sm font-medium px-6 py-3 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--pine)] transition-colors"
            >
              view projects →
            </a>
            <a
              href="#contact"
              className="font-mono text-sm font-medium px-6 py-3 border border-[var(--ink)] text-[var(--ink)] hover:border-[var(--pine)] hover:text-[var(--pine)] transition-colors"
            >
              get in touch
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <a href="https://github.com/ruhi128" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="text-[var(--caption)] hover:text-[var(--ink)] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="https://linkedin.com/in/ruhi-patil-220315291" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="text-[var(--caption)] hover:text-[var(--pine)] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="mailto:ruhijp12@gmail.com" aria-label="Email"
              className="text-[var(--caption)] hover:text-[var(--amber)] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}