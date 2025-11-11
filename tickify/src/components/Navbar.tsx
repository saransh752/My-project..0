"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/organize", label: "Organize" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur supports-[backdrop-filter]:bg-black/40">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group inline-flex items-center gap-2 text-white">
          <span className="text-2xl">🎟️</span>
          <span className="text-xl font-semibold tracking-wide group-hover:text-purple-300 transition-colors">Tickify</span>
        </Link>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white md:hidden"
          aria-label="Toggle Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="transition-transform">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-purple-300 ${
                  pathname === l.href ? "text-purple-300" : "text-gray-200"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/organize" className="rounded-md border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-200 hover:bg-purple-500/20">Organize Event</Link>
          <Link href="/login" className="rounded-md border border-white/10 px-4 py-2 text-sm text-white hover:bg-white/10">Login</Link>
          <Link href="/register" className="rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90">Sign up</Link>
        </div>
      </nav>

      {open && (
        <div className="md:hidden">
          <div className="space-y-1 border-t border-white/10 bg-black/80 px-4 py-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-md px-3 py-2 text-sm transition-colors hover:bg-white/5 ${
                  pathname === l.href ? "text-purple-300" : "text-gray-200"
                }`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <Link href="/organize" className="flex-1 rounded-md border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-center text-sm text-purple-200 hover:bg-purple-500/20" onClick={() => setOpen(false)}>Organize Event</Link>
              <Link href="/login" className="flex-1 rounded-md border border-white/10 px-3 py-2 text-center text-sm text-white hover:bg-white/10">Login</Link>
              <Link href="/register" className="flex-1 rounded-md bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow hover:opacity-90">Sign up</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
