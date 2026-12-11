import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import MediaDetail from "@/components/MediaDetail";
import { getMediaDetails, normalizeWatchRegion } from "@/lib/tmdb";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ region?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const details = await getMediaDetails("movie", Number(id));
  if (!details) return { title: "Movie not found" };
  return {
    title: details.title,
    description: details.overview || `Watch the trailer and see cast details for ${details.title}.`,
  };
}

async function MovieContent({ params, searchParams }: Props) {
  const { id } = await params;
  const { region } = await searchParams;
  const watchRegion = normalizeWatchRegion(region);
  const details = await getMediaDetails("movie", Number(id), watchRegion);
  if (!details) notFound();
  return <MediaDetail details={details} region={watchRegion} />;
}

export default function MoviePage(props: Props) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6" aria-label="Loading movie">
          <div className="h-12 w-80 max-w-full animate-pulse rounded-lg bg-white/10" />
          <div className="mt-6 aspect-video w-full animate-pulse rounded-2xl bg-white/[0.07]" />
        </main>
      }
    >
      <MovieContent params={props.params} searchParams={props.searchParams} />
    </Suspense>
  );
}
