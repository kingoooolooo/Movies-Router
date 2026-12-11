import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatBytes, isLibraryAuthed, listLibraryItems } from "@/lib/library";

type Props = { params: Promise<{ file: string }> };

export const metadata: Metadata = {
  title: "Watch",
  robots: { index: false, follow: false },
};

async function WatchContent({ params }: Props) {
  const { file } = await params;
  const authed = await isLibraryAuthed();
  if (!authed) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-[family-name:var(--font-display)] text-5xl tracking-wide text-zinc-50">
          Library Locked
        </h1>
        <p className="mt-3 text-zinc-400">Unlock your private library to watch this file.</p>
        <Link href="/library" className="mt-6 inline-block rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-black hover:bg-amber-300">
          Go to My Library
        </Link>
      </main>
    );
  }

  const fileName = decodeURIComponent(file);
  const items = await listLibraryItems();
  const item = items.find((i) => i.fileName === fileName);
  if (!item) notFound();

  const encoded = encodeURIComponent(item.fileName);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link href="/library" className="font-mono text-xs tracking-[0.25em] text-amber-300 hover:underline">
        ← BACK TO MY LIBRARY
      </Link>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl capitalize leading-none tracking-wide text-zinc-50">
        {item.title}
      </h1>
      <p className="mt-3 font-mono text-sm text-zinc-400">
        {item.fileName} · {formatBytes(item.size)}
      </p>

      {item.playable ? (
        <video
          controls
          preload="metadata"
          src={`/api/library/stream/${encoded}`}
          className="mt-8 aspect-video w-full rounded-2xl border border-white/10 bg-black"
        >
          Your browser does not support HTML5 video.
        </video>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-8 text-center text-zinc-400">
          This format can&apos;t play in a browser. Use Download below and open it in a player like VLC.
        </p>
      )}

      <div className="mt-6">
        <a
          href={`/api/library/download/${encoded}`}
          className="inline-block rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-black hover:bg-amber-300"
        >
          ↓ Download this file
        </a>
      </div>
    </main>
  );
}

export default function WatchPage(props: Props) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 text-zinc-400">Loading player…</main>}>
      <WatchContent params={props.params} />
    </Suspense>
  );
}
