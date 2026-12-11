import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { formatBytes, isLibraryAuthed, listLibraryItems } from "@/lib/library";

export const metadata: Metadata = {
  title: "My Library",
  description: "Your private library — watch and download your own video files.",
  robots: { index: false, follow: false },
};

function LoginForm({ error }: { error?: boolean }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8">
      <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-zinc-50">
        Private Library
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        Enter your library password to watch or download your own files.
      </p>
      {error && <p className="mt-3 text-sm font-medium text-red-300">Wrong password. Try again.</p>}
      <form action="/api/library/login" method="post" className="mt-5 flex gap-2">
        <label htmlFor="library-password" className="sr-only">Library password</label>
        <input
          id="library-password"
          name="password"
          type="password"
          required
          className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-zinc-100 outline-none focus:border-amber-400/60"
          placeholder="Password"
        />
        <button type="submit" className="rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-black hover:bg-amber-300">
          Unlock
        </button>
      </form>
    </div>
  );
}

type Props = { searchParams: Promise<{ error?: string; upload?: string }> };

async function LibraryContent({ searchParams }: Props) {
  const { error, upload } = await searchParams;
  const authed = await isLibraryAuthed();

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs tracking-[0.3em] text-amber-300">PRIVATE · YOUR FILES ONLY</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-[family-name:var(--font-display)] text-6xl tracking-wide text-zinc-50">
          My Library
        </h1>
        {authed && process.env.LIBRARY_PASSWORD && (
          <form action="/api/library/logout" method="post">
            <button type="submit" className="rounded-full border border-white/20 px-4 py-2 text-sm text-zinc-300 hover:bg-white/10">
              Lock library
            </button>
          </form>
        )}
      </div>

      {!authed ? (
        <div className="mt-10">
          <LoginForm error={error === "1"} />
        </div>
      ) : (
        <LibraryFiles upload={upload} />
      )}
    </main>
  );
}

async function LibraryFiles({ upload }: { upload?: string }) {
  const items = await listLibraryItems();
  const passwordSet = Boolean(process.env.LIBRARY_PASSWORD);

  return (
    <>
      {!passwordSet && (
        <p className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
          No library password is set, so this page is open on your local network. Set{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs">LIBRARY_PASSWORD</code>{" "}
          in <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs">.env.local</code> before
          exposing this site anywhere.
        </p>
      )}
      {upload === "ok" && <p className="mt-6 text-sm font-medium text-emerald-300">Upload complete.</p>}
      {upload === "invalid" && (
        <p className="mt-6 text-sm font-medium text-red-300">
          Upload failed — only .mp4, .webm, .mov, .m4v and .mkv files are supported.
        </p>
      )}

      <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="font-semibold text-zinc-100">Add a file you own</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Upload it here, or copy files directly into the{" "}
          <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs">media-library</code>{" "}
          folder in the project. Only add content you have the rights to.
        </p>
        <form action="/api/library/upload" method="post" encType="multipart/form-data" className="mt-4 flex flex-wrap gap-3">
          <label htmlFor="library-file" className="sr-only">Video file</label>
          <input
            id="library-file"
            name="file"
            type="file"
            accept=".mp4,.webm,.mov,.m4v,.mkv,video/*"
            required
            className="max-w-full text-sm text-zinc-300 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:text-zinc-100 hover:file:bg-white/20"
          />
          <button type="submit" className="rounded-full bg-amber-400 px-5 py-2 text-sm font-bold text-black hover:bg-amber-300">
            Upload
          </button>
        </form>
      </section>

      {items.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-10 text-center text-zinc-400">
          Your library is empty. Upload a video above to watch and download it here.
        </p>
      ) : (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const encoded = encodeURIComponent(item.fileName);
            return (
              <li key={item.fileName} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-mono text-[11px] tracking-[0.25em] text-zinc-500">
                  {item.ext.replace(".", "").toUpperCase()} · {formatBytes(item.size)}
                </p>
                <h3 className="mt-2 line-clamp-2 text-lg font-semibold capitalize text-zinc-50">
                  {item.title}
                </h3>
                <p className="mt-1 truncate font-mono text-xs text-zinc-500">{item.fileName}</p>
                <div className="mt-5 flex gap-2">
                  {item.playable ? (
                    <Link
                      href={`/library/watch/${encoded}`}
                      className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-black hover:bg-amber-300"
                    >
                      ▶ Watch
                    </Link>
                  ) : (
                    <span className="rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-400">
                      Not playable in browser
                    </span>
                  )}
                  <a
                    href={`/api/library/download/${encoded}`}
                    className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-zinc-100 hover:bg-white/10"
                  >
                    ↓ Download
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export default function LibraryPage(props: Props) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 text-zinc-400">Loading your library…</main>}>
      <LibraryContent searchParams={props.searchParams} />
    </Suspense>
  );
}
