export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/70 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm">© 2025 Tickify — All Rights Reserved</p>
          <nav className="flex flex-wrap items-center gap-4 text-sm">
            <a href="#" className="hover:text-white">About</a>
            <a href="#" className="hover:text-white">Contact</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
