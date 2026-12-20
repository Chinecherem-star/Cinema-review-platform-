import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { Movie } from '../lib/movies';

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xl">
      <div
        className="relative aspect-[2/3] overflow-hidden rounded-xl ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1 group-hover:ring-gold/60 group-hover:shadow-[0_12px_40px_-12px_rgba(212,175,55,0.45)]"
        style={{ background: `linear-gradient(160deg, ${movie.accent} 0%, #0a0a0b 100%)` }}
      >
        <div className="absolute inset-0 flex items-end p-4">
          <span className="font-display text-xl leading-tight text-white drop-shadow sm:text-2xl">{movie.title}</span>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="truncate text-sm font-semibold text-white">{movie.title}</h3>
        <p className="truncate text-xs text-white/60">
          {movie.year} · {movie.genres.join(', ')}
        </p>
        <p className="flex items-center gap-1 text-xs text-gold">
          <Star size={12} fill="currentColor" aria-hidden="true" />
          {movie.rating.toFixed(1)} <span className="text-white/40">NexBrief</span>
        </p>
      </div>
    </Link>
  );
}
