import Hero from "@/components/Hero";
import MediaRow from "@/components/MediaRow";
import {
  getPopularMovies,
  getPopularTv,
  getTopRatedMovies,
  getTrending,
} from "@/lib/tmdb";

export default async function HomePage() {
  const [trending, popularMovies, topRated, popularTv] = await Promise.all([
    getTrending(),
    getPopularMovies(),
    getTopRatedMovies(),
    getPopularTv(),
  ]);

  const featured = trending[0] ?? popularMovies[0];

  return (
    <main>
      {featured && <Hero item={featured} />}
      <MediaRow route="01" title="Trending This Week" items={trending} />
      <MediaRow route="02" title="Popular Movies" items={popularMovies} />
      <MediaRow route="03" title="Popular TV Shows" items={popularTv} />
      <MediaRow route="04" title="Top Rated Movies" items={topRated} />
    </main>
  );
}
