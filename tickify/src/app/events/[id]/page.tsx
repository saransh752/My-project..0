import Image from "next/image";
import Link from "next/link";
import { events } from "@/data/events";

export default function EventDetail({ params }: { params: { id: string } }) {
  const event = events.find((e) => e.id === params.id);
  if (!event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-gray-300">Event not found.</p>
        <Link href="/events" className="mt-4 inline-block text-purple-300 hover:text-purple-200">← Back to events</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative h-64 w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 md:h-full">
          <Image src={event.image} alt={event.title} fill className="object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{event.title}</h1>
          <p className="mt-3 text-gray-300">{event.description}</p>
          <div className="mt-5 space-y-2 text-sm text-gray-300">
            <p>
              <span className="text-white">Date:</span> {event.date} {event.time}
            </p>
            <p>
              <span className="text-white">Venue:</span> {event.location}
            </p>
            <p>
              <span className="text-white">Category:</span> {event.category}
            </p>
            <p>
              <span className="text-white">Price:</span> ₹{event.price}
            </p>
          </div>
          <div className="mt-6 flex gap-3">
            <button className="rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2 text-sm font-semibold text-white hover:opacity-90">
              Book Ticket
            </button>
            <Link href="/events" className="rounded-md border border-white/10 px-5 py-2 text-sm text-white hover:bg-white/10">
              Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
