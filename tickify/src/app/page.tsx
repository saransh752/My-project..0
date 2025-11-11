"use client";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import { events, categories, type Event } from "@/data/events";
import { resaleListings } from "@/data/resales";
import RecommendedEvents from "@/components/RecommendedEvents";
import { motion } from "framer-motion";

export default function Home() {
  const featured = events.slice(0, 8);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl"
          >
            Discover & Book Amazing Events Near You 🎟️
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-base text-gray-300 sm:text-lg"
          >
            Find concerts, sports, stand-up shows, and more — all in one place.
          </motion.p>
          <div className="mt-8">
            <motion.div whileHover={{ scale: 1.04 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <Link
                href="/events"
                className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-800/30 transition"
              >
                Get Tickets
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Browse by Category</h2>
        </div>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none]"><div className="hidden" />
          {categories.map((cat: string) => (
            <Link
              key={cat}
              href={{ pathname: "/events", query: { category: cat } }}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200 transition hover:bg-white/10"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Resale Tickets */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Resale Tickets</h2>
          <Link href="/resell" className="text-sm text-purple-300 hover:text-purple-200">List a ticket</Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {resaleListings.map((r) => (
            <div key={r.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <div className="relative h-40 w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.image} alt={r.eventName} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <div className="mb-1">
                  <span className="rounded-full border border-purple-400/30 bg-purple-400/10 px-2 py-0.5 text-xs text-purple-200">Resale</span>
                </div>
                <h3 className="line-clamp-1 text-base font-semibold">{r.eventName}</h3>
                <p className="mt-1 text-sm text-gray-300">{r.date}</p>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-gray-400 line-through">₹{r.originalPrice}</span>
                  <span className="text-white">₹{r.resellPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <RecommendedEvents />

      {/* Featured Events */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured Events</h2>
          <Link href="/events" className="text-sm text-purple-300 hover:text-purple-200">
            View all
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((e: Event) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
