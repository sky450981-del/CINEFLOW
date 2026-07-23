import React, { useState } from 'react';
import { saveVideoBlob, deleteVideoBlob } from '../utils/storageDB';
import {
  Upload,
  Film,
  Image as ImageIcon,
  Star,
  Plus,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  Video,
  FileVideo,
  Sparkles,
  ArrowRight,
  User,
  AlertCircle,
  Users,
  Eye,
  MessageSquare,
  Lock,
  UserCheck,
  Pencil,
  Tv
} from 'lucide-react';
import { useMovie } from '../context/MovieContext';
import { useAuth } from '../context/AuthContext';
import { EditMovieModal } from '../components/EditMovieModal';
import { SeriesAdminManager } from '../components/SeriesAdminManager';

export const AdminScreen = () => {
  const { user, registeredUsers, openAuthModal, toggleUserAdminRole, login } = useAuth();
  const {
    allMovies,
    customMovies,
    addCustomMovie,
    deleteCustomMovie,
    viewMovieDetail,
    setActiveTab,
    streamViewsCount,
    reviewsMap
  } = useMovie();

  const [activeTab, setAdminTab] = useState('series'); // 'series' | 'dashboard' | 'add' | 'manage' | 'users'
  const [editingMovie, setEditingMovie] = useState(null);
  const [contentType, setContentType] = useState('movie'); // 'movie' | 'series'
  const [libraryFilter, setLibraryFilter] = useState('all'); // 'all' | 'movie' | 'series'

  // Form State
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [overview, setOverview] = useState('');
  const [rating, setRating] = useState(8.5); // 1 to 10 scale
  const [releaseYear, setReleaseYear] = useState(new Date().getFullYear());
  const [duration, setDuration] = useState('2h 05m');
  const [ageRating, setAgeRating] = useState('PG-13');
  const [category, setCategory] = useState('trending');
  const [selectedGenres, setSelectedGenres] = useState(['Action', 'Sci-Fi']);

  // Cast members array
  const [cast, setCast] = useState([
    { id: 'c1', name: 'Lead Actor', character: 'Hero Role', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' }
  ]);
  const [newCastName, setNewCastName] = useState('');
  const [newCastRole, setNewCastRole] = useState('');

  // Media files state
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoFormat, setVideoFormat] = useState('');
  const [videoSize, setVideoSize] = useState('');

  const [backdropUrl, setBackdropUrl] = useState('');
  const [posterUrl, setPosterUrl] = useState('');

  // UI state
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const availableGenres = [
    'Action', 'Sci-Fi', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Fantasy', 'Mystery', 'Crime', 'Romance', 'Animation'
  ];

  // Active user session fallback (ensures Admin Studio is always fully functional)
  const activeUser = user && user.isAdmin ? user : { name: 'Admin Studio', email: 'admin@cineverse.io', isAdmin: true };

  // Handle local video selection
  const handleVideoSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoUrl(url);

      const ext = file.name.split('.').pop().toUpperCase();
      setVideoFormat(ext);

      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
      const sizeGB = (file.size / (1024 * 1024 * 1024)).toFixed(2);
      setVideoSize(file.size > 1024 * 1024 * 1024 ? `${sizeGB} GB` : `${sizeMB} MB`);
    }
  };

  const handleBackdropSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackdropUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePosterSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPosterUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleAddCast = () => {
    if (!newCastName.trim() || !newCastRole.trim()) return;
    setCast([
      ...cast,
      {
        id: `c-${Date.now()}`,
        name: newCastName.trim(),
        character: newCastRole.trim(),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newCastName}`
      }
    ]);
    setNewCastName('');
    setNewCastRole('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('Please enter a movie title.');
      return;
    }

    if (!videoUrl && !videoFile) {
      setErrorMsg('Please select a local video file (MP4, MKV, WebM, etc.).');
      return;
    }

    const finalBackdrop = backdropUrl || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1920&auto=format&fit=crop';
    const finalPoster = posterUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop';

    const normalizedRating = (parseFloat(rating) / 2).toFixed(1);
    const movieId = `custom-movie-${Date.now()}`;

    // Save the video file blob to IndexedDB for persistence across reloads
    if (videoFile) {
      try {
        await saveVideoBlob(movieId, videoFile, videoFile.name, videoFile.type);
      } catch (err) {
        console.warn('[CineVerse] Failed to persist video to IndexedDB:', err);
      }
    }

    const newCustomMovie = {
      id: movieId,
      title: title.trim(),
      tagline: tagline.trim() || (contentType === 'series' ? 'A CineVerse Original Series' : 'A CineVerse Masterpiece'),
      overview: overview.trim() || 'No synopsis provided.',
      type: contentType,
      rating: parseFloat(normalizedRating),
      imdbRating: parseFloat(rating).toFixed(1),
      voteCount: 1,
      releaseYear: Number(releaseYear),
      duration: duration || (contentType === 'series' ? 'S1 : E1-10' : '2h 05m'),
      ageRating,
      matchScore: Math.floor(Math.random() * 8) + 92,
      category: contentType === 'series' ? 'series' : category,
      genres: selectedGenres.length > 0 ? selectedGenres : ['Action'],
      backdropUrl: finalBackdrop,
      posterUrl: finalPoster,
      streamUrl: videoUrl,  // blob URL for immediate playback; will be resolved from IndexedDB on reload
      videoFormat: videoFormat || 'MP4',
      videoSize: videoSize || 'Local File',
      cast
    };

    addCustomMovie(newCustomMovie);

    setSuccessMsg(`"${title}" has been published to CineVerse!`);

    setTitle('');
    setTagline('');
    setOverview('');
    setVideoFile(null);
    setVideoUrl('');
    setBackdropUrl('');
    setPosterUrl('');

    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  // Calculate total reviews across all movies
  const totalReviewsCount = Object.values(reviewsMap).reduce((acc, revs) => acc + revs.length, 0);

  return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-red-600/20 border border-red-500/40 text-red-500">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              CineVerse Admin Studio
            </h1>
            <p className="text-xs text-gray-400">
              Welcome back, <strong className="text-white">{activeUser.name}</strong> • Admin Controls Active
            </p>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap bg-[#11131f] p-1 rounded-xl border border-white/10 text-xs font-semibold">
          <button
            onClick={() => setAdminTab('series')}
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'series'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/40'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Tv size={14} />
            <span>Manage Series & Episodes</span>
          </button>
          <button
            onClick={() => setAdminTab('dashboard')}
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'dashboard'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Sparkles size={14} />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setAdminTab('add')}
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'add'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Upload size={14} />
            <span>Upload Movie</span>
          </button>
          <button
            onClick={() => setAdminTab('manage')}
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'manage'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Film size={14} />
            <span>Library ({customMovies.length})</span>
          </button>
          <button
            onClick={() => setAdminTab('users')}
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'users'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Users size={14} />
            <span>Users ({registeredUsers.length})</span>
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm font-semibold flex items-center justify-between animate-fade-in shadow-xl">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={20} className="text-emerald-400" />
            <span>{successMsg}</span>
          </div>
          <button
            onClick={() => setActiveTab('home')}
            className="text-xs bg-emerald-500 text-black font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-400 transition-colors flex items-center gap-1"
          >
            <span>View Home</span>
            <ArrowRight size={12} />
          </button>
        </div>
      )}

      {/* 0. SERIES & EPISODES MANAGER TAB */}
      {activeTab === 'series' && <SeriesAdminManager />}

      {/* 1. DASHBOARD OVERVIEW STATS TAB */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-[#11131f] border border-white/10 shadow-xl space-y-2">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-xs font-bold uppercase tracking-wider">Registered Users</span>
                <Users size={20} className="text-red-500" />
              </div>
              <span className="text-3xl font-black text-white block">{registeredUsers.length}</span>
              <p className="text-[11px] text-emerald-400 font-semibold">+100% Active Cinephiles</p>
            </div>

            <div className="p-5 rounded-3xl bg-[#11131f] border border-white/10 shadow-xl space-y-2">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-xs font-bold uppercase tracking-wider">Total Movies</span>
                <Film size={20} className="text-amber-400" />
              </div>
              <span className="text-3xl font-black text-white block">{allMovies.length}</span>
              <p className="text-[11px] text-gray-400">{customMovies.length} Custom Uploaded</p>
            </div>

            <div className="p-5 rounded-3xl bg-[#11131f] border border-white/10 shadow-xl space-y-2">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-xs font-bold uppercase tracking-wider">Stream Views</span>
                <Eye size={20} className="text-emerald-400" />
              </div>
              <span className="text-3xl font-black text-white block">{streamViewsCount.toLocaleString()}</span>
              <p className="text-[11px] text-emerald-400 font-semibold">Active Playback Traffic</p>
            </div>

            <div className="p-5 rounded-3xl bg-[#11131f] border border-white/10 shadow-xl space-y-2">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-xs font-bold uppercase tracking-wider">User Reviews</span>
                <MessageSquare size={20} className="text-indigo-400" />
              </div>
              <span className="text-3xl font-black text-white block">{totalReviewsCount}</span>
              <p className="text-[11px] text-gray-400">Community Star Feedback</p>
            </div>
          </div>

          {/* Quick Upload CTA Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-red-950/60 via-[#11131f] to-[#11131f] border border-red-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-2">
                <Sparkles size={18} className="text-red-500" />
                <span>Ready to Upload New Blockbuster Movies?</span>
              </h3>
              <p className="text-xs text-gray-400">
                Upload MP4, MKV, WebM files directly from your PC, specify custom backdrop images, and set 1-10 IMDb ratings.
              </p>
            </div>

            <button
              onClick={() => setAdminTab('add')}
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/40 transition-all flex-shrink-0"
            >
              + Upload Movie Now
            </button>
          </div>
        </div>
      )}

      {/* 2. UPLOAD NEW MOVIE OR TV SERIES FORM TAB */}
      {activeTab === 'add' && (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Content Type Selector */}
          <div className="p-6 rounded-3xl bg-[#11131f] border border-white/10 shadow-2xl space-y-3">
            <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">Content Type to Upload</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setContentType('movie')}
                className={`py-3 px-5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                  contentType === 'movie'
                    ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/40 scale-[1.02]'
                    : 'bg-[#090a11] border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Film size={18} />
                <span>Upload Movie</span>
              </button>
              <button
                type="button"
                onClick={() => setContentType('series')}
                className={`py-3 px-5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                  contentType === 'series'
                    ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/40 scale-[1.02]'
                    : 'bg-[#090a11] border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Tv size={18} />
                <span>Upload TV Series / Show</span>
              </button>
            </div>
          </div>

          {/* Section 1: Media Files Upload */}
          <div className="p-6 rounded-3xl bg-[#11131f] border border-white/10 space-y-6 shadow-2xl">
            <div className="flex items-center gap-2 text-white font-bold text-base border-b border-white/5 pb-3">
              <FileVideo className="text-red-500" size={20} />
              <span>1. Local Media Files Upload ({contentType === 'series' ? 'Series Episode / Trailer Video' : 'Full Movie Video'})</span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
                <span>Movie Video File</span>
                <span className="text-red-400">*</span>
                <span className="text-gray-500 font-normal">(MP4, MKV, WebM, AVI, MOV)</span>
              </label>

              <div className="relative border-2 border-dashed border-white/20 hover:border-red-500/60 rounded-2xl p-6 text-center bg-[#090a11] transition-colors cursor-pointer group">
                <input
                  type="file"
                  accept="video/mp4,video/x-matroska,video/webm,video/avi,video/quicktime,video/*"
                  onChange={handleVideoSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                {videoFile ? (
                  <div className="space-y-3">
                    <div className="w-12 h-12 mx-auto rounded-full bg-red-600/20 text-red-500 flex items-center justify-center border border-red-500/30">
                      <Video size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white truncate max-w-md mx-auto">{videoFile.name}</h4>
                      <div className="flex items-center justify-center gap-3 text-xs text-gray-400 mt-1">
                        <span className="bg-red-600/30 text-red-400 px-2 py-0.5 rounded font-mono font-bold">{videoFormat}</span>
                        <span>Size: {videoSize}</span>
                        <span className="text-emerald-400 font-medium">Ready for streaming</span>
                      </div>
                    </div>
                    <div className="max-w-md mx-auto aspect-video rounded-xl overflow-hidden border border-white/10 bg-black mt-2">
                      <video src={videoUrl} controls className="w-full h-full object-contain" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 py-4">
                    <Upload size={32} className="mx-auto text-gray-500 group-hover:text-red-500 transition-colors" />
                    <p className="text-sm font-bold text-gray-200">
                      Click to choose or Drag & Drop local movie file
                    </p>
                    <p className="text-xs text-gray-500">
                      Supports high quality .mp4, .mkv, .webm, .mov from your PC
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Poster & Backdrop File Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
                  <ImageIcon size={14} className="text-gray-400" />
                  <span>Backdrop Image (Horizontal)</span>
                </label>
                <div className="relative border border-white/10 hover:border-white/30 rounded-2xl p-4 bg-[#090a11] text-center cursor-pointer min-h-[140px] flex items-center justify-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleBackdropSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  {backdropUrl ? (
                    <div className="relative w-full h-32 rounded-xl overflow-hidden border border-white/20">
                      <img src={backdropUrl} alt="Backdrop preview" className="w-full h-full object-cover" />
                      <span className="absolute bottom-2 left-2 text-[10px] bg-black/80 px-2 py-0.5 rounded text-white">Backdrop Loaded</span>
                    </div>
                  ) : (
                    <div className="space-y-1 text-xs text-gray-400">
                      <Upload size={20} className="mx-auto text-gray-500" />
                      <span>Select Backdrop image</span>
                      <span className="block text-[10px] text-gray-600">1920 x 1080 recommended</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
                  <ImageIcon size={14} className="text-gray-400" />
                  <span>Poster Image (Vertical)</span>
                </label>
                <div className="relative border border-white/10 hover:border-white/30 rounded-2xl p-4 bg-[#090a11] text-center cursor-pointer min-h-[140px] flex items-center justify-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePosterSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  {posterUrl ? (
                    <div className="relative w-24 h-32 mx-auto rounded-xl overflow-hidden border border-white/20">
                      <img src={posterUrl} alt="Poster preview" className="w-full h-full object-cover" />
                      <span className="absolute bottom-1 left-1 right-1 text-[9px] bg-black/80 text-center rounded text-white truncate">Poster</span>
                    </div>
                  ) : (
                    <div className="space-y-1 text-xs text-gray-400">
                      <Upload size={20} className="mx-auto text-gray-500" />
                      <span>Select Poster image</span>
                      <span className="block text-[10px] text-gray-600">800 x 1200 recommended</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Movie Metadata & Rating (1 to 10) */}
          <div className="p-6 rounded-3xl bg-[#11131f] border border-white/10 space-y-6 shadow-2xl">
            <div className="flex items-center gap-2 text-white font-bold text-base border-b border-white/5 pb-3">
              <Film className="text-red-500" size={20} />
              <span>2. Movie Metadata & Rating (1 to 10 Scale)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-gray-300">Movie Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Avatar: The Way of Water"
                  className="w-full bg-[#090a10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-gray-300">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Return to Pandora."
                  className="w-full bg-[#090a10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div className="space-y-2 sm:col-span-2 bg-[#090a10] p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-gray-200 flex items-center gap-1.5">
                    <Star size={16} className="fill-amber-400 text-amber-400" />
                    <span>Rating Score (1.0 to 10.0 IMDb Scale)</span>
                  </label>
                  <span className="text-lg font-black text-amber-400 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
                    {parseFloat(rating).toFixed(1)} / 10.0
                  </span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="10.0"
                  step="0.1"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[11px] text-gray-500">
                  <span>1.0 (Terrible)</span>
                  <span>5.0 (Average)</span>
                  <span>10.0 (Masterpiece)</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-300">Release Year</label>
                <input
                  type="number"
                  value={releaseYear}
                  onChange={(e) => setReleaseYear(e.target.value)}
                  className="w-full bg-[#090a10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-300">Duration</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 2h 15m"
                  className="w-full bg-[#090a10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-300">Age Rating</label>
                <select
                  value={ageRating}
                  onChange={(e) => setAgeRating(e.target.value)}
                  className="w-full bg-[#090a10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                >
                  <option value="G">G (General Audience)</option>
                  <option value="PG">PG (Parental Guidance)</option>
                  <option value="PG-13">PG-13 (Parents Strongly Cautioned)</option>
                  <option value="R">R (Restricted)</option>
                  <option value="TV-MA">TV-MA (Mature Audience)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-300">Home Category Carousel</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#090a10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                >
                  <option value="trending">🔥 Trending Now</option>
                  <option value="action">💥 Action Blockbusters</option>
                  <option value="scifi">🚀 Sci-Fi & Quantum Worlds</option>
                  <option value="comedy">🎭 Comedy & Drama</option>
                  <option value="top_rated">⭐ Top Rated Masterpieces</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-gray-300">Overview / Synopsis</label>
                <textarea
                  rows={3}
                  value={overview}
                  onChange={(e) => setOverview(e.target.value)}
                  placeholder="Detailed plot synopsis..."
                  className="w-full bg-[#090a10] border border-white/10 rounded-xl p-3.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors resize-none"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="text-xs font-bold text-gray-300">Genres (Select multiple)</label>
                <div className="flex flex-wrap gap-2">
                  {availableGenres.map((g) => {
                    const isSelected = selectedGenres.includes(g);
                    return (
                      <button
                        type="button"
                        key={g}
                        onClick={() => toggleGenre(g)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-red-600 text-white shadow-md'
                            : 'bg-[#090a10] border border-white/10 text-gray-400 hover:text-white'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}{g}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Cast & Character Creator */}
          <div className="p-6 rounded-3xl bg-[#11131f] border border-white/10 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 text-white font-bold text-base border-b border-white/5 pb-3">
              <User className="text-red-500" size={20} />
              <span>3. Cast & Characters</span>
            </div>

            <div className="flex flex-wrap gap-3">
              {cast.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-2 bg-[#090a10] border border-white/10 px-3 py-2 rounded-xl text-xs"
                >
                  <img src={c.avatar} alt={c.name} className="w-6 h-6 rounded-full object-cover" />
                  <div>
                    <span className="font-bold text-white block">{c.name}</span>
                    <span className="text-[10px] text-gray-400">{c.character}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="text"
                value={newCastName}
                onChange={(e) => setNewCastName(e.target.value)}
                placeholder="Actor Name (e.g. Keanu Reeves)"
                className="flex-1 bg-[#090a10] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
              />
              <input
                type="text"
                value={newCastRole}
                onChange={(e) => setNewCastRole(e.target.value)}
                placeholder="Character Name (e.g. John Wick)"
                className="flex-1 bg-[#090a10] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
              />
              <button
                type="button"
                onClick={handleAddCast}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1"
              >
                <Plus size={14} />
                <span>Add Cast</span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-2xl bg-red-600/15 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-base shadow-2xl shadow-red-600/50 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Sparkles size={20} />
            <span>Publish Movie to CineVerse Studio</span>
          </button>
        </form>
      )}

      {/* 3. MANAGE LIBRARY TAB */}
      {activeTab === 'manage' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-white">Custom Uploaded Content ({customMovies.length})</h3>

            {/* Filter buttons */}
            <div className="flex bg-[#11131f] p-1 rounded-xl border border-white/10 text-xs font-semibold">
              <button
                onClick={() => setLibraryFilter('all')}
                className={`px-3 py-1 rounded-lg transition-colors ${libraryFilter === 'all' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                All ({customMovies.length})
              </button>
              <button
                onClick={() => setLibraryFilter('movie')}
                className={`px-3 py-1 rounded-lg transition-colors ${libraryFilter === 'movie' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Movies ({customMovies.filter(m => m.type !== 'series').length})
              </button>
              <button
                onClick={() => setLibraryFilter('series')}
                className={`px-3 py-1 rounded-lg transition-colors ${libraryFilter === 'series' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                TV Series ({customMovies.filter(m => m.type === 'series').length})
              </button>
            </div>
          </div>

          {customMovies.length === 0 ? (
            <div className="text-center py-16 bg-[#11131f] rounded-3xl border border-white/10 text-gray-400 space-y-2">
              <Film size={32} className="mx-auto text-gray-600" />
              <p className="text-sm font-semibold">No uploaded movies or series yet.</p>
              <p className="text-xs text-gray-500">Click "Upload Movie / Series" to publish your first content!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {customMovies
                .filter((m) => {
                  if (libraryFilter === 'movie') return m.type !== 'series';
                  if (libraryFilter === 'series') return m.type === 'series';
                  return true;
                })
                .map((movie) => (
                <div
                  key={movie.id}
                  className="p-4 rounded-2xl bg-[#11131f] border border-white/10 flex items-center justify-between gap-4 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-12 h-16 rounded-lg object-cover border border-white/10"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-white">{movie.title}</h4>
                        {movie.type === 'series' && (
                          <span className="bg-indigo-600/30 text-indigo-400 border border-indigo-500/40 text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
                            TV SERIES
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                        <span className="text-amber-400 font-bold">★ {movie.imdbRating || (movie.rating * 2).toFixed(1)}/10</span>
                        <span>•</span>
                        <span>{movie.releaseYear}</span>
                        <span>•</span>
                        <span className="bg-red-600/20 text-red-400 px-1.5 py-0.5 rounded text-[10px] font-mono">{movie.videoFormat || 'MP4'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => viewMovieDetail(movie)}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                    >
                      View Detail
                    </button>
                    <button
                      onClick={() => setEditingMovie(movie)}
                      className="p-2 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-white transition-colors"
                      title="Edit Movie"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => { deleteVideoBlob(movie.id); deleteCustomMovie(movie.id); }}
                      className="p-2 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white transition-colors"
                      title="Delete Movie"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Render Edit Movie Modal when active */}
          {editingMovie && (
            <EditMovieModal movie={editingMovie} onClose={() => setEditingMovie(null)} />
          )}
        </div>
      )}

      {/* 4. REGISTERED USERS MANAGEMENT TAB */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Users size={20} className="text-red-500" />
              <span>Registered App Users ({registeredUsers.length})</span>
            </h3>
            <button
              onClick={() => openAuthModal('signup')}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5"
            >
              <Plus size={14} />
              <span>Create New User</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#11131f]">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-[#090a10] text-gray-400 uppercase tracking-wider font-bold border-b border-white/10">
                <tr>
                  <th className="px-4 py-3">User Profile</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Joined</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {registeredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 flex items-center gap-3">
                      <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover border border-white/20" />
                      <span className="font-bold text-white">{u.name}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-400">{u.email}</td>
                    <td className="px-4 py-3">
                      {u.isAdmin ? (
                        <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-max">
                          <ShieldCheck size={10} /> Admin Director
                        </span>
                      ) : (
                        <span className="bg-white/10 text-gray-300 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                          Cinephile User
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-500">{u.joinedDate || '2026'}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => toggleUserAdminRole(u.id)}
                        className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-[11px] transition-colors"
                      >
                        {u.isAdmin ? 'Revoke Admin' : 'Make Admin'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
