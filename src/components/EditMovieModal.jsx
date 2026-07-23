import React, { useState } from 'react';
import { X, Sparkles, Image as ImageIcon, Film, Star, Save, CheckCircle2, FileVideo, Tv } from 'lucide-react';
import { useMovie } from '../context/MovieContext';
import { saveVideoBlob } from '../utils/storageDB';

export const EditMovieModal = ({ movie, onClose }) => {
  const { updateCustomMovie } = useMovie();

  const [title, setTitle] = useState(movie?.title || '');
  const [tagline, setTagline] = useState(movie?.tagline || '');
  const [overview, setOverview] = useState(movie?.overview || '');
  const [type, setType] = useState(movie?.type || 'movie'); // 'movie' | 'series'
  const [rating, setRating] = useState(movie?.imdbRating || (movie?.rating ? (movie.rating * 2).toFixed(1) : 8.5));
  const [releaseYear, setReleaseYear] = useState(movie?.releaseYear || new Date().getFullYear());
  const [duration, setDuration] = useState(movie?.duration || '2h 05m');
  const [ageRating, setAgeRating] = useState(movie?.ageRating || 'PG-13');
  const [category, setCategory] = useState(movie?.category || 'trending');
  const [selectedGenres, setSelectedGenres] = useState(movie?.genres || ['Action', 'Sci-Fi']);

  const [posterUrl, setPosterUrl] = useState(movie?.posterUrl || '');
  const [backdropUrl, setBackdropUrl] = useState(movie?.backdropUrl || '');

  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState(movie?.streamUrl || '');
  const [videoFormat, setVideoFormat] = useState(movie?.videoFormat || 'MP4');

  const [successMsg, setSuccessMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const availableGenres = [
    'Action', 'Sci-Fi', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Fantasy', 'Mystery', 'Crime', 'Romance', 'Animation'
  ];

  const handleBackdropSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBackdropUrl(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handlePosterSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPosterUrl(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleVideoSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      const ext = file.name.split('.').pop().toUpperCase();
      setVideoFormat(ext);
    }
  };

  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSaving(true);
    const normalizedRating = (parseFloat(rating) / 2).toFixed(1);

    // Save video blob if a new file was picked
    if (videoFile) {
      try {
        await saveVideoBlob(movie.id, videoFile, videoFile.name, videoFile.type);
      } catch (err) {
        console.warn('Failed to update IndexedDB video blob:', err);
      }
    }

    const updates = {
      title: title.trim(),
      tagline: tagline.trim() || (type === 'series' ? 'A CineVerse Original Series' : 'A CineVerse Masterpiece'),
      overview: overview.trim() || 'No synopsis provided.',
      type,
      rating: parseFloat(normalizedRating),
      imdbRating: parseFloat(rating).toFixed(1),
      releaseYear: Number(releaseYear),
      duration,
      ageRating,
      category: type === 'series' ? 'series' : category,
      genres: selectedGenres.length > 0 ? selectedGenres : ['Action'],
      posterUrl: posterUrl || movie.posterUrl,
      backdropUrl: backdropUrl || movie.backdropUrl,
      streamUrl: videoUrl || movie.streamUrl,
      videoFormat: videoFormat || movie.videoFormat || 'MP4'
    };

    updateCustomMovie(movie.id, updates);
    setIsSaving(false);
    setSuccessMsg(`"${title}" has been updated successfully!`);

    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#11131f] border border-white/10 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-600/20 text-red-500 border border-red-500/30">
              {type === 'series' ? <Tv size={22} /> : <Film size={22} />}
            </div>
            <div>
              <h2 className="text-xl font-black text-white">Edit {type === 'series' ? 'TV Series' : 'Movie'} Details</h2>
              <p className="text-xs text-gray-400">Modify title, metadata, poster, backdrop image, and video files</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Success Alert */}
        {successMsg && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
          {/* Content Type Selector */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1.5">Content Type</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setType('movie')}
                className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                  type === 'movie'
                    ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/30'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Film size={14} />
                <span>Movie</span>
              </button>
              <button
                type="button"
                onClick={() => setType('series')}
                className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                  type === 'series'
                    ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/30'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Tv size={14} />
                <span>TV Series / Show</span>
              </button>
            </div>
          </div>

          {/* Title & Tagline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">{type === 'series' ? 'Series Title' : 'Movie Title'}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-[#080910] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Catchy Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-[#080910] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Overview */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">Synopsis / Overview</label>
            <textarea
              rows={3}
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              className="w-full bg-[#080910] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Rating, Year, Duration, Age */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-amber-400 mb-1 flex items-center gap-1">
                <Star size={12} className="fill-amber-400" /> IMDb Score
              </label>
              <input
                type="number"
                step="0.1"
                min="1.0"
                max="10.0"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="w-full bg-[#080910] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Release Year</label>
              <input
                type="number"
                value={releaseYear}
                onChange={(e) => setReleaseYear(e.target.value)}
                className="w-full bg-[#080910] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">{type === 'series' ? 'Seasons / Episodes' : 'Duration'}</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder={type === 'series' ? 'S1 : E1-10' : '2h 05m'}
                className="w-full bg-[#080910] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Age Rating</label>
              <select
                value={ageRating}
                onChange={(e) => setAgeRating(e.target.value)}
                className="w-full bg-[#080910] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              >
                <option value="G">G (All Ages)</option>
                <option value="PG">PG</option>
                <option value="PG-13">PG-13</option>
                <option value="R">R (Restricted)</option>
                <option value="NC-17">NC-17</option>
              </select>
            </div>
          </div>

          {/* Genre Chips Multi-Select */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1.5">Select Genres</label>
            <div className="flex flex-wrap gap-2">
              {availableGenres.map((genre) => (
                <button
                  type="button"
                  key={genre}
                  onClick={() => toggleGenre(genre)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    selectedGenres.includes(genre)
                      ? 'bg-red-600 text-white font-bold'
                      : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {/* Backyard & Poster Image Uploaders */}
          <div className="space-y-4 pt-2 border-t border-white/10">
            <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider">Media & Assets</h4>

            {/* Poster Image Section */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1 flex items-center gap-1">
                <ImageIcon size={14} className="text-red-500" /> Poster Image (Vertical 2:3)
              </label>
              <div className="flex items-center gap-3">
                {posterUrl && (
                  <img src={posterUrl} alt="Poster Preview" className="w-12 h-16 rounded object-cover border border-white/10" />
                )}
                <div className="flex-1 space-y-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePosterSelect}
                    className="text-xs text-gray-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-white/10 file:text-white file:text-xs hover:file:bg-white/20"
                  />
                  <input
                    type="text"
                    value={posterUrl}
                    onChange={(e) => setPosterUrl(e.target.value)}
                    placeholder="Or enter poster image URL (https://...)"
                    className="w-full bg-[#080910] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>
            </div>

            {/* Backdrop Image Section */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1 flex items-center gap-1">
                <ImageIcon size={14} className="text-amber-400" /> Backdrop Banner Image (Horizontal 16:9)
              </label>
              <div className="flex items-center gap-3">
                {backdropUrl && (
                  <img src={backdropUrl} alt="Backdrop Preview" className="w-24 h-14 rounded object-cover border border-white/10" />
                )}
                <div className="flex-1 space-y-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleBackdropSelect}
                    className="text-xs text-gray-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-white/10 file:text-white file:text-xs hover:file:bg-white/20"
                  />
                  <input
                    type="text"
                    value={backdropUrl}
                    onChange={(e) => setBackdropUrl(e.target.value)}
                    placeholder="Or enter backdrop image URL (https://...)"
                    className="w-full bg-[#080910] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>
            </div>

            {/* Video File Section */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1 flex items-center gap-1">
                <FileVideo size={14} className="text-red-500" /> Video File / Stream URL ({type === 'series' ? 'Episode File' : 'Movie File'})
              </label>
              <div className="space-y-1.5">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoSelect}
                  className="text-xs text-gray-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-white/10 file:text-white file:text-xs hover:file:bg-white/20"
                />
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="Or enter video stream URL (.mp4, .m3u8, etc.)"
                  className="w-full bg-[#080910] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
              {videoFile && (
                <span className="text-[10px] text-emerald-400 block mt-1">New video: {videoFile.name}</span>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs shadow-xl shadow-red-600/40 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
            >
              <Save size={16} />
              <span>{isSaving ? 'Saving Changes...' : `Save ${type === 'series' ? 'TV Series' : 'Movie'} Changes`}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
