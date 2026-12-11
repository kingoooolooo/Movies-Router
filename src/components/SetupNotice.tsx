import { hasTmdbToken } from "@/lib/tmdb";

export default function SetupNotice() {
  if (hasTmdbToken()) return null;
  return (
    <div className="border-b border-amber-400/30 bg-amber-400/10">
      <p className="mx-auto max-w-7xl px-4 py-3 text-center text-sm text-amber-200 sm:px-6">
        <strong className="font-bold">DEMO MODE</strong> — showing sample titles. Add your{" "}
        <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs">TMDB_READ_TOKEN</code>{" "}
        to <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs">.env.local</code> and
        restart the server for live TMDB data, posters, cast & trailers.
      </p>
    </div>
  );
}
