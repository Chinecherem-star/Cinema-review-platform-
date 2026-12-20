import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/movies', label: 'Movies', end: true },
  { to: '/movies?sort=popular', label: 'Trending', end: false },
  { to: '/about', label: 'About Us', end: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function submit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/movies?q=${encodeURIComponent(q)}` : '/movies');
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link to="/" className="font-display text-2xl tracking-wide text-gold">
          NexBrief
        </Link>

        <nav className="ml-6 hidden items-center gap-5 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `text-sm transition hover:text-gold ${isActive ? 'text-gold' : 'text-white/75'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={submit} className="ml-auto hidden w-64 items-center gap-2 rounded-full border border-white/15 bg-charcoal px-3 py-1.5 md:flex" role="search">
          <Search size={16} className="text-white/50" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies or directors"
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
            aria-label="Search movies"
          />
        </form>

        <button
          type="button"
          className="ml-auto rounded-md p-2 text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-charcoal px-4 pb-5 pt-4 md:hidden">
          <form onSubmit={submit} className="mb-4 flex items-center gap-2 rounded-full border border-white/15 bg-ink px-3 py-2" role="search">
            <Search size={16} className="text-white/50" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies or directors"
              className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              aria-label="Search movies"
            />
          </form>
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <NavLink to={l.to} end={l.end} onClick={() => setOpen(false)} className="block text-base text-white/85 hover:text-gold">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
