import { Link } from 'react-router-dom';
import { DEMO_MOVIES, GENRES, type Movie } from '../lib/movies';
import MovieCard from '../components/MovieCard';

const byPopularity = [...DEMO_MOVIES].sort((a, b) => b.popularity - a.popularity);
const byYear = [...DEMO_MOVIES].sort((a, b) => b.year - a.year);
const byRating = [...DEMO_MOVIES].sort((a, b) => b.rating - a.rating);
const hero = byPopularity[0];

function Row({ title, movies }: { title: string; movies: Movie[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h2 className="mb-5 font-display text-2xl text-white">{title}</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {movies.slice(0, 4).map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section
        className="relative flex min-h-[70vh] items-end overflow-hidden"
        style={{ background: `linear-gradient(120deg, ${hero.accent} 0%, #0a0a0b 75%)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-32">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Featured this week</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-6xl">{hero.title}</h1>
          <p className="mt-4 max-w-xl text-white/80">{hero.synopsis}</p>
          <p className="mt-3 text-sm text-white/60">
            {hero.year} · {hero.genres.join(' · ')} · {hero.runtime} min
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/movies/${hero.id}`} className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold/90">
              View details
            </Link>
            <Link to="/movies" className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold">
              Browse all movies
            </Link>
          </div>
        </div>
      </section>

      <div id="trending">
        <Row title="Trending now" movies={byPopularity} />
      </div>
      <Row title="Latest releases" movies={byYear} />
      <Row title="Highest rated" movies={byRating} />

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="mb-5 font-display text-2xl">Browse by genre</h2>
        <div className="flex flex-wrap gap-2">
          {GENRES.map((g) => (
            <Link
              key={g}
              to={`/movies?genre=${encodeURIComponent(g)}`}
              className="rounded-full border border-white/15 bg-charcoal px-4 py-1.5 text-sm text-white/80 transition hover:border-gold hover:text-gold"
            >
              {g}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
