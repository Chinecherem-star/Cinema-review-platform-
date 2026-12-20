import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-6xl text-gold">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page is not on the reel</h1>
      <p className="mt-2 text-white/60">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink hover:bg-gold/90">
        Back to home
      </Link>
    </section>
  );
}
