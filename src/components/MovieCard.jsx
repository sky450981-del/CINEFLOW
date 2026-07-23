import React, { useState, useEffect } from 'react';
import { Star, Plus, Check, Play, Film } from 'lucide-react';
import { useMovie } from '../context/MovieContext';

const DEFAULT_POSTER_FALLBACK = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop";

export const MovieCard = ({ movie }) => {
  const { viewMovieDetail, isInWatchlist, toggleWatchlist, openPlayer } = useMovie();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(movie?.posterUrl || DEFAULT_POSTER_FALLBACK);

  const inWatchlist = isInWatchlist(movie?.id);

  useEffect(() => {
    // Update imgSrc when movie prop changes
    if (movie?.posterUrl) {
      setImgSrc(movie.posterUrl);
    } else {
      setImgSrc(DEFAULT_POSTER_FALLBACK);
    }
    setImageLoaded(false);
  }, [movie?.id, movie?.posterUrl]);

  const handleImageError = () => {
    // Fallback to default high-res poster if image fails to load or blob URL expired
    setImgSrc(DEFAULT_POSTER_FALLBACK);
    setImageLoaded(true);
  };

  return (
    <div 
      onClick={() => viewMovieDetail(movie)}
      className="group relative w-[160px] sm:w-[200px] md:w-[230px] flex-shrink-0 cursor-pointer rounded-2xl overflow-hidden bg-[#131520] border border-white/5 shadow-xl transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl hover:shadow-red-950/30 hover:border-red-500/30"
    >
      {/* Poster Container with Skeleton Loading */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#1a1d2d]">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-white/0 via-white/5 to-white/0" />
        )}

        <img
          src={imgSrc}
          alt={movie?.title || 'Movie Poster'}
          onLoad={() => setImageLoaded(true)}
          onError={handleImageError}
          className={`w-full h-full object-cover transition-opacity duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-black/30 opacity-70 group-hover:opacity-90 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10">
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 text-xs font-semibold text-amber-400">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span>{movie?.rating || 4.8}</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWatchlist(movie);
            }}
            title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
            className={`p-2 rounded-full backdrop-blur-md border transition-all duration-200 ${
              inWatchlist 
                ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/50' 
                : 'bg-black/60 border-white/20 text-white hover:bg-red-600 hover:border-red-500'
            }`}
          >
            {inWatchlist ? <Check size={14} /> : <Plus size={14} />}
          </button>
        </div>

        {/* Hover Quick Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px] z-10">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              openPlayer(movie);
            }}
            className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/50 transform scale-75 group-hover:scale-100 transition-transform duration-300 hover:bg-red-500"
          >
            <Play size={20} className="fill-white ml-0.5" />
          </button>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-3.5 space-y-1 bg-[#12141e]">
        <h4 className="font-semibold text-sm text-gray-100 truncate group-hover:text-red-400 transition-colors">
          {movie?.title || 'Untitled Movie'}
        </h4>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{movie?.releaseYear || 2026}</span>
          <span className="text-emerald-400 font-medium">{movie?.matchScore || 95}% Match</span>
        </div>
      </div>
    </div>
  );
};
