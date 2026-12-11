import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MediaDetail from "@/components/MediaDetail";
import { getMediaDetails } from "@/lib/tmdb";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const details = await getMediaDetails("tv", Number(id));
  if (!details) return { title: "TV show not found" };
  return {
    title: details.title,
    description: details.overview || `Watch the trailer and see cast details for ${details.title}.`,
  };
}

export default async function TvShowPage({ params }: Props) {
  const { id } = await params;
  const details = await getMediaDetails("tv", Number(id));
  if (!details) notFound();
  return <MediaDetail details={details} />;
}
