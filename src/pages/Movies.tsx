import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Notice from '../components/Notice';
import { genresOf, useMovies } from '../lib/movies';
import { isSupabaseConfigured } from '../lib/supabase';

const SORTS: Record<string, string> = {
  popular: 'Most popular',
  rating: 'Highest rated',
  newest: 'Newest releases',
};

export default function Movies() {
  const [params, setParams] = useSearchParams();
  const { movies, loading, error } = useMovies();

  const q = (params.get('q') ?? '').trim();
  const genre = params.get('genre') ?? '';
  const sort = params.get('sort') ?? 'popular';

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  }

  if (loading) return <Notice text="Loading titles…" />;
  if (error) return <Notice text={`Could not load titles: ${error}`} />;
  if (!isSupabaseConfigured) return <Notice text="The catalogue is not connected yet." />;
  if (movies.length === 0) return <Notice text="No titles have been published yet." />;

  const needle = q.toLowerCase();
  const results = movies
    .filter(
      (m) =>
        (!genre || m.genres.includes(genre)) &&
        (!needle ||
          m.title.toLowerCase().includes(needle) ||
          (m.director ?? '').toLowerCase().includes(needle)),
    )
    .sort((a, b) => {
      if (sort === 'rating') return (b.rating ?? 0) - (a.rating ?? 0);
      if (sort === 'newest') return (b.year ?? 0) - (a.year ?? 0);
      return b.popularity - a.popularity;
    });
  const genres = genresOf(movies);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-3xl text-gold">Discover movies</h1>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <input
          value={q}
          onChange={(e) => update('q', e.target.value)}
          placeholder="Search by title or director"
          aria-label="Search movies"
          className="rounded-lg border border-white/15 bg-charcoal px-4 py-2.5 text-sm placeholder:text-white/40 focus:border-gold focus:outline-none"
        />
        <select
          value={genre}
          onChange={(e) => update('genre', e.target.value)}
          aria-label="Filter by genre"
          className="rounded-lg border border-white/15 bg-charcoal px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
        >
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => update('sort', e.target.value)}
          aria-label="Sort movies"
          className="rounded-lg border border-white/15 bg-charcoal px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
        >
          {Object.entries(SORTS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-6 text-sm text-white/50">
        {results.length} {results.length === 1 ? 'title' : 'titles'}
      </p>

      {results.length === 0 ? (
        <p className="mt-10 text-white/60">No movies match these filters. Try a different search or genre.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </section>
  );
}
