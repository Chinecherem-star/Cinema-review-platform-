import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Notice from '../components/Notice';
import { genresOf, useMovies, type Movie } from '../lib/movies';
import { isSupabaseConfigured } from '../lib/supabase';

function Row({ title, movies }: { title: string; movies: Movie[] }) {
  if (movies.length === 0) return null;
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
  const { movies, loading, error } = useMovies();

  if (loading) return <Notice text="Loading titles…" />;
  if (error) return <Notice text={`Could not load titles: ${error}`} />;
  if (!isSupabaseConfigured) {
    return <Notice text="The catalogue is not connected yet. Titles will appear here once the database is set up." />;
  }
  if (movies.length === 0) return <Notice text="No titles have been published yet." />;

  const featured = movies.find((m) => m.is_featured) ?? movies[0];
  const byPopularity = [...movies].sort((a, b) => b.popularity - a.popularity);
  const byYear = movies.filter((m) => m.year !== null).sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  const byRating = movies.filter((m) => m.rating !== null).sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  const genres = genresOf(movies);
  const heroMeta = [featured.year, featured.runtime ? `${featured.runtime} min` : null, ...featured.genres]
    .filter(Boolean)
    .join(' · ');

  return (
    <>
      <section
        className="relative flex min-h-[70vh] items-end overflow-hidden"
        style={
          featured.backdrop_url
            ? { backgroundImage: `url("${featured.backdrop_url}")`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : { background: `linear-gradient(120deg, ${featured.accent} 0%, #0a0a0b 75%)` }
        }
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-32">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Featured this week</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-6xl">{featured.title}</h1>
          {featured.synopsis && <p className="mt-4 max-w-xl text-white/80">{featured.synopsis}</p>}
          {heroMeta && <p className="mt-3 text-sm text-white/60">{heroMeta}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/movies/${featured.slug}`}
              className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold/90"
            >
              View details
            </Link>
            <Link
              to="/movies"
              className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
            >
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

      {genres.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10">
          <h2 className="mb-5 font-display text-2xl">Browse by genre</h2>
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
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
      )}
    </>
  );
}
