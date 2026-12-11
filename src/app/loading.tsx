export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6" aria-label="Loading">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-white/10" />
      <div className="mt-8 flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-[2/3] w-40 shrink-0 animate-pulse rounded-xl bg-white/[0.07] sm:w-48" />
        ))}
      </div>
    </main>
  );
}
