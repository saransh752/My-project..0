"use client";
import { FormEvent } from "react";

export default function CreateEventPage() {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">Create Event</h1>
      <p className="mt-2 text-sm text-gray-300">Organizer portal placeholder. This will be wired to backend later.</p>
      <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 sm:col-span-2" placeholder="Event title" />
        <textarea className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 sm:col-span-2" placeholder="Description" rows={4} />
        <input className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400" placeholder="Date (YYYY-MM-DD)" />
        <input className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400" placeholder="Time (e.g., 7:00 PM)" />
        <input className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 sm:col-span-2" placeholder="Venue / Location" />
        <input className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 sm:col-span-2" placeholder="Image URL" />
        <input className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400" placeholder="Category" />
        <input className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400" placeholder="Price (₹)" />
        <div className="sm:col-span-2">
          <button className="w-full rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white hover:opacity-90">Save</button>
        </div>
      </form>
    </div>
  );
}
