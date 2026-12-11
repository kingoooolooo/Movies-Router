import Image from "next/image";
import Link from "next/link";
import { imageUrl, mediaHref, type MediaItem } from "@/lib/tmdb";

const POSTER_HUES = [18, 42, 160, 200, 262, 330, 96, 12];

export default function MediaCard({ item, index = 0 }: { item: MediaItem; index?: number }) {
  const poster = imageUrl(item.poster_path, "w500");
  const hue = POSTER_HUES[item.id % POSTER_HUES.length];
  const year = item.date ? item.date.slice(0, 4) : "—";

  return (
    <Link
      href={mediaHref(item)}
      className="group w-40 shrink-0 snap-start sm:w-48"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
        {poster ? (
          <Image
            src={poster}
            alt={`${item.title} poster`}
            fill
            sizes="(max-width: 640px) 160px, 192px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full flex-col justify-between p-4"
            style={{
              background: `linear-gradient(160deg, hsl(${hue} 65% 32%), hsl(${(hue + 50) % 360} 70% 12%) 70%)`,
            }}
          >
            <span className="font-mono text-[10px] tracking-[0.25em] text-white/60">
              {item.media_type === "movie" ? "MOVIE" : "TV SHOW"}
            </span>
            <span className="font-[family-name:var(--font-display)] text-3xl leading-[0.95] tracking-wide text-white">
              {item.title}
            </span>
            <span className="font-mono text-[10px] text-white/50">DEMO POSTER · {index + 1}</span>
          </div>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300 backdrop-blur">
          ★ {item.vote_average ? item.vote_average.toFixed(1) : "NR"}
        </span>
      </div>
      <div className="mt-3">
        <h3 className="line-clamp-1 font-semibold text-zinc-100 transition group-hover:text-amber-300">
          {item.title}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-zinc-500">
          {year} · {item.media_type === "movie" ? "Movie" : "TV"}
        </p>
      </div>
    </Link>
  );
}
