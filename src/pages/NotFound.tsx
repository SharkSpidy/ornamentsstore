import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 py-32 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-gold-deep)]">404</p>
      <h1 className="mt-5 font-[var(--font-display)] text-5xl text-[var(--color-charcoal)]">
        This piece isn't here.
      </h1>
      <p className="mt-4 text-[15px] text-[var(--color-charcoal-soft)]">
        The page you're looking for doesn't exist. Let's get you back to the collection.
      </p>
      <Link
        to="/"
        className="mt-9 inline-flex items-center bg-[var(--color-charcoal)] px-8 py-3.5 text-sm tracking-wide text-[var(--color-ivory)] transition-colors hover:bg-[var(--color-gold-deep)]"
      >
        Return Home
      </Link>
    </div>
  );
}
