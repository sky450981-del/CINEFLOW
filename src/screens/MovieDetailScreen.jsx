import React, { useState } from 'react';
import {
  ArrowLeft,
  Play,
  Plus,
  Check,
  Star,
  Clock,
  Calendar,
  Share2,
  Sparkles,
  Download,
  CheckCircle2,
  Pencil,
  Tv
} from 'lucide-react';
import { useMovie } from '../context/MovieContext';
import { CastRow } from '../components/CastRow';
import { ReviewSection } from '../components/ReviewSection';
import { MovieRow } from '../components/MovieRow';
import { EditMovieModal } from '../components/EditMovieModal';

export const MovieDetailScreen = () => {
  const {
    selectedMovieId,
    getMovieById,
    allMovies,
    setActiveTab,
    openPlayer,
    isInWatchlist,
    toggleWatchlist,
    isDownloaded,
    toggleDownload
  } = useMovie();

  const movie = getMovieById(selectedMovieId);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const seasonsList = React.useMemo(() => {
    if (!movie.episodes) return [];
    return Array.from(new Set(movie.episodes.map((ep) => ep.season))).sort((a, b) => a - b);
  }, [movie.episodes]);

  const [selectedSeason, setSelectedSeason] = useState(seasonsList[0] || 1);

  const displayedEpisodes = React.useMemo(() => {
    if (!movie.episodes) return [];
    if (seasonsList.length <= 1) return movie.episodes;
    return movie.episodes.filter((ep) => ep.season === selectedSeason);
  }, [movie.episodes, selectedSeason, seasonsList]);

  const handleStreamNow = () => {
    if (movie.episodes && movie.episodes.length > 0) {
      const firstEp = movie.episodes[0];
      openPlayer({
        id: firstEp.id,
        title: `${movie.title} • S${firstEp.season}E${firstEp.episodeNumber}: ${firstEp.title}`,
        overview: firstEp.description || movie.overview,
        streamUrl: firstEp.videoUrl || firstEp.streamUrl || movie.streamUrl,
        backdropUrl: movie.backdropUrl,
        posterUrl: movie.posterUrl
      });
    } else {
      openPlayer(movie);
    }
  };

  const inWatchlist = isInWatchlist(movie.id);
  const downloaded = isDownloaded(movie.id);

  // Recommendations: Other movies in same genre
  const recommended = allMovies.filter((m) => m.id !== movie.id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-20 animate-fade-in">
      {/* Back Header Button */}
      <div className="pt-2">
        <button
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-xs font-semibold"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Hero Backdrop Section */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-[#0d0f17] border border-white/10 shadow-2xl">
        <div className="relative w-full h-[55vh] min-h-[380px] max-h-[580px]">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-shimmer bg-white/5" />
          )}

          <img
            src={movie.backdropUrl}
            alt={movie.title}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-[#090a0f]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090a0f] via-[#090a0f]/80 to-transparent w-full md:w-2/3" />
        </div>

        {/* Info Overlay */}
        <div className="p-6 sm:p-10 md:p-12 -mt-32 relative z-10 space-y-5 max-w-4xl">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex items-center gap-1 bg-red-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg shadow-red-600/30">
              <Sparkles size={12} />
              CineVerse Original
            </span>
            <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-xs px-2.5 py-0.5 rounded-md">
              {movie.matchScore}% Match
            </span>
            <span className="text-gray-300 text-xs border border-white/20 px-2 py-0.5 rounded-md backdrop-blur-md">
              {movie.ageRating}
            </span>
          </div>

          {/* Title & Tagline */}
          <div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="text-sm sm:text-base font-medium text-red-400 italic mt-1">
                "{movie.tagline}"
              </p>
            )}
          </div>

          {/* Meta Details Row */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-300">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold">
              <Star size={16} className="fill-amber-400" />
              <span>{movie.imdbRating || (movie.rating * 2).toFixed(1)} / 10.0</span>
              <span className="text-gray-400 text-xs">({movie.voteCount?.toLocaleString() || 1200} ratings)</span>
            </div>
            <span className="text-gray-600">•</span>
            <div className="flex items-center gap-1 text-gray-300">
              <Calendar size={14} className="text-gray-400" />
              <span>{movie.releaseYear}</span>
            </div>
            <span className="text-gray-600">•</span>
            <div className="flex items-center gap-1 text-gray-300">
              <Clock size={14} className="text-gray-400" />
              <span>{movie.duration}</span>
            </div>
          </div>

          {/* Genre Chips */}
          <div className="flex flex-wrap gap-2">
            {movie.genres?.map((g) => (
              <span
                key={g}
                className="bg-white/10 border border-white/10 text-gray-200 text-xs font-semibold px-3 py-1 rounded-lg backdrop-blur-md"
              >
                {g}
              </span>
            ))}
          </div>

          {/* Synopsis */}
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            {movie.overview}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleStreamNow}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-red-600 text-white font-bold text-sm shadow-xl shadow-red-600/40 hover:bg-red-500 hover:scale-105 active:scale-95 transition-all"
            >
              <Play size={20} className="fill-white" />
              <span>{movie.type === 'series' || movie.episodes?.length > 0 ? 'Watch Episode 1' : 'Stream Now'}</span>
            </button>

            <button
              onClick={() => toggleDownload(movie)}
              className={`flex items-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-semibold backdrop-blur-md transition-all ${
                downloaded
                  ? 'bg-emerald-600/30 border-emerald-500/50 text-emerald-300'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
            >
              {downloaded ? <CheckCircle2 size={18} className="text-emerald-400" /> : <Download size={18} />}
              <span>{downloaded ? 'Downloaded' : 'Download'}</span>
            </button>

            <button
              onClick={() => toggleWatchlist(movie)}
              className={`flex items-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-semibold backdrop-blur-md transition-all ${
                inWatchlist
                  ? 'bg-emerald-600/30 border-emerald-500/50 text-emerald-300'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
            >
              {inWatchlist ? <Check size={18} className="text-emerald-400" /> : <Plus size={18} />}
              <span>{inWatchlist ? 'In Watchlist' : 'Watchlist'}</span>
            </button>

            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-white font-semibold text-sm backdrop-blur-md transition-all"
              title="Edit Details"
            >
              <Pencil size={18} />
              <span>Edit Details</span>
            </button>

            <button
              onClick={handleShare}
              className="p-3.5 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
              title="Share Link"
            >
              <Share2 size={18} />
            </button>

            {copied && (
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg">
                Link copied!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Render Edit Movie Modal when active */}
      {isEditing && (
        <EditMovieModal movie={movie} onClose={() => setIsEditing(false)} />
      )}

      {/* Seasons & Episodes Section */}
      {movie.episodes && movie.episodes.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#11131f] border border-white/10 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
                <Tv size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Seasons & Episodes</h3>
                <p className="text-xs text-gray-400">Select an episode below to watch immediately</p>
              </div>
            </div>

            {/* Season Selector Tabs */}
            {seasonsList.length > 1 && (
              <div className="flex items-center bg-[#090a10] p-1 rounded-xl border border-white/10 text-xs font-semibold">
                {seasonsList.map((seasonNum) => (
                  <button
                    key={seasonNum}
                    onClick={() => setSelectedSeason(seasonNum)}
                    className={`px-3.5 py-1.5 rounded-lg transition-all ${
                      selectedSeason === seasonNum
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Season {seasonNum}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Episode Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedEpisodes.map((ep) => (
              <div
                key={ep.id}
                className="p-4 rounded-2xl bg-[#090a10] border border-white/10 hover:border-purple-500/50 flex flex-col justify-between gap-3 group transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-purple-600/20 text-purple-300 border border-purple-500/30">
                      S{ep.season}E{ep.episodeNumber}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={12} /> {ep.durationMinutes} min
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                    {ep.title}
                  </h4>

                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {ep.description}
                  </p>
                </div>

                <button
                  onClick={() =>
                    openPlayer({
                      id: ep.id,
                      title: `${movie.title} • S${ep.season}E${ep.episodeNumber}: ${ep.title}`,
                      overview: ep.description || movie.overview,
                      streamUrl: ep.videoUrl || ep.streamUrl || movie.streamUrl,
                      backdropUrl: movie.backdropUrl,
                      posterUrl: movie.posterUrl
                    })
                  }
                  className="w-full py-2.5 rounded-xl bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                >
                  <Play size={14} className="fill-current" />
                  <span>Watch Episode S{ep.season}E{ep.episodeNumber}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cast & Characters Row */}
      {movie.cast && movie.cast.length > 0 && (
        <CastRow cast={movie.cast} />
      )}

      {/* Interactive 5-Star Rating & Community Review Feed */}
      <ReviewSection movieId={movie.id} />

      {/* Recommended Movies Carousel */}
      {recommended.length > 0 && (
        <MovieRow title="More Like This" movies={recommended} />
      )}
    </div>
  );
};
