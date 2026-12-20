import { Link, useParams } from 'react-router-dom';
import { DEMO_MOVIES, findMovie } from '../lib/movies';
import MovieCard from '../components/MovieCard';
import NotFound from './NotFound';

export default function MovieDetail() {
  const { id } = useParams();
  const movie = findMovie(id);
  if (!movie) return <NotFound />;

  const related = DEMO_MOVIES.filter(
    (m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g)),
  ).slice(0, 4);

  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{ background: `linear-gradient(120deg, ${movie.accent} 0%, #0a0a0b 80%)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-16 md:grid-cols-[220px_1fr]">
          <div className="mx-auto aspect-[2/3] w-44 rounded-xl ring-1 ring-white/20 md:w-full" style={{ background: `linear-gradient(160deg, ${movie.accent}, #0a0a0b)` }}>
            <div className="flex h-full items-end p-4">
              <span className="font-display text-xl leading-tight">{movie.title}</span>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">{movie.genres.join(' · ')}</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">{movie.title}</h1>
            <p className="mt-3 text-sm text-white/60">
              {movie.year} · {movie.runtime} min · {movie.language} · {movie.country}
            </p>
            <p className="mt-6 max-w-2xl leading-relaxed text-white/85">{movie.synopsis}</p>
            <dl className="mt-6 grid max-w-md grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-white/50">Director</dt>
                <dd>{movie.director}</dd>
              </div>
              <div>
                <dt className="text-white/50">NexBrief rating</dt>
                <dd className="text-gold">{movie.rating.toFixed(1)} / 10</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        <section>
          <h2 className="font-display text-2xl">Where to watch</h2>
          <p className="mt-3 rounded-lg border border-white/10 bg-charcoal p-4 text-sm text-white/60">
            No authorised streaming or download providers have been added for this title yet. Verified providers will appear here.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Reviews</h2>
          <p className="mt-3 rounded-lg border border-white/10 bg-charcoal p-4 text-sm text-white/60">
            Reviews and ratings open in a later phase, once accounts are connected.
          </p>
        </section>

        {related.length > 0 && (
          <section>
            <h2 className="mb-5 font-display text-2xl">More like this</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {related.map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </section>
        )}

        <Link to="/movies" className="inline-block text-sm text-gold hover:underline">← Back to all movies</Link>
      </div>
    </>
  );
}
