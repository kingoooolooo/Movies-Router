import type { Metadata } from "next";
import MediaCard from "@/components/MediaCard";
import { getPopularMovies, getTopRatedMovies } from "@/lib/tmdb";

export const metadata: Metadata = {
  title: "Movies",
  description: "Browse popular and top rated movies on Movie's Router.",
};

export default async function MoviesPage() {
  const [popular, topRated] = await Promise.all([getPopularMovies(), getTopRatedMovies()]);
  const seen = new Set<number>();
  const movies = [...popular, ...topRated].filter((m) =>
    seen.has(m.id) ? false : (seen.add(m.id), true),
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs tracking-[0.3em] text-amber-300">ROUTE 02 · ALL STOPS</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-6xl tracking-wide text-zinc-50">
        Movies
      </h1>
      <div className="mt-10 flex flex-wrap gap-x-4 gap-y-8">
        {movies.map((movie, i) => (
          <MediaCard key={movie.id} item={movie} index={i} />
        ))}
      </div>
    </main>
  );
}
