"use client";
import { useMemo, useState } from "react";
import EventCard from "@/components/EventCard";
import { events as allEvents, categories } from "@/data/events";
import SearchBar from "@/components/SearchBar";
import { motion } from "framer-motion";

export default function EventsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | "All">("All");
  const [date, setDate] = useState("");

  const events = useMemo(() => {
    return allEvents.filter((e) => {
      const matchesQuery = [e.title, e.location, e.category]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === "All" || e.category === category;
      const matchesDate = !date || e.date === date;
      return matchesQuery && matchesCategory && matchesDate;
    });
  }, [query, category, date]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">All Events</h1>

      {/* Filters */}
      <div className="mt-6 space-y-3">
        <SearchBar
          categories={categories}
          onChange={({ query, category }) => {
            setQuery(query);
            setCategory(category);
          }}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
        />
      </div>

      {/* Grid */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {events.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </motion.div>
    </div>
  );
}
