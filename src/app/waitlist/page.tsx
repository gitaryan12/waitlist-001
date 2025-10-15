"use client";

import { useState } from "react";

export default function Waitlist() {
  const [form, setForm] = useState({ fullName: "", email: "" });
  const [status, setStatus] = useState<null | string>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.result === "success") {
        setStatus("success");
        setForm({ fullName: "", email: "" });
      } else {
        throw new Error("Error saving to sheet");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-gray-900">
      <div className="bg-[#f5ffee] p-10 rounded-2xl shadow-md w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4 text-[#083400]">Join the Waitlist</h1>
        <p className="text-gray-600 mb-6">
          Sign up to get early access and updates.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#87ea5c]"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#87ea5c]"
          />

          <button
            type="submit"
            className="w-full bg-[#87ea5c] text-[#083400] font-semibold py-2 rounded-xl hover:bg-[#76db4c] transition"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Submitting..." : "Join Waitlist"}
          </button>

          {status === "success" && (
            <p className="text-green-600 mt-2">✅ You’re on the list!</p>
          )}
          {status === "error" && (
            <p className="text-red-600 mt-2">❌ Something went wrong. Try again.</p>
          )}
        </form>
      </div>
    </div>
  );
}
