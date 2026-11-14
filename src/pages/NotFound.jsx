import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

function NotFound() {
  usePageMeta(
    "Page Not Found — Mokshaa Yoga",
    "The page you're looking for doesn't exist. Return to the Mokshaa Yoga homepage."
  );

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-mokshaa-ivory px-8 text-center">
      <div>
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-mokshaa-charcoal/60">
          404
        </p>

        <h1 className="mb-4 font-mokshaa-serif text-4xl md:text-5xl">
          This path{" "}
          <span className="italic">doesn't exist.</span>
        </h1>

        <p className="mb-8 text-mokshaa-charcoal/70">
          Let's guide you back to solid ground.
        </p>

        <Link
          to="/"
          className="inline-block rounded-full bg-mokshaa-green px-6 py-3 text-sm font-medium text-mokshaa-charcoal transition-transform duration-300 hover:-translate-y-0.5"
        >
          Back to Home →
        </Link>
      </div>
    </main>
  );
}

export default NotFound;