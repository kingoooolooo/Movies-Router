import type { MediaItem } from "@/lib/tmdb";
import MediaCard from "./MediaCard";

export default function MediaRow({
  route,
  title,
  items,
}: {
  route: string;
  title: string;
  items: MediaItem[];
}) {
  if (!items.length) return null;
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-5 flex items-end gap-4">
        <span className="rounded-md border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.2em] text-amber-300">
          ROUTE {route}
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-zinc-50 sm:text-4xl">
          {title}
        </h2>
        <div className="mb-2 hidden flex-1 border-t border-dashed border-white/15 sm:block" />
      </div>
      <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
        {items.map((item, i) => (
          <MediaCard key={`${item.media_type}-${item.id}`} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
