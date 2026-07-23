import React from 'react';
import { Search, Filter, Film } from 'lucide-react';
import { useMovie } from '../context/MovieContext';
import { MovieCard } from '../components/MovieCard';

export const SearchScreen = () => {
  const { allMovies, searchQuery, setSearchQuery, selectedGenre, setSelectedGenre } = useMovie();

  const genres = ['All', 'Sci-Fi', 'Action', 'Comedy', 'Thriller', 'Fantasy', 'Horror', 'Crime'];

  // Filter movies based on query and genre
  const filteredMovies = allMovies.filter((movie) => {
    const matchesQuery =
      !searchQuery ||
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genres?.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
      movie.cast?.some((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesGenre =
      selectedGenre === 'All' ||
      movie.genres?.some((g) => g.toLowerCase() === selectedGenre.toLowerCase());

    return matchesQuery && matchesGenre;
  });

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Search Header */}
      <div className="space-y-4 pt-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Discover & Search Movies</h1>

        {/* Large Mobile Search Bar */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, character, actor, or genre..."
            className="w-full bg-[#131522] border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all shadow-xl"
          />
        </div>

        {/* Genre Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedGenre === genre
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'bg-[#10121c] border border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center text-xs font-semibold text-gray-400 border-b border-white/5 pb-2">
        <span>
          Showing {filteredMovies.length} {filteredMovies.length === 1 ? 'Result' : 'Results'}
        </span>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-red-400 hover:underline"
          >
            Clear Search
          </button>
        )}
      </div>

      {/* Results Grid */}
      {filteredMovies.length === 0 ? (
        <div className="text-center py-20 bg-[#10121d] rounded-3xl border border-white/5 space-y-3">
          <Film size={36} className="mx-auto text-gray-600" />
          <h4 className="text-base font-bold text-gray-300">No movies found</h4>
          <p className="text-xs text-gray-500">
            Try searching for another keyword or selecting a different genre tag.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 justify-items-center">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};
