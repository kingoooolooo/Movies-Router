import Image from "next/image";
import Link from "next/link";
import { imageUrl, mediaHref, type MediaItem } from "@/lib/tmdb";

export default function Hero({ item }: { item: MediaItem }) {
  const backdrop = imageUrl(item.backdrop_path, "original");
  const year = item.date ? item.date.slice(0, 4) : "";

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      {backdrop ? (
        <Image
          src={backdrop}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover opacity-50"
        />
      ) : (
        <div className="-z-20 absolute inset-0 bg-[radial-gradient(60rem_30rem_at_15%_0%,rgba(251,191,36,0.22),transparent_60%),radial-gradient(50rem_26rem_at_90%_20%,rgba(14,116,144,0.28),transparent_60%),linear-gradient(180deg,#141419,#0a0a0c)]" />
      )}
      <div className="-z-10 absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-black/30" />

      <div className="mx-auto flex min-h-[520px] max-w-7xl flex-col justify-end px-4 py-16 sm:px-6">
        <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-amber-300">
          <span className="h-px w-10 bg-amber-400" />
          NOW BOARDING · FEATURED {item.media_type === "movie" ? "FILM" : "SERIES"}
        </p>
        <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-6xl leading-[0.9] tracking-wide text-white sm:text-8xl">
          {item.title}
        </h1>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-zinc-300">
          <span className="text-amber-300">★ {item.vote_average.toFixed(1)}</span>
          {year && <span>{year}</span>}
          <span>{item.media_type === "movie" ? "Movie" : "TV Show"}</span>
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {item.overview}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={mediaHref(item)}
            className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-300"
          >
            ▶ View route & trailer
          </Link>
          <Link
            href="/movies"
            className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            Browse all movies
          </Link>
        </div>
      </div>
    </section>
  );
}
