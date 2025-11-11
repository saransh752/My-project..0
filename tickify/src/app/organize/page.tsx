"use client";
import { useState } from "react";
import Image from "next/image";

export default function OrganizePage() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string>("");
  const [preview, setPreview] = useState<string>("");
  const [events, setEvents] = useState<any[]>([]);

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setImage(url);
    setPreview(url);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newEvent = { id: `org-${Date.now()}`, name, date, venue, price, description, image: preview };
    setEvents((prev) => [newEvent, ...prev]);
    setName("");
    setDate("");
    setVenue("");
    setPrice("");
    setDescription("");
    setImage("");
    setPreview("");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Organize an Event</h1>
      <p className="mt-2 text-sm text-gray-300">Create your event and manage listings from here.</p>

      <form onSubmit={onSubmit} className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm text-gray-300">Event Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600" />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600" />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Venue</label>
            <input value={venue} onChange={(e) => setVenue(e.target.value)} required className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600" />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Price (₹)</label>
            <input type="number" value={price === "" ? "" : price} onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))} required className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-300">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} required className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-300">Image Upload</label>
            <input type="file" accept="image/*" onChange={onFile} className="mt-1 w-full text-sm text-gray-200" />
          </div>
        </div>
        {preview && (
          <div className="overflow-hidden rounded-lg border border-white/10">
            <div className="relative h-48 w-full">
              <Image src={preview} alt="Preview" fill className="object-cover" />
            </div>
          </div>
        )}
        <div>
          <button type="submit" className="rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:opacity-90">Create Event</button>
        </div>
      </form>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Organizer Dashboard</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e) => (
            <div key={e.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <div className="relative h-40 w-full">
                <Image src={e.image} alt={e.name} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="line-clamp-1 text-base font-semibold">{e.name}</h3>
                <p className="mt-1 text-sm text-gray-300">{e.date} · {e.venue}</p>
                <p className="mt-2 text-sm text-gray-300">₹{e.price}</p>
              </div>
            </div>
          ))}
          {events.length === 0 && (
            <p className="text-sm text-gray-400">No events yet. Create your first event above.</p>
          )}
        </div>
      </section>
    </div>
  );
}
