import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-charcoal">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl text-gold">NexBrief</p>
          <p className="mt-2 text-sm text-white/60">Discover movies, read reviews and find legal ways to watch.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Explore</p>
          <ul className="mt-2 space-y-1 text-sm text-white/65">
            <li>
              <Link className="hover:text-gold" to="/movies">
                Movies
              </Link>
            </li>
            <li>
              <Link className="hover:text-gold" to="/about">
                About Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Notice</p>
          <p className="mt-2 text-xs leading-relaxed text-white/50">
            NexBrief does not host films. Download buttons open the official provider's website.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} NexBrief. All rights reserved.
      </div>
    </footer>
  );
}
