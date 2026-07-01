"use client";
import { useState } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/your-form-id";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(e.target),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[var(--card)] border-t border-[var(--hairline)]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-14">
          <span className="font-mono text-sm text-[var(--pine)]">~/contact</span>
          <div className="flex-1 h-px bg-[var(--hairline)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold text-[var(--ink)] mb-4">Let&apos;s talk</h2>
            <p className="text-[var(--ink-soft)] leading-relaxed mb-8">
              I&apos;m actively looking for internship opportunities. Whether
              you have a role in mind, a project to collaborate on, or just
              want to connect — my inbox is always open.
            </p>
            <div className="space-y-3 font-mono text-sm">
              <a href="mailto:ruhijp12@gmail.com" className="flex items-center gap-3 text-[var(--ink-soft)] hover:text-[var(--pine)] transition-colors">
                <span className="text-[var(--caption)]">email</span>
                <span className="text-[var(--hairline)]">/</span>
                ruhijp12@gmail.com
              </a>
              <a href="tel:+919136071293" className="flex items-center gap-3 text-[var(--ink-soft)] hover:text-[var(--pine)] transition-colors">
                <span className="text-[var(--caption)]">phone</span>
                <span className="text-[var(--hairline)]">/</span>
                +91-9136071293
              </a>
              <a href="https://linkedin.com/in/ruhi-patil-220315291" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[var(--ink-soft)] hover:text-[var(--pine)] transition-colors">
                <span className="text-[var(--caption)]">linkedin</span>
                <span className="text-[var(--hairline)]">/</span>
                ruhi-patil
              </a>
              <a href="https://github.com/ruhi128" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[var(--ink-soft)] hover:text-[var(--pine)] transition-colors">
                <span className="text-[var(--caption)]">github</span>
                <span className="text-[var(--hairline)]">/</span>
                ruhi128
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-[var(--caption)] mb-1.5">Name</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full border border-[var(--hairline)] px-3 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--caption)] focus:outline-none focus:border-[var(--pine)] transition-colors bg-[var(--paper)]"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-[var(--caption)] mb-1.5">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="w-full border border-[var(--hairline)] px-3 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--caption)] focus:outline-none focus:border-[var(--pine)] transition-colors bg-[var(--paper)]"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-[var(--caption)] mb-1.5">Subject</label>
              <input
                name="subject"
                type="text"
                required
                placeholder="Internship opportunity / Collaboration"
                className="w-full border border-[var(--hairline)] px-3 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--caption)] focus:outline-none focus:border-[var(--pine)] transition-colors bg-[var(--paper)]"
              />
            </div>

            <div>
              <label className="block font-mono text-xs text-[var(--caption)] mb-1.5">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about the opportunity..."
                className="w-full border border-[var(--hairline)] px-3 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--caption)] focus:outline-none focus:border-[var(--pine)] transition-colors resize-none bg-[var(--paper)]"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading" || status === "sent"}
              className="w-full py-3 font-mono text-sm font-medium bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--pine)] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {status === "loading" ? "sending..." : status === "sent" ? "message sent ✓" : "Send message →"}
            </button>

            {status === "error" && (
              <p className="font-mono text-xs text-[var(--amber)] text-center">
                something went wrong — please email directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}