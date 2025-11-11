"use client";
import { motion } from "framer-motion";
import EventCard from "@/components/EventCard";
import { events, type Event } from "@/data/events";

// mock user interests
const userInterests = ["Concerts", "Comedy"];

export default function RecommendedEvents() {
  const recommended: Event[] = events.filter((e) => userInterests.includes(e.category)).slice(0, 4);

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Recommended for You</h2>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {recommended.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </motion.div>
    </section>
  );
}
