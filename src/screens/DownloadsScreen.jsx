import React from 'react';
import { Download, Play, Trash2, ArrowLeft, HardDrive, CheckCircle2, Film } from 'lucide-react';
import { useMovie } from '../context/MovieContext';

export const DownloadsScreen = () => {
  const { downloads, toggleDownload, openPlayer, viewMovieDetail, setActiveTab } = useMovie();

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-red-600/20 border border-red-500/30 text-red-500">
            <Download size={26} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Offline Downloads</h1>
            <p className="text-xs text-gray-400">
              {downloads.length} {downloads.length === 1 ? 'title' : 'titles'} saved for offline streaming
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Browse Library</span>
        </button>
      </div>

      {/* Downloads Grid / List */}
      {downloads.length === 0 ? (
        <div className="text-center py-20 bg-[#10121d] rounded-3xl border border-white/5 space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500">
            <HardDrive size={32} />
          </div>
          <h3 className="text-lg font-bold text-white">No Offline Downloads Yet</h3>
          <p className="text-xs text-gray-400 max-w-xs mx-auto">
            Click the "Download" button on any movie detail page to save it for offline watching anywhere!
          </p>
          <button
            onClick={() => setActiveTab('home')}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
          >
            Explore Movies
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-[#11131f] p-4 rounded-2xl border border-white/10 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <HardDrive size={16} className="text-red-500" />
              <span>Storage Used: <strong className="text-white">{(downloads.length * 1.8).toFixed(1)} GB</strong></span>
            </div>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 size={14} /> Offline Mode Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {downloads.map((movie) => (
              <div
                key={movie.id}
                className="p-4 rounded-2xl bg-[#11131f] border border-white/10 flex items-center gap-4 hover:border-white/20 transition-all group"
              >
                {/* Poster */}
                <div
                  onClick={() => viewMovieDetail(movie)}
                  className="relative w-20 h-28 rounded-xl overflow-hidden bg-black flex-shrink-0 cursor-pointer"
                >
                  <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Play size={20} className="fill-white text-white" />
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="font-bold text-sm text-white truncate group-hover:text-red-400 transition-colors">
                    {movie.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="text-amber-400 font-bold">★ {movie.imdbRating || (movie.rating * 2).toFixed(1)}/10</span>
                    <span>•</span>
                    <span>{movie.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500 pt-1">
                    <span className="bg-white/10 text-gray-300 px-2 py-0.5 rounded font-mono">
                      {movie.downloadSize || '1.8 GB'}
                    </span>
                    <span className="text-emerald-400 font-medium">Downloaded</span>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => openPlayer(movie)}
                      className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1 transition-colors"
                    >
                      <Play size={12} className="fill-white" />
                      <span>Play Offline</span>
                    </button>
                    <button
                      onClick={() => toggleDownload(movie)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-red-600/20 text-gray-400 hover:text-red-400 transition-colors"
                      title="Delete Download"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
