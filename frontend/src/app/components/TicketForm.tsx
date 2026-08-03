"use client";

import { useState } from "react";

interface Props {
  onSubmit: (title: string, description: string, customer: string) => void;
}

export default function TicketForm({ onSubmit }: Props) {
  const [customer, setCustomer] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customer.trim() || !title.trim() || !description.trim()) {
      return;
    }

    onSubmit(title, description, customer);

    setCustomer("");
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Customer Name
        </label>

        <input
          type="text"
          placeholder="John Smith"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        />
      </div>

      {/* Ticket */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Ticket Title
        </label>

        <input
          type="text"
          placeholder="Unable to login"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        />
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Issue Description
        </label>

        <textarea
          rows={6}
          placeholder="Describe the issue in detail..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        />
      </div>

      {/* Info Box */}
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <h4 className="font-semibold text-blue-700">AI Priority Detection</h4>

        <p className="mt-1 text-sm text-blue-600">
          Priority is automatically determined by the backend using the ticket
          title and description.
        </p>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-100"
      >
        Create Support Ticket
      </button>
    </form>
  );
}
