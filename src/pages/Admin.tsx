import { useEffect, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import Notice from '../components/Notice';
import { listMovies, type Movie } from '../lib/movies';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

// Access is enforced by the database (Row Level Security). The checks below only
// decide what to show; a non-admin who bypasses them still cannot change any data.

type FormState = {
  id: string | null;
  title: string;
  slug: string;
  year: string;
  runtime: string;
  language: string;
  country: string;
  director: string;
  synopsis: string;
  genres: string;
  poster_url: string;
  backdrop_url: string;
  accent: string;
  rating: string;
  popularity: string;
  is_featured: boolean;
  download_url: string;
  download_provider: string;
};

const EMPTY_FORM: FormState = {
  id: null,
  title: '',
  slug: '',
  year: '',
  runtime: '',
  language: '',
  country: '',
  director: '',
  synopsis: '',
  genres: '',
  poster_url: '',
  backdrop_url: '',
  accent: '#1f3a5f',
  rating: '',
  popularity: '0',
  is_featured: false,
  download_url: '',
  download_provider: '',
};

const TEXT_FIELDS: { key: keyof FormState; label: string; type?: string; wide?: boolean }[] = [
  { key: 'title', label: 'Title' },
  { key: 'slug', label: 'Web address slug (leave blank to create from the title)' },
  { key: 'year', label: 'Release year', type: 'number' },
  { key: 'runtime', label: 'Runtime (minutes)', type: 'number' },
  { key: 'language', label: 'Language' },
  { key: 'country', label: 'Country of origin' },
  { key: 'director', label: 'Director' },
  { key: 'genres', label: 'Genres (comma separated, e.g. Drama, Thriller)', wide: true },
  { key: 'rating', label: 'NexBrief rating (0 to 10)', type: 'number' },
  { key: 'popularity', label: 'Popularity score (higher appears first)', type: 'number' },
  { key: 'accent', label: 'Accent colour (hex, e.g. #1f3a5f)' },
  { key: 'poster_url', label: 'Poster image URL', wide: true },
  { key: 'backdrop_url', label: 'Backdrop image URL', wide: true },
  { key: 'download_provider', label: 'Official provider name (e.g. Netflix, YouTube Movies)' },
  { key: 'download_url', label: 'Official watch or download link (must start with https://)', wide: true },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toNumber(s: string): number | null {
  if (s.trim() === '') return null;
  const n = Number(s);
  return Number.isNaN(n) ? null : n;
}

function toText(s: string): string | null {
  return s.trim() || null;
}

function toForm(m: Movie): FormState {
  return {
    id: m.id,
    title: m.title,
    slug: m.slug,
    year: m.year?.toString() ?? '',
    runtime: m.runtime?.toString() ?? '',
    language: m.language ?? '',
    country: m.country ?? '',
    director: m.director ?? '',
    synopsis: m.synopsis ?? '',
    genres: m.genres.join(', '),
    poster_url: m.poster_url ?? '',
    backdrop_url: m.backdrop_url ?? '',
    accent: m.accent,
    rating: m.rating?.toString() ?? '',
    popularity: m.popularity.toString(),
    is_featured: m.is_featured,
    download_url: m.download_url ?? '',
    download_provider: m.download_provider ?? '',
  };
}

type BuildResult = { ok: true; payload: Record<string, unknown> } | { ok: false; error: string };

function buildPayload(f: FormState): BuildResult {
  if (!f.title.trim()) return { ok: false, error: 'Please enter a title.' };

  const slug = (f.slug.trim() || slugify(f.title)).toLowerCase();
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    return { ok: false, error: 'The web address can only contain lowercase letters, numbers and hyphens.' };
  }

  const rating = toNumber(f.rating);
  if (rating !== null && (rating < 0 || rating > 10)) {
    return { ok: false, error: 'Rating must be between 0 and 10.' };
  }

  const downloadUrl = f.download_url.trim();
  if (downloadUrl && !downloadUrl.startsWith('https://')) {
    return { ok: false, error: 'The official link must start with https://' };
  }

  return {
    ok: true,
    payload: {
      slug,
      title: f.title.trim(),
      year: toNumber(f.year),
      runtime: toNumber(f.runtime),
      language: toText(f.language),
      country: toText(f.country),
      director: toText(f.director),
      synopsis: toText(f.synopsis),
      genres: f.genres.split(',').map((g) => g.trim()).filter(Boolean),
      poster_url: toText(f.poster_url),
      backdrop_url: toText(f.backdrop_url),
      accent: f.accent.trim() || '#1f3a5f',
      rating,
      popularity: toNumber(f.popularity) ?? 0,
      is_featured: f.is_featured,
      download_url: toText(downloadUrl),
      download_provider: toText(f.download_provider),
    },
  };
}

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (err) setError(err.message);
  }

  return (
    <section className="mx-auto max-w-sm px-4 py-16">
      <h1 className="font-display text-3xl text-gold">Admin sign in</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-lg border border-white/15 bg-charcoal px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded-lg border border-white/15 bg-charcoal px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
        />
        {error && <p className="text-sm text-ember">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink disabled:opacity-50"
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </section>
  );
}

