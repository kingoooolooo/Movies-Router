"use client";

import { useState } from "react";

export default function Trailer({ youtubeKey, title }: { youtubeKey: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (!playing) {
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        className="group flex aspect-video w-full items-center justify-center rounded-2xl border border-white/10 bg-[radial-gradient(40rem_18rem_at_50%_0%,rgba(251,191,36,0.16),transparent),#121216] text-left transition hover:border-amber-400/50"
      >
        <span className="text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-2xl text-black transition group-hover:scale-110">
            ▶
          </span>
          <span className="mt-4 block font-semibold text-zinc-100">Play official trailer</span>
          <span className="mt-1 block font-mono text-xs text-zinc-500">{title} · YouTube</span>
        </span>
      </button>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeKey}?autoplay=1&rel=0`}
        title={`${title} trailer`}
        className="h-full w-full"
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
