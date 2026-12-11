import type { Metadata } from "next";
import MediaCard from "@/components/MediaCard";
import { getPopularTv } from "@/lib/tmdb";

export const metadata: Metadata = {
  title: "TV Shows",
  description: "Browse popular TV shows on Movie's Router.",
};

export default async function TvPage() {
  const shows = await getPopularTv();

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs tracking-[0.3em] text-amber-300">ROUTE 03 · ALL STOPS</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-6xl tracking-wide text-zinc-50">
        TV Shows
      </h1>
      <div className="mt-10 flex flex-wrap gap-x-4 gap-y-8">
        {shows.map((show, i) => (
          <MediaCard key={show.id} item={show} index={i} />
        ))}
      </div>
    </main>
  );
}
