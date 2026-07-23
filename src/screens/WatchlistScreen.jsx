import React from 'react';
import { Bookmark, Play, Trash2, ArrowLeft, Film } from 'lucide-react';
import { useMovie } from '../context/MovieContext';

export const WatchlistScreen = () => {
  const { watchlist, toggleWatchlist, openPlayer, viewMovieDetail, setActiveTab } = useMovie();

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-red-600/20 border border-red-500/30 text-red-500">
            <Bookmark size={24} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">My Watchlist</h1>
            <p className="text-xs text-gray-400">
              {watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'} saved for later
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Explore More</span>
        </button>
      </div>

      {/* Grid of Saved Movies */}
      {watchlist.length === 0 ? (
        <div className="text-center py-20 bg-[#10121d] rounded-3xl border border-white/5 space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500">
            <Film size={32} />
          </div>
          <h3 className="text-lg font-bold text-white">Your Watchlist is Empty</h3>
          <p className="text-xs text-gray-400 max-w-xs mx-auto">
            Discover movies on the Home or Search tab and click "+ Add to Watchlist" to save them here.
          </p>
          <button
            onClick={() => setActiveTab('home')}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
          >
            Discover Blockbusters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {watchlist.map((movie) => (
            <div
              key={movie.id}
              onClick={() => viewMovieDetail(movie)}
              className="group relative rounded-2xl overflow-hidden bg-[#131522] border border-white/10 shadow-xl cursor-pointer hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Poster */}
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#1a1d2d]">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Remove button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWatchlist(movie);
                  }}
                  className="absolute top-2 right-2 p-2 rounded-full bg-black/70 backdrop-blur-md text-gray-300 hover:text-red-400 hover:bg-black transition-colors"
                  title="Remove from Watchlist"
                >
                  <Trash2 size={14} />
                </button>

                {/* Quick Play */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openPlayer(movie);
                  }}
                  className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg shadow-red-600/50"
                >
                  <Play size={20} className="fill-white ml-0.5" />
                </button>
              </div>

              {/* Title Info */}
              <div className="p-3 bg-[#12141f] space-y-1">
                <h4 className="font-semibold text-xs text-white truncate group-hover:text-red-400 transition-colors">
                  {movie.title}
                </h4>
                <div className="flex justify-between items-center text-[11px] text-gray-400">
                  <span>{movie.releaseYear}</span>
                  <span className="text-amber-400 font-bold">★ {movie.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
