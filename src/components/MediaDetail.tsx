import Image from "next/image";
import Link from "next/link";
import { imageUrl, mediaHref, type MediaDetails } from "@/lib/tmdb";
import MediaCard from "./MediaCard";
import Trailer from "./Trailer";
import WatchProvidersSection from "./WatchProviders";

export default function MediaDetail({
  details,
  region = "CA",
}: {
  details: MediaDetails;
  region?: string;
}) {
  const backdrop = imageUrl(details.backdrop_path, "original");
  const poster = imageUrl(details.poster_path, "w500");
  const year = details.date ? details.date.slice(0, 4) : "";

  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        {backdrop ? (
          <Image src={backdrop} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
        ) : (
          <div className="-z-20 absolute inset-0 bg-[radial-gradient(55rem_26rem_at_20%_0%,rgba(251,191,36,0.18),transparent_60%),linear-gradient(180deg,#141419,#0a0a0c)]" />
        )}
        <div className="-z-10 absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/40 to-transparent" />

        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[220px_1fr]">
          <div className="relative aspect-[2/3] w-44 overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 shadow-2xl md:w-full">
            {poster ? (
              <Image src={poster} alt={`${details.title} poster`} fill sizes="220px" className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center p-4 text-center font-[family-name:var(--font-display)] text-3xl leading-tight text-zinc-300">
                {details.title}
              </div>
            )}
          </div>

          <div className="self-end">
            <Link href={details.media_type === "movie" ? "/movies" : "/tv"} className="font-mono text-xs tracking-[0.25em] text-amber-300 hover:underline">
              ← BACK TO {details.media_type === "movie" ? "MOVIES" : "TV SHOWS"}
            </Link>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl leading-[0.95] tracking-wide text-white sm:text-7xl">
              {details.title}
            </h1>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-sm text-zinc-300">
              <span className="text-amber-300">★ {details.vote_average.toFixed(1)} / 10</span>
              {year && <span>{year}</span>}
              {details.runtime && <span>{details.runtime}</span>}
            </p>
            {details.genres.length > 0 && (
              <p className="mt-4 flex flex-wrap gap-2">
                {details.genres.map((genre) => (
                  <span key={genre} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200">
                    {genre}
                  </span>
                ))}
              </p>
            )}
            <p className="mt-5 max-w-3xl leading-relaxed text-zinc-300">{details.overview}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#watch" className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-amber-300">
                ▶ Where to watch
              </a>
              <a href="#trailer" className="rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15">
                Watch trailer
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="trailer" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="mb-5 font-[family-name:var(--font-display)] text-3xl tracking-wide text-zinc-50">
          Official Trailer
        </h2>
        {details.trailerKey ? (
          <Trailer youtubeKey={details.trailerKey} title={details.title} />
        ) : (
          <p className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-8 text-center text-sm text-zinc-400">
            No YouTube trailer is available for this title
            {details.poster_path ? "." : " in demo mode — add your TMDB token to load real trailers."}
          </p>
        )}
      </section>

      <WatchProvidersSection details={details} region={region} />

      {details.cast.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
          <h2 className="mb-5 font-[family-name:var(--font-display)] text-3xl tracking-wide text-zinc-50">Top Cast</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {details.cast.map((person) => {
              const photo = imageUrl(person.profile_path, "w342");
              return (
                <li key={person.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
                  <div className="relative aspect-[3/4] bg-zinc-900">
                    {photo ? (
                      <Image src={photo} alt={person.name} fill sizes="200px" className="object-cover" />
                    ) : (
                      <span className="flex h-full items-center justify-center font-[family-name:var(--font-display)] text-4xl text-zinc-600">
                        {person.name.slice(0, 1)}
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-1 text-sm font-semibold text-zinc-100">{person.name}</p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">{person.character}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {details.similar.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <h2 className="mb-5 font-[family-name:var(--font-display)] text-3xl tracking-wide text-zinc-50">
            Next Stops Like This
          </h2>
          <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
            {details.similar.map((item, i) => (
              <MediaCard key={`${item.media_type}-${item.id}`} item={item} index={i} />
            ))}
          </div>
          <p className="mt-6">
            <Link href={mediaHref(details)} className="sr-only">
              {details.title}
            </Link>
          </p>
        </section>
      )}
    </main>
  );
}
