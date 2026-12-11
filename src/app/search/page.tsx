import type { Metadata } from "next";
import { Suspense } from "react";
import MediaCard from "@/components/MediaCard";
import { searchMedia } from "@/lib/tmdb";

export const metadata: Metadata = {
  title: "Search",
  description: "Search movies and TV shows on Movie's Router.",
};

type Props = { searchParams: Promise<{ q?: string }> };

async function Results({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim();

  if (!query) {
    return (
      <p className="mt-10 text-zinc-400">
        Type a movie or TV show name in the search box above to find your next stop.
      </p>
    );
  }

  const results = await searchMedia(query);

  return (
    <>
      <p className="mt-3 font-mono text-sm text-zinc-400">
        {results.length} result{results.length === 1 ? "" : "s"} for “{query}”
      </p>
      {results.length ? (
        <div className="mt-8 flex flex-wrap gap-x-4 gap-y-8">
          {results.map((item, i) => (
            <MediaCard key={`${item.media_type}-${item.id}`} item={item} index={i} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-8 text-center text-zinc-400">
          No stops found for “{query}”. Try another title.
        </p>
      )}
    </>
  );
}

export default function SearchPage(props: Props) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs tracking-[0.3em] text-amber-300">SEARCH THE NETWORK</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-6xl tracking-wide text-zinc-50">
        Search
      </h1>
      <Suspense fallback={<p className="mt-10 text-zinc-400">Searching…</p>}>
        <Results searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
