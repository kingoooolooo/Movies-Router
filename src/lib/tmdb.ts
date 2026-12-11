import { cacheLife } from "next/cache";

export type MediaType = "movie" | "tv";

export interface MediaItem {
  id: number;
  media_type: MediaType;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  date: string;
  genre_ids: number[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface WatchProvider {
  id: number;
  name: string;
  logo_path: string | null;
}

export interface WatchProviders {
  region: string;
  link: string | null;
  stream: WatchProvider[];
  rent: WatchProvider[];
  buy: WatchProvider[];
}

export const WATCH_REGIONS = ["CA", "IN", "US", "GB"] as const;

export function normalizeWatchRegion(value?: string | null) {
  const upper = (value ?? "").toUpperCase();
  return (WATCH_REGIONS as readonly string[]).includes(upper) ? upper : "CA";
}

export interface MediaDetails extends MediaItem {
  genres: string[];
  runtime: string;
  cast: CastMember[];
  trailerKey: string | null;
  similar: MediaItem[];
  watch: WatchProviders;
}

const TMDB_BASE = "https://api.themoviedb.org/3";

export function hasTmdbToken() {
  return Boolean(process.env.TMDB_READ_TOKEN);
}

export function imageUrl(
  path: string | null,
  size: "w342" | "w500" | "w780" | "original" = "w500",
) {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}

export function mediaHref(item: Pick<MediaItem, "id" | "media_type">) {
  return `/${item.media_type}/${item.id}`;
}

/* ---------------------------------- demo --------------------------------- */

const DEMO_MOVIES: MediaItem[] = [
  { id: 101, media_type: "movie", title: "The Last Signal", overview: "A deep-space radio operator intercepts a transmission that should not exist — and it is addressed to her by name.", poster_path: null, backdrop_path: null, vote_average: 8.4, date: "2025-11-14", genre_ids: [878, 53] },
  { id: 102, media_type: "movie", title: "Midnight Freight", overview: "A night-train conductor discovers one passenger in carriage nine has no ticket, no reflection, and no intention of getting off.", poster_path: null, backdrop_path: null, vote_average: 7.9, date: "2025-09-02", genre_ids: [53, 9648] },
  { id: 103, media_type: "movie", title: "Kingdom of Paper", overview: "In a city where memories are legal currency, a forger risks everything to buy back the one day she erased.", poster_path: null, backdrop_path: null, vote_average: 8.1, date: "2026-01-23", genre_ids: [18, 10749] },
  { id: 104, media_type: "movie", title: "Route Zero", overview: "A getaway driver who has never taken the same road twice takes one final job down a highway that does not appear on any map.", poster_path: null, backdrop_path: null, vote_average: 7.6, date: "2025-06-19", genre_ids: [28, 80] },
  { id: 105, media_type: "movie", title: "The Cartographer", overview: "Every map he draws changes the territory it describes. Now someone is redrawing his past.", poster_path: null, backdrop_path: null, vote_average: 8.7, date: "2024-12-06", genre_ids: [12, 14] },
  { id: 106, media_type: "movie", title: "Static Bloom", overview: "A pirate-radio DJ in 1994 broadcasts a song that listeners swear predicts the next day — including a fire on her own street.", poster_path: null, backdrop_path: null, vote_average: 7.4, date: "2025-03-28", genre_ids: [18, 9648] },
  { id: 107, media_type: "movie", title: "Harbour Lights", overview: "Two rival lighthouse keepers on a remote island must keep the light burning through a storm that lasts nine impossible nights.", poster_path: null, backdrop_path: null, vote_average: 8.0, date: "2024-10-11", genre_ids: [18, 53] },
  { id: 108, media_type: "movie", title: "Velocity of Bees", overview: "A retired getaway pilot turned beekeeper is pulled back for a heist where the escape route is measured in pollination patterns.", poster_path: null, backdrop_path: null, vote_average: 7.2, date: "2026-02-13", genre_ids: [28, 35] },
];

const DEMO_TV: MediaItem[] = [
  { id: 201, media_type: "tv", title: "Northbound", overview: "A sleeper-train murder mystery that resets every season in a new country, with one conductor who remembers every timeline.", poster_path: null, backdrop_path: null, vote_average: 8.8, date: "2025-04-18", genre_ids: [9648, 18] },
  { id: 202, media_type: "tv", title: "The Interchange", overview: "Customs officers at a border that moves one kilometre every night decide what — and who — gets to cross into tomorrow.", poster_path: null, backdrop_path: null, vote_average: 8.3, date: "2025-08-29", genre_ids: [18, 878] },
  { id: 203, media_type: "tv", title: "Signal & Noise", overview: "An anthology of near-future dispatchers: emergency-call operators fielding calls from five minutes in the future.", poster_path: null, backdrop_path: null, vote_average: 7.8, date: "2024-11-01", genre_ids: [878, 53] },
  { id: 204, media_type: "tv", title: "Last Exit Diner", overview: "The staff of an all-night highway diner serve travellers who all claim to be driving away from the same accident.", poster_path: null, backdrop_path: null, vote_average: 8.5, date: "2026-01-09", genre_ids: [18, 9648] },
];

const DEMO_ITEMS = [...DEMO_MOVIES, ...DEMO_TV];

function demoDetails(item: MediaItem): MediaDetails {
  return {
    ...item,
    genres: item.media_type === "movie" ? ["Drama", "Thriller"] : ["Drama", "Mystery"],
    runtime: item.media_type === "movie" ? "1h 58m" : "3 Seasons",
    cast: [
      { id: 1, name: "Demo Cast", character: "Add your TMDB token for real cast data", profile_path: null },
    ],
    trailerKey: null,
    watch: { region: "CA", link: null, stream: [], rent: [], buy: [] },
    similar: DEMO_ITEMS.filter((d) => d.id !== item.id).slice(0, 6),
  };
}

/* ---------------------------------- fetch -------------------------------- */

interface RawItem {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
  genre_ids?: number[];
}

function normalize(raw: RawItem, fallbackType: MediaType): MediaItem {
  return {
    id: raw.id,
    media_type: raw.media_type === "tv" ? "tv" : raw.media_type === "movie" ? "movie" : fallbackType,
    title: raw.title ?? raw.name ?? "Untitled",
    overview: raw.overview ?? "",
    poster_path: raw.poster_path ?? null,
    backdrop_path: raw.backdrop_path ?? null,
    vote_average: raw.vote_average ?? 0,
    date: raw.release_date ?? raw.first_air_date ?? "",
    genre_ids: raw.genre_ids ?? [],
  };
}

async function tmdbGet(path: string) {
  const token = process.env.TMDB_READ_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch(`${TMDB_BASE}${path}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function listOrDemo(path: string, type: MediaType, demo: MediaItem[]) {
  const data = await tmdbGet(path);
  const results: RawItem[] | undefined = data?.results;
  if (!results?.length) return demo;
  return results.filter((r) => r.media_type !== "person").map((r) => normalize(r, type));
}

/* --------------------------------- queries ------------------------------- */

export async function getTrending() {
  "use cache";
  cacheLife("hours");
  return listOrDemo("/trending/all/week", "movie", DEMO_ITEMS);
}

export async function getPopularMovies() {
  "use cache";
  cacheLife("hours");
  return listOrDemo("/movie/popular", "movie", DEMO_MOVIES);
}

export async function getTopRatedMovies() {
  "use cache";
  cacheLife("hours");
  return listOrDemo("/movie/top_rated", "movie", [...DEMO_MOVIES].sort((a, b) => b.vote_average - a.vote_average));
}

export async function getPopularTv() {
  "use cache";
  cacheLife("hours");
  return listOrDemo("/tv/popular", "tv", DEMO_TV);
}

export async function searchMedia(query: string) {
  "use cache";
  cacheLife("hours");
  const q = query.trim();
  if (!q) return [];
  const data = await tmdbGet(`/search/multi?query=${encodeURIComponent(q)}`);
  const results: RawItem[] | undefined = data?.results;
  if (!results) {
    return DEMO_ITEMS.filter((d) => d.title.toLowerCase().includes(q.toLowerCase()));
  }
  return results.filter((r) => r.media_type !== "person").map((r) => normalize(r, "movie"));
}

interface RawProvider {
  provider_id: number;
  provider_name: string;
  logo_path?: string | null;
}

interface RawRegionProviders {
  link?: string;
  flatrate?: RawProvider[];
  rent?: RawProvider[];
  buy?: RawProvider[];
}

interface RawDetails extends RawItem {
  genres?: { id: number; name: string }[];
  runtime?: number;
  number_of_seasons?: number;
  credits?: { cast?: { id: number; name: string; character?: string; profile_path?: string | null }[] };
  videos?: { results?: { key: string; site: string; type: string }[] };
  similar?: { results?: RawItem[] };
  "watch/providers"?: { results?: Record<string, RawRegionProviders> };
}

function mapProviders(list?: RawProvider[]): WatchProvider[] {
  return (list ?? []).map((p) => ({
    id: p.provider_id,
    name: p.provider_name,
    logo_path: p.logo_path ?? null,
  }));
}

function parseWatch(data: RawDetails, region: string): WatchProviders {
  const results = data["watch/providers"]?.results ?? {};
  const chosen = results[region] ?? results.US ?? {};
  return {
    region: results[region] ? region : results.US ? "US" : region,
    link: chosen.link ?? null,
    stream: mapProviders(chosen.flatrate),
    rent: mapProviders(chosen.rent),
    buy: mapProviders(chosen.buy),
  };
}

export async function getMediaDetails(type: MediaType, id: number, regionInput?: string) {
  "use cache";
  cacheLife("hours");
  const region = normalizeWatchRegion(regionInput);
  const data: RawDetails | null = await tmdbGet(
    `/${type}/${id}?append_to_response=credits,videos,similar,watch/providers`,
  );
  if (!data) {
    const demo = DEMO_ITEMS.find((d) => d.id === id && d.media_type === type);
    if (!demo) return null;
    const details = demoDetails(demo);
    return { ...details, watch: { ...details.watch, region } };
  }
  const base = normalize(data, type);
  const trailer = data.videos?.results?.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser"),
  );
  const details: MediaDetails = {
    ...base,
    genres: data.genres?.map((g) => g.name) ?? [],
    runtime:
      type === "movie"
        ? data.runtime
          ? `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m`
          : ""
        : data.number_of_seasons
          ? `${data.number_of_seasons} Season${data.number_of_seasons > 1 ? "s" : ""}`
          : "",
    cast: (data.credits?.cast ?? []).slice(0, 12).map((c) => ({
      id: c.id,
      name: c.name,
      character: c.character ?? "",
      profile_path: c.profile_path ?? null,
    })),
    trailerKey: trailer?.key ?? null,
    watch: parseWatch(data, region),
    similar: (data.similar?.results ?? []).map((r) => normalize(r, type)),
  };
  return details;
}
