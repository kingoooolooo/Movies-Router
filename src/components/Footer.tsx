import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl tracking-[0.08em] text-zinc-100">
            MOVIE&apos;S ROUTER
          </p>
          <p className="mt-1 max-w-md text-sm text-zinc-500">
            Find your next stop in cinema. Metadata and posters provided by TMDB.
            Trailers are official YouTube embeds.
          </p>
        </div>
        <nav className="flex gap-5 text-sm text-zinc-400">
          <Link href="/movies" className="hover:text-amber-300">Movies</Link>
          <Link href="/tv" className="hover:text-amber-300">TV Shows</Link>
          <Link href="/search" className="hover:text-amber-300">Search</Link>
        </nav>
      </div>
      <div className="border-t border-white/5 py-4 text-center font-mono text-[11px] tracking-widest text-zinc-600">
        THIS PRODUCT USES THE TMDB API BUT IS NOT ENDORSED BY TMDB
      </div>
    </footer>
  );
}