function Dashboard() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function reload() {
    setLoading(true);
    try {
      setMovies(await listMovies());
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void reload();
  }, []);

  function update(key: keyof FormState, value: string | boolean) {
    setForm((f) => (f ? ({ ...f, [key]: value } as FormState) : f));
  }

  function openNew() {
    setMessage(null);
    setError(null);
    setForm({ ...EMPTY_FORM });
  }

  function openEdit(m: Movie) {
    setMessage(null);
    setError(null);
    setForm(toForm(m));
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!supabase || !form) return;

    const built = buildPayload(form);
    if (!built.ok) {
      setError(built.error);
      return;
    }

    setSaving(true);
    setError(null);
    setMessage(null);
    const result = form.id
      ? await supabase.from('movies').update(built.payload).eq('id', form.id)
      : await supabase.from('movies').insert(built.payload);
    setSaving(false);

    if (result.error) {
      setError(result.error.message);
      return;
    }
    setMessage(form.id ? 'Title updated.' : 'Title added.');
    setForm(null);
    void reload();
  }

  async function remove(m: Movie) {
    if (!supabase) return;
    if (!window.confirm(`Delete "${m.title}"? This cannot be undone.`)) return;
    const { error: err } = await supabase.from('movies').delete().eq('id', m.id);
    if (err) {
      setError(err.message);
      return;
    }
    setMessage('Title deleted.');
    void reload();
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-gold">Admin dashboard</h1>
          <p className="mt-1 text-sm text-white/50">{movies.length} titles in the catalogue</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={openNew}
            className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-ink"
          >
            Add title
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            className="rounded-full border border-white/20 px-5 py-2 text-sm text-white/80"
          >
            Sign out
          </button>
        </div>
      </div>

      {message && <p className="mt-4 text-sm text-gold">{message}</p>}
      {error && <p className="mt-4 text-sm text-ember">{error}</p>}

      {form && (
        <form
          onSubmit={save}
          className="mt-8 grid gap-4 rounded-xl border border-white/10 bg-charcoal p-5 sm:grid-cols-2"
        >
          <h2 className="font-display text-xl sm:col-span-2">{form.id ? 'Edit title' : 'New title'}</h2>

          {TEXT_FIELDS.map(({ key, label, type, wide }) => (
            <label
              key={key}
              className={`flex flex-col gap-1 text-sm text-white/80 ${wide ? 'sm:col-span-2' : ''}`}
            >
              {label}
              <input
                type={type ?? 'text'}
                step={type === 'number' ? 'any' : undefined}
                value={String(form[key] ?? '')}
                onChange={(e) => update(key, e.target.value)}
                className="rounded-lg border border-white/15 bg-ink px-3 py-2 text-white focus:border-gold focus:outline-none"
              />
            </label>
          ))}

          <label className="flex flex-col gap-1 text-sm text-white/80 sm:col-span-2">
            Synopsis
            <textarea
              rows={4}
              value={form.synopsis}
              onChange={(e) => update('synopsis', e.target.value)}
              className="rounded-lg border border-white/15 bg-ink px-3 py-2 text-white focus:border-gold focus:outline-none"
            />
          </label>

          <label className="flex items-center gap-2 text-sm text-white/80 sm:col-span-2">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => update('is_featured', e.target.checked)}
              className="h-4 w-4 accent-yellow-500"
            />
            Feature on the homepage hero
          </label>

          <div className="flex gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => setForm(null)}
              className="rounded-full border border-white/20 px-6 py-2.5 text-sm text-white/80"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-10">
        {loading ? (
          <p className="text-white/60">Loading…</p>
        ) : movies.length === 0 ? (
          <p className="text-white/60">No titles yet. Use Add title to create the first one.</p>
        ) : (
          <ul className="divide-y divide-white/10 rounded-xl border border-white/10">
            {movies.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{m.title}</p>
                  <p className="text-xs text-white/50">
                    {[
                      m.year,
                      m.is_featured ? 'Featured' : null,
                      m.download_url ? 'Official link set' : 'No official link',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(m)}
                    className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/80"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void remove(m)}
                    className="rounded-full border border-ember/60 px-4 py-1.5 text-sm text-ember"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      return;
    }
    const client = supabase;
    let active = true;

    async function resolve(next: Session | null) {
      if (!active) return;
      setSession(next);
      if (!next) {
        setIsAdmin(false);
        setChecking(false);
        return;
      }
      const { data } = await client
        .from('admin_roles')
        .select('user_id')
        .eq('user_id', next.user.id)
        .maybeSingle();
      if (!active) return;
      setIsAdmin(Boolean(data));
      setChecking(false);
    }

    client.auth.getSession().then(({ data }) => resolve(data.session));
    const { data: sub } = client.auth.onAuthStateChange((_event, next) => {
      void resolve(next);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  if (!isSupabaseConfigured || !supabase) {
    return <Notice text="The admin area is unavailable until Supabase is connected." />;
  }
  if (checking) return <Notice text="Checking access…" />;
  if (!session) return <SignIn />;
  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-sm px-4 py-16 text-center">
        <p className="text-white/70">This account does not have admin access.</p>
        <button
          type="button"
          onClick={() => void supabase?.auth.signOut()}
          className="mt-6 rounded-full border border-white/20 px-6 py-2 text-sm text-white/80"
        >
          Sign out
        </button>
      </section>
    );
  }
  return <Dashboard />;
}
