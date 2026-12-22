import { Link, useParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Notice from '../components/Notice';
import { useMovies } from '../lib/movies';
import { isSupabaseConfigured } from '../lib/supabase';
import NotFound from './NotFound';

export default function MovieDetail() {
  const { slug } = useParams();
  const { movies, loading, error } = useMovies();

  if (loading) return <Notice text="Loading title…" />;
  if (error) return <Notice text={`Could not load this title: ${error}`} />;
  if (!isSupabaseConfigured) return <Notice text="The catalogue is not connected yet." />;

  const movie = movies.find((m) => m.slug === slug);
  if (!movie) return <NotFound />;

  const related = movies
    .filter((m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g)))
    .slice(0, 4);
  const meta = [movie.year, movie.runtime ? `${movie.runtime} min` : null, movie.language, movie.country]
    .filter(Boolean)
    .join(' · ');

  return (
    <>
      <section
        className="relative overflow-hidden"
        style={
          movie.backdrop_url
            ? { backgroundImage: `url("${movie.backdrop_url}")`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : { background: `linear-gradient(120deg, ${movie.accent} 0%, #0a0a0b 80%)` }
        }
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-16 md:grid-cols-[220px_1fr]">
          <div
            className="mx-auto aspect-[2/3] w-44 overflow-hidden rounded-xl ring-1 ring-white/20 md:w-full"
            style={movie.poster_url ? undefined : { background: `linear-gradient(160deg, ${movie.accent}, #0a0a0b)` }}
          >
            {movie.poster_url ? (
              <img src={movie.poster_url} alt={`${movie.title} poster`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-end p-4">
                <span className="font-display text-xl leading-tight">{movie.title}</span>
              </div>
            )}
          </div>
          <div>
            {movie.genres.length > 0 && (
              <p className="text-xs uppercase tracking-[0.25em] text-gold">{movie.genres.join(' · ')}</p>
            )}
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">{movie.title}</h1>
            {meta && <p className="mt-3 text-sm text-white/60">{meta}</p>}
            {movie.synopsis && <p className="mt-6 max-w-2xl leading-relaxed text-white/85">{movie.synopsis}</p>}
            <dl className="mt-6 grid max-w-md grid-cols-2 gap-4 text-sm">
              {movie.director && (
                <div>
                  <dt className="text-white/50">Director</dt>
                  <dd>{movie.director}</dd>
                </div>
              )}
              {movie.rating !== null && (
                <div>
                  <dt className="text-white/50">NexBrief rating</dt>
                  <dd className="text-gold">{movie.rating.toFixed(1)} / 10</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        <section>
          <h2 className="font-display text-2xl">Official download</h2>
          {movie.download_url ? (
            <div className="mt-3 space-y-3">
              <a
                href={movie.download_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold/90"
              >
                Download from {movie.download_provider ?? 'the official site'}
              </a>
              <p className="text-xs text-white/50">
                You will leave NexBrief and go to the official provider's website.
              </p>
            </div>
          ) : (
            <p className="mt-3 rounded-lg border border-white/10 bg-charcoal p-4 text-sm text-white/60">
              No official download link has been added for this title yet.
            </p>
          )}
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

        <Link to="/movies" className="inline-block text-sm text-gold hover:underline">
          ← Back to all movies
        </Link>
      </div>
    </>
  );
}
