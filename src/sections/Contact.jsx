"use client";

import { useState } from "react";

// Replace with your real Formspree endpoint from https://formspree.io
const FORM_ENDPOINT = "https://formspree.io/f/your-form-id";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSent(true);
        setError(false);
        form.reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
  }

  return (
    <section id="contact" className="py-20 px-6 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">
        Contact
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="name"
          type="text"
          placeholder="Name"
          required
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          name="message"
          placeholder="Message"
          required
          rows={4}
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Send
        </button>

        {sent && (
          <p className="text-green-600 text-center">
            Message sent — thank you!
          </p>
        )}
        {error && (
          <p className="text-red-600 text-center">
            Something went wrong. Please try again.
          </p>
        )}
      </form>

      <div className="flex justify-center gap-6 mt-8 text-blue-600 font-medium">
        <a href="mailto:you@email.com" className="hover:underline">
          Email
        </a>
        <a
          href="https://linkedin.com/in/you"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/you"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}