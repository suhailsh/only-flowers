"use client";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = e.target as HTMLFormElement;
    const data = {
      name: (form.name as HTMLInputElement).value,
      email: (form.email as HTMLInputElement).value,
      message: (form.message as HTMLTextAreaElement).value,
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    if (result.success) {
      setStatus("✅ Message sent successfully!");
      form.reset();
    } else {
      setStatus("❌ Failed to send message. Try again.");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
      <div className="container mx-auto px-4 py-16">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-green-800 mb-6 text-center">
          Contact Us
        </h1>
        <p className="text-lg text-gray-700 mb-10 text-center max-w-2xl mx-auto">
          Have questions or special requests? Get in touch with us — we’ll
          respond as quickly as possible.
        </p>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 max-w-xl mx-auto mb-12"
        >
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400"
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400"
          />
          <textarea
            name="message"
            rows={4}
            placeholder="Your Message"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400"
          ></textarea>
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
          {status && <p className="mt-2 text-sm">{status}</p>}
        </form>

        {/* Map Embed */}
        <div className="w-full h-72 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d971.6346671420919!2d80.25835540071323!3d13.065010679527687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267003cc09675%3A0xdd298e1d92f6c5cd!2sWellingdon%20Estate!5e0!3m2!1sen!2sin!4v1756589169937!5m2!1sen!2sin"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
