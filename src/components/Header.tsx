import Link from "next/link";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/tv", label: "TV Shows" },
  { href: "/library", label: "My Library" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0c]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 font-[family-name:var(--font-display)] text-xl text-black shadow-[0_0_24px_rgba(251,191,36,0.35)]">
            ▶
          </span>
          <span className="leading-none">
            <span className="block font-mono text-[10px] tracking-[0.3em] text-zinc-400">
              MOVIE&apos;S
            </span>
            <span className="block font-[family-name:var(--font-display)] text-[26px] tracking-[0.08em] text-zinc-50">
              ROUTER
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form action="/search" className="ml-auto flex min-w-52 flex-1 sm:flex-none">
          <label htmlFor="site-search" className="sr-only">
            Search movies and TV shows
          </label>
          <input
            id="site-search"
            name="q"
            type="search"
            placeholder="Search a title…"
            className="w-full rounded-l-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-amber-400/60 sm:w-56"
          />
          <button
            type="submit"
            className="rounded-r-full bg-amber-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-amber-300"
          >
            Go
          </button>
        </form>
      </div>
    </header>
  );
}
