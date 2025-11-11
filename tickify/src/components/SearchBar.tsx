"use client";
import { useEffect, useState } from "react";

type Props = {
  categories: string[];
  initialCategory?: string | "All";
  onChange: (v: { query: string; category: string | "All" }) => void;
};

export default function SearchBar({ categories, initialCategory = "All", onChange }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | "All">(initialCategory);

  useEffect(() => {
    onChange({ query, category });
  }, [query, category, onChange]);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or location"
        className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600"
      />
      <div className="col-span-1">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("All")}
            className={`rounded-full px-4 py-2 text-sm transition ${
              category === "All"
                ? "bg-purple-600/20 text-purple-200 shadow-[0_0_0_2px_rgba(168,85,247,0.4)] hover:shadow-[0_0_10px_2px_rgba(168,85,247,0.5)]"
                : "border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                category === c
                  ? "bg-purple-600/20 text-purple-200 shadow-[0_0_0_2px_rgba(168,85,247,0.4)] hover:shadow-[0_0_10px_2px_rgba(168,85,247,0.5)]"
                  : "border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
