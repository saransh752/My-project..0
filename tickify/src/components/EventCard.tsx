"use client";
import Image from "next/image";
import Link from "next/link";
import type { Event } from "@/data/events";
import { motion } from "framer-motion";

export default function EventCard({ event }: { event: Event }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur transition hover:border-white/20 hover:shadow-xl hover:shadow-purple-900/20"
    >
      <div className="relative h-44 w-full">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-white">{event.title}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-gray-300">{event.date} · {event.location}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-gray-300">₹{event.price}</span>
          <div className="flex items-center gap-2">
            <Link
              href={`/events/${event.id}`}
              className="rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
            >
              Book Now
            </Link>
            <Link
              href={{ pathname: "/resell", query: { name: event.title, price: event.price, date: event.date, image: event.image } }}
              className="rounded-md border border-purple-400/30 bg-purple-400/10 px-3 py-1.5 text-xs font-medium text-purple-200 hover:bg-purple-400/20"
            >
              Resell Ticket
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
