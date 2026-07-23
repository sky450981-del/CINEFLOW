import React, { useState, useEffect, useRef } from 'react';
import { Play, Plus, Check, Info, Star, Sparkles, ChevronLeft, ChevronRight, Pause, Film } from 'lucide-react';
import { useMovie } from '../context/MovieContext';

const DEFAULT_HERO_BACKDROP = "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1920&auto=format&fit=crop";

export const HeroBanner = () => {
  const { allMovies, customMovies, openPlayer, viewMovieDetail, isInWatchlist, toggleWatchlist } = useMovie();

  // Combine custom user-uploaded movies first, then top system movies for the hero slideshow
  const slideshowList = React.useMemo(() => {
    const list = [];
    const addedIds = new Set();

    // Priority 1: User uploaded movies
    customMovies.forEach((m) => {
      if (m && m.id && !addedIds.has(m.id)) {
        list.push(m);
        addedIds.add(m.id);
      }
    });

    // Priority 2: System featured movies
    allMovies.forEach((m) => {
      if (m && m.id && !addedIds.has(m.id)) {
        list.push(m);
        addedIds.add(m.id);
      }
    });

    return list.length > 0 ? list : allMovies;
  }, [allMovies, customMovies]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const activeMovie = slideshowList[currentIndex] || slideshowList[0] || allMovies[0];
  const [imgSrc, setImgSrc] = useState(activeMovie?.backdropUrl || DEFAULT_HERO_BACKDROP);
  const inWatchlist = isInWatchlist(activeMovie?.id);

  // Auto-play slideshow timer (5 seconds)
  useEffect(() => {
    if (isPaused || slideshowList.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideshowList.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused, slideshowList.length]);

  // Update backdrop image when active movie changes
  useEffect(() => {
    if (activeMovie) {
      setImgSrc(activeMovie.backdropUrl || DEFAULT_HERO_BACKDROP);
      setImageLoaded(false);
    }
  }, [activeMovie?.id, activeMovie?.backdropUrl]);

  const handleImageError = () => {
    setImgSrc(DEFAULT_HERO_BACKDROP);
    setImageLoaded(true);
  };

  const handlePrevSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + slideshowList.length) % slideshowList.length);
  };

  const handleNextSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % slideshowList.length);
  };

  if (!activeMovie) return null;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[70vh] min-h-[480px] max-h-[700px] rounded-3xl overflow-hidden my-4 border border-white/10 shadow-2xl bg-[#0e1017] group"
    >
      {/* Skeleton Loading State */}
      {!imageLoaded && (
        <div className="absolute inset-0 animate-shimmer bg-white/5" />
      )}

      {/* Backdrop Image */}
      <img
        src={imgSrc}
        alt={activeMovie.title}
        onLoad={() => setImageLoaded(true)}
        onError={handleImageError}
        className={`w-full h-full object-cover object-center transition-all duration-1000 transform scale-105 group-hover:scale-100 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Vignette & Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-[#090a0f]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090a0f] via-[#090a0f]/80 to-transparent w-full md:w-3/4" />

      {/* Navigation Arrows */}
      {slideshowList.length > 1 && (
        <>
          <button
            onClick={handlePrevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 border border-white/10 text-white/80 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all opacity-0 group-hover:opacity-100 shadow-xl backdrop-blur-md"
            title="Previous Movie"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={handleNextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 border border-white/10 text-white/80 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all opacity-0 group-hover:opacity-100 shadow-xl backdrop-blur-md"
            title="Next Movie"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      {/* Content Area */}
      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-14 z-10 space-y-4 max-w-3xl">
        {/* Top Badges & Slideshow Counter */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex items-center gap-1 bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-lg shadow-red-600/30">
            <Sparkles size={12} />
            {activeMovie.type === 'series'
              ? 'TV Series Original'
              : activeMovie.id?.startsWith('custom-movie')
              ? 'Uploaded Premier'
              : 'Featured Premier'}
          </span>
          <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-semibold text-xs px-2.5 py-0.5 rounded-md">
            {activeMovie.matchScore || 98}% Match
          </span>
          <span className="text-gray-300 text-xs border border-white/20 px-2 py-0.5 rounded-md backdrop-blur-md">
            {activeMovie.ageRating || 'PG-13'}
          </span>
          <span className="text-gray-300 text-xs font-medium">{activeMovie.duration || '2h 05m'}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-none drop-shadow-lg">
          {activeMovie.title}
        </h1>

        {/* Rating and Genres */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Star size={16} className="fill-amber-400" />
            <span>{activeMovie.imdbRating || (activeMovie.rating ? (activeMovie.rating * (activeMovie.rating <= 5 ? 2 : 1)).toFixed(1) : '8.5')}</span>
            <span className="text-gray-400 text-xs">({activeMovie.voteCount ? activeMovie.voteCount.toLocaleString() : '1,240'} votes)</span>
          </div>
          <span className="text-gray-600">•</span>
          <div className="flex items-center gap-2">
            {activeMovie.genres?.map((genre) => (
              <span key={genre} className="bg-white/10 text-gray-200 text-xs px-2.5 py-1 rounded-md backdrop-blur-md">
                {genre}
              </span>
            ))}
          </div>
        </div>

        {/* Overview */}
        <p className="text-gray-300 text-sm sm:text-base line-clamp-2 sm:line-clamp-3 leading-relaxed max-w-2xl drop-shadow">
          {activeMovie.overview || activeMovie.synopsis}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => {
              if (activeMovie.type === 'series' || activeMovie.episodes?.length > 0) {
                if (activeMovie.episodes && activeMovie.episodes.length > 0) {
                  const firstEp = activeMovie.episodes[0];
                  openPlayer({
                    id: firstEp.id,
                    title: `${activeMovie.title} • S${firstEp.season}E${firstEp.episodeNumber}: ${firstEp.title}`,
                    overview: firstEp.description || activeMovie.overview,
                    streamUrl: firstEp.videoUrl || firstEp.streamUrl || activeMovie.streamUrl,
                    backdropUrl: activeMovie.backdropUrl,
                    posterUrl: activeMovie.posterUrl
                  });
                } else {
                  viewMovieDetail(activeMovie);
                }
              } else {
                openPlayer(activeMovie);
              }
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white font-bold text-sm shadow-xl shadow-red-600/40 hover:bg-red-500 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Play size={18} className="fill-white" />
            <span>{activeMovie.type === 'series' ? 'Watch Episode 1' : 'Play Now'}</span>
          </button>

          <button
            onClick={() => toggleWatchlist(activeMovie)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-semibold backdrop-blur-md transition-all duration-200 ${
              inWatchlist
                ? 'bg-emerald-600/30 border-emerald-500/50 text-emerald-300'
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
            }`}
          >
            {inWatchlist ? <Check size={18} className="text-emerald-400" /> : <Plus size={18} />}
            <span>{inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}</span>
          </button>

          <button
            onClick={() => viewMovieDetail(activeMovie)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm backdrop-blur-md hover:bg-white/20 transition-all duration-200"
          >
            <Info size={18} />
            <span>More Info</span>
          </button>
        </div>
      </div>

      {/* Slide Indicators / Pagination Bar */}
      {slideshowList.length > 1 && (
        <div className="absolute bottom-4 right-6 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          {slideshowList.slice(0, 10).map((movie, idx) => (
            <button
              key={movie.id || idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-6 bg-red-600 shadow-md shadow-red-600/50'
                  : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
              title={`Go to ${movie.title}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
