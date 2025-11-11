"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";

export default function ResellPage() {
  const sp = useSearchParams();
  const prefill = useMemo(() => ({
    eventName: sp.get("name") || "",
    originalPrice: sp.get("price") ? Number(sp.get("price")) : undefined,
    date: sp.get("date") || "",
    image: sp.get("image") || "",
  }), [sp]);

  const [eventName, setEventName] = useState(prefill.eventName);
  const [originalPrice, setOriginalPrice] = useState<number | "">(prefill.originalPrice ?? "");
  const [resellPrice, setResellPrice] = useState<number | "">("");
  const [date, setDate] = useState(prefill.date);
  const [image, setImage] = useState(prefill.image);
  const [preview, setPreview] = useState(prefill.image);
  const [submitted, setSubmitted] = useState(false);

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setImage(url);
    setPreview(url);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Placeholder submit. Ready to integrate with backend later.
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Resell Your Ticket</h1>
      <p className="mt-2 text-sm text-gray-300">List a ticket you own for other users to buy.</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <div>
          <label className="block text-sm text-gray-300">Event Name</label>
          <input
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
            required
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm text-gray-300">Original Price (₹)</label>
            <input
              type="number"
              value={originalPrice === "" ? "" : originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value === "" ? "" : Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Resell Price (₹)</label>
            <input
              type="number"
              value={resellPrice === "" ? "" : resellPrice}
              onChange={(e) => setResellPrice(e.target.value === "" ? "" : Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm text-gray-300">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300">Image Upload</label>
            <input
              type="file"
              accept="image/*"
              onChange={onFile}
              className="mt-1 w-full text-sm text-gray-200"
            />
          </div>
        </div>

        {preview && (
          <div className="mt-2 overflow-hidden rounded-lg border border-white/10">
            <div className="relative h-48 w-full">
              <Image src={preview} alt="Preview" fill className="object-cover" />
            </div>
          </div>
        )}

        <button type="submit" className="rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:opacity-90">
          List for Resale
        </button>

        {submitted && (
          <p className="text-sm text-green-300">Ticket listed! (Mock) This will appear in the Resale Tickets section.</p>
        )}
      </form>
    </div>
  );
}
