import React from 'react';
import { HeroBanner } from '../components/HeroBanner';
import { MovieRow } from '../components/MovieRow';
import { CATEGORIES } from '../data/mockData';
import { useMovie } from '../context/MovieContext';

export const HomeScreen = () => {
  const { allMovies, selectedGenre, setSelectedGenre } = useMovie();

  const genres = ['All', 'Action', 'Sci-Fi', 'Comedy', 'Thriller', 'Fantasy'];

  const tvSeriesMovies = React.useMemo(() => {
    return allMovies.filter((m) => m.type === 'series' || m.category === 'series');
  }, [allMovies]);

  return (
    <div className="space-y-6 pb-20">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Quick Genre Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 px-4 sm:px-8">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2">Filter:</span>
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedGenre === genre
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/40 scale-105'
                : 'bg-[#131522] border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Dedicated TV Series Carousel if series exist */}
      {tvSeriesMovies.length > 0 && (
        <MovieRow
          title="📺 Original TV Series & Shows"
          movies={tvSeriesMovies}
        />
      )}

      {/* Categorized Movie Carousels */}
      <div className="space-y-4">
        {CATEGORIES.map((cat) => {
          let categoryMovies = allMovies.filter(
            (m) => m.category === cat.id || (m.genres && m.genres.includes(cat.id))
          );

          if (selectedGenre !== 'All') {
            categoryMovies = categoryMovies.filter((m) =>
              m.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase())
            );
          }

          if (categoryMovies.length === 0) return null;

          return (
            <MovieRow
              key={cat.id}
              title={cat.title}
              movies={categoryMovies.length > 0 ? categoryMovies : allMovies}
            />
          );
        })}
      </div>
    </div>
  );
};
