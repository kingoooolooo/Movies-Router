import Image from "next/image";
import Link from "next/link";
import {
  WATCH_REGIONS,
  imageUrl,
  type MediaDetails,
  type WatchProvider,
} from "@/lib/tmdb";

function ProviderRow({
  label,
  providers,
  link,
}: {
  label: string;
  providers: WatchProvider[];
  link: string | null;
}) {
  if (!providers.length) return null;
  return (
    <div>
      <h3 className="font-mono text-xs tracking-[0.25em] text-zinc-400">{label}</h3>
      <ul className="mt-3 flex flex-wrap gap-3">
        {providers.map((provider) => {
          const logo = imageUrl(provider.logo_path, "w342");
          const chip = (
            <>
              {logo ? (
                <Image
                  src={logo}
                  alt=""
                  width={38}
                  height={38}
                  className="rounded-lg"
                />
              ) : (
                <span className="flex h-[38px] w-[38px] items-center justify-center rounded-lg bg-white/10 font-[family-name:var(--font-display)] text-lg text-zinc-200">
                  {provider.name.slice(0, 1)}
                </span>
              )}
              <span className="text-left">
                <span className="block text-sm font-semibold text-zinc-100">{provider.name}</span>
                <span className="block text-xs text-zinc-500">
                  {link ? "Open via TMDB →" : "Provider"}
                </span>
              </span>
            </>
          );
          return (
            <li key={provider.id}>
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] py-2 pl-2 pr-4 transition hover:border-amber-400/50 hover:bg-white/[0.08]"
                >
                  {chip}
                </a>
              ) : (
                <span className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] py-2 pl-2 pr-4">
                  {chip}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function WatchProvidersSection({
  details,
  region,
}: {
  details: MediaDetails;
  region: string;
}) {
  const { watch } = details;
  const hasAny = watch.stream.length || watch.rent.length || watch.buy.length;
  const basePath = `/${details.media_type}/${details.id}`;

  return (
    <section id="watch" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-4 sm:px-6">
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-amber-300">STREAMING · VIA TMDB</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl tracking-wide text-zinc-50">
              Where to Watch
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              TMDB does not host video — it tells you which official services stream, rent or sell
              this title in your country. Playback happens on that provider.
            </p>
          </div>
          <div className="flex gap-2" aria-label="Watch region">
            {WATCH_REGIONS.map((code) => (
              <Link
                key={code}
                href={`${basePath}?region=${code}#watch`}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold ${
                  region === code
                    ? "bg-amber-400 text-black"
                    : "border border-white/20 text-zinc-300 hover:bg-white/10"
                }`}
              >
                {code}
              </Link>
            ))}
          </div>
        </div>

        {hasAny ? (
          <div className="mt-7 grid gap-7 md:grid-cols-3">
            <ProviderRow label={`STREAM · ${watch.region}`} providers={watch.stream} link={watch.link} />
            <ProviderRow label="RENT" providers={watch.rent} link={watch.link} />
            <ProviderRow label="BUY" providers={watch.buy} link={watch.link} />
          </div>
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-white/15 bg-black/20 px-5 py-6 text-sm text-zinc-400">
            No streaming, rental or purchase providers listed for {region} for this title yet.
            Try another region above — availability changes by country.
          </p>
        )}

        <p className="mt-6 font-mono text-[11px] tracking-widest text-zinc-600">
          WATCH DATA BY TMDB / JUSTWATCH · REGION SHOWN: {watch.region}
        </p>
      </div>
    </section>
  );
}
