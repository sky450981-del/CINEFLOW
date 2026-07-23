import React, { useState } from 'react';
import {
  Tv,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Upload,
  Link as LinkIcon,
  Film,
  Play,
  Sparkles,
  CheckCircle2,
  Minus,
  Clock,
  User,
  Tag,
  Calendar,
  Clapperboard,
  Search,
  AlertCircle,
  X,
  Layers,
  Video,
  FileVideo,
  Image as ImageIcon
} from 'lucide-react';

import { useMovie } from '../context/MovieContext';
import { saveVideoBlob, deleteVideoBlob } from '../utils/storageDB';

const AVAILABLE_GENRES = [
  'Action', 'Comedy', 'Drama', 'Sci-Fi', 'Thriller',
  'Fantasy', 'Animation', 'Horror', 'Romance', 'Crime', 'Mystery', 'Adventure'
];

export const SeriesAdminManager = () => {
  const { allMovies, customMovies, addCustomMovie, updateCustomMovie, deleteCustomMovie } = useMovie();

  // Series List derived from global state
  const seriesList = allMovies.filter((m) => m.type === 'series' || m.category === 'series');
  const [expandedSeriesId, setExpandedSeriesId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeasonFilter, setSelectedSeasonFilter] = useState('all');

  // Notifications State
  const [toastMessage, setToastMessage] = useState(null);

  // Video Preview Modal State
  const [previewVideoUrl, setPreviewVideoUrl] = useState(null);
  const [previewVideoTitle, setPreviewVideoTitle] = useState('');

  // -------------------------------------------------------------
  // FORM 1 STATE: "Create Series"
  // -------------------------------------------------------------
  const [newSeriesTitle, setNewSeriesTitle] = useState('');
  const [newSeriesSynopsis, setNewSeriesSynopsis] = useState('');
  const [newSeriesGenres, setNewSeriesGenres] = useState(['Action', 'Fantasy']);
  const [newSeriesYear, setNewSeriesYear] = useState(new Date().getFullYear());
  const [newSeriesDirector, setNewSeriesDirector] = useState('');
  const [newSeriesCastInput, setNewSeriesCastInput] = useState('');

  // Poster Toggle ("Upload" vs "URL")
  const [posterInputMode, setPosterInputMode] = useState('upload'); // 'upload' | 'url'
  const [posterFile, setPosterFile] = useState(null);
  const [posterUrl, setPosterUrl] = useState('');
  const [posterPreview, setPosterPreview] = useState('');

  // -------------------------------------------------------------
  // FORM 2 STATE: "+ Add Episode" (nested inside Accordions)
  // -------------------------------------------------------------
  // Stores episode form inputs per seriesId to keep accordion forms independent
  const [episodeFormsState, setEpisodeFormsState] = useState({});

  const showToast = (msg, type = 'success') => {
    setToastMessage({ text: msg, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Helper to toggle genre selection for new series
  const handleToggleGenre = (genre) => {
    if (newSeriesGenres.includes(genre)) {
      setNewSeriesGenres(newSeriesGenres.filter((g) => g !== genre));
    } else {
      setNewSeriesGenres([...newSeriesGenres, genre]);
    }
  };

  // Handle Poster File Upload Selection
  const handlePosterFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPosterFile(file);
      const url = URL.createObjectURL(file);
      setPosterPreview(url);
    }
  };

  // Handle Poster URL Change
  const handlePosterUrlChange = (url) => {
    setPosterUrl(url);
    setPosterPreview(url);
  };

  // SUBMIT 1: Create Series Form Submission
  const handleCreateSeriesSubmit = (e) => {
    e.preventDefault();

    if (!newSeriesTitle.trim()) {
      showToast('Please enter a series title.', 'error');
      return;
    }

    const castArray = newSeriesCastInput
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const finalPoster =
      posterPreview ||
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop';

    const newSeriesObj = {
      id: `series-${Date.now()}`,
      title: newSeriesTitle.trim(),
      tagline: 'A CineVerse Original Series',
      overview: newSeriesSynopsis.trim() || 'No description provided.',
      synopsis: newSeriesSynopsis.trim() || 'No description provided.',
      type: 'series',
      category: 'series',
      genres: newSeriesGenres.length > 0 ? newSeriesGenres : ['Drama'],
      releaseYear: Number(newSeriesYear) || new Date().getFullYear(),
      director: newSeriesDirector.trim() || 'Unknown Director',
      cast: castArray.length > 0 ? castArray : ['Various Cast'],
      posterUrl: finalPoster,
      backdropUrl: finalPoster,
      rating: 8.5,
      imdbRating: '8.5',
      matchScore: 96,
      ageRating: 'TV-MA',
      duration: 'S1 : 0 Episodes',
      episodes: []
    };

    addCustomMovie(newSeriesObj);
    setExpandedSeriesId(newSeriesObj.id);

    // Reset Create Series Form
    setNewSeriesTitle('');
    setNewSeriesSynopsis('');
    setNewSeriesDirector('');
    setNewSeriesCastInput('');
    setPosterFile(null);
    setPosterUrl('');
    setPosterPreview('');

    showToast(`Series "${newSeriesObj.title}" successfully published to the app!`);
  };

  // Delete Series
  const handleDeleteSeries = (seriesId, seriesTitle) => {
    if (window.confirm(`Are you sure you want to delete "${seriesTitle}" and all its episodes?`)) {
      deleteCustomMovie(seriesId);
      showToast(`Deleted "${seriesTitle}"`, 'info');
    }
  };

  // -------------------------------------------------------------
  // Episode Form Helper State Management
  // -------------------------------------------------------------
  const getEpisodeForm = (seriesId) => {
    return (
      episodeFormsState[seriesId] || {
        season: 1,
        episodeNumber: 1,
        title: '',
        description: '',
        durationMinutes: 45,
        videoInputMode: 'upload', // 'upload' | 'url'
        videoFile: null,
        videoUrl: '',
        videoName: '',
        videoPreview: ''
      }
    );
  };

  const updateEpisodeForm = (seriesId, updates) => {
    setEpisodeFormsState((prev) => ({
      ...prev,
      [seriesId]: {
        ...getEpisodeForm(seriesId),
        ...updates
      }
    }));
  };

  // Handle Video File Select for Episode Form
  const handleEpisodeVideoFileChange = (seriesId, e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateEpisodeForm(seriesId, {
        videoFile: file,
        videoName: file.name,
        videoPreview: url
      });
    }
  };

  // SUBMIT 2: Add Episode Form Submission (Nested inside Accordion)
  const handleAddEpisodeSubmit = async (seriesId, e) => {
    e.preventDefault();
    const form = getEpisodeForm(seriesId);

    if (!form.title.trim()) {
      showToast('Please enter an episode title.', 'error');
      return;
    }

    const finalVideoUrl =
      form.videoInputMode === 'upload' ? form.videoPreview : form.videoUrl;

    if (!finalVideoUrl) {
      showToast('Please provide a video file or video URL for the episode.', 'error');
      return;
    }

    const epId = `ep-${Date.now()}`;

    // Persist episode video file to IndexedDB if a file was selected
    if (form.videoFile) {
      try {
        await saveVideoBlob(epId, form.videoFile, form.videoFile.name, form.videoFile.type);
      } catch (err) {
        console.warn('[CineVerse] Failed to store episode video in IndexedDB:', err);
      }
    }

    const newEpisode = {
      id: epId,
      season: Number(form.season) || 1,
      episodeNumber: Number(form.episodeNumber) || 1,
      title: form.title.trim(),
      description: form.description.trim() || 'No episode description.',
      durationMinutes: Number(form.durationMinutes) || 45,
      videoType: form.videoInputMode,
      videoName: form.videoName || (form.videoInputMode === 'url' ? 'External Video Stream' : 'Video File'),
      videoUrl: finalVideoUrl,
      streamUrl: finalVideoUrl
    };

    const targetSeries = seriesList.find((s) => s.id === seriesId);
    if (targetSeries) {
      const updatedEpisodes = [...(targetSeries.episodes || []), newEpisode];
      updateCustomMovie(seriesId, {
        episodes: updatedEpisodes,
        duration: `S${newEpisode.season} : ${updatedEpisodes.length} Episode${updatedEpisodes.length > 1 ? 's' : ''}`
      });
    }

    // Reset episode form for this series
    updateEpisodeForm(seriesId, {
      season: Number(form.season),
      episodeNumber: Number(form.episodeNumber) + 1,
      title: '',
      description: '',
      durationMinutes: 45,
      videoFile: null,
      videoUrl: '',
      videoName: '',
      videoPreview: ''
    });

    showToast(`Added Episode S${newEpisode.season}E${newEpisode.episodeNumber}: "${newEpisode.title}"!`);
  };

  // Delete Episode
  const handleDeleteEpisode = (seriesId, episodeId, epTitle) => {
    deleteVideoBlob(episodeId);
    const targetSeries = seriesList.find((s) => s.id === seriesId);
    if (targetSeries) {
      const remaining = (targetSeries.episodes || []).filter((ep) => ep.id !== episodeId);
      updateCustomMovie(seriesId, {
        episodes: remaining,
        duration: `S1 : ${remaining.length} Episode${remaining.length > 1 ? 's' : ''}`
      });
    }
      showToast(`Removed "${epTitle}"`, 'info');
  };

  // Filter series based on search query
  const filteredSeries = seriesList.filter((s) => {
    if (!s || !s.title) return false;
    const q = searchQuery.toLowerCase();
    const matchTitle = (s.title || '').toLowerCase().includes(q);
    const matchGenre = Array.isArray(s.genres) && s.genres.some((g) => g && g.toLowerCase().includes(q));
    const matchDirector = (s.director || '').toLowerCase().includes(q);
    return matchTitle || matchGenre || matchDirector;
  });

  return (
    <div className="min-h-screen bg-[#0d0b18] text-gray-100 p-4 sm:p-6 lg:p-8 font-sans selection:bg-purple-600 selection:text-white">
      {/* Top Header & Branding */}
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-900/30 pb-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/40 border border-purple-400/30">
              <Tv size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Series & Episodes Studio
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-900/60 text-purple-300 border border-purple-700/50 uppercase tracking-widest">
                  Admin Panel
                </span>
              </div>
              <p className="text-xs text-purple-300/70 mt-0.5">
                Manage Netflix-style original series, organize seasons, and attach episode video files.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-[#161325] border border-purple-900/40 text-xs text-purple-200 flex items-center gap-2">
              <Layers size={14} className="text-purple-400" />
              <span>Total Series: <strong className="text-white font-bold">{seriesList.length}</strong></span>
            </div>
          </div>
        </div>

        {/* Toast Notification Banner */}
        {toastMessage && (
          <div
            className={`p-4 rounded-2xl border text-sm font-semibold flex items-center justify-between shadow-2xl transition-all animate-fade-in ${toastMessage.type === 'error'
                ? 'bg-red-950/80 border-red-500/40 text-red-200'
                : toastMessage.type === 'info'
                  ? 'bg-purple-950/80 border-purple-500/40 text-purple-200'
                  : 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
              }`}
          >
            <div className="flex items-center gap-3">
              {toastMessage.type === 'error' ? (
                <AlertCircle size={20} className="text-red-400" />
              ) : (
                <CheckCircle2 size={20} className="text-emerald-400" />
              )}
              <span>{toastMessage.text}</span>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-gray-400 hover:text-white p-1"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* SECTION 1: "CREATE SERIES" FORM                                           */}
        {/* ========================================================================= */}
        <section className="bg-[#151224] rounded-3xl border border-purple-900/40 p-6 sm:p-8 shadow-2xl space-y-6 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-purple-900/30 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
                <Clapperboard size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Create Series</h2>
                <p className="text-xs text-purple-300/60">Publish a new TV series or Original Show to the catalog</p>
              </div>
            </div>
            <span className="text-xs text-purple-400/80 font-medium">Step 1 of 2</span>
          </div>

          <form onSubmit={handleCreateSeriesSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Core Info */}
              <div className="space-y-4">
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-purple-200 uppercase tracking-wider flex items-center justify-between">
                    <span>Series Title <span className="text-purple-400">*</span></span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newSeriesTitle}
                    onChange={(e) => setNewSeriesTitle(e.target.value)}
                    placeholder="e.g. Avatar: The Last Airbender"
                    className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl px-4 py-3 text-sm text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                  />
                </div>

                {/* Description (Synopsis) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                    Description (Synopsis)
                  </label>
                  <textarea
                    rows={3}
                    value={newSeriesSynopsis}
                    onChange={(e) => setNewSeriesSynopsis(e.target.value)}
                    placeholder="Write a compelling plot synopsis of the series..."
                    className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl p-3.5 text-sm text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
                  />
                </div>

                {/* Director & Release Year */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                      Director
                    </label>
                    <input
                      type="text"
                      value={newSeriesDirector}
                      onChange={(e) => setNewSeriesDirector(e.target.value)}
                      placeholder="e.g. Michael Dante DiMartino"
                      className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                      Release Year
                    </label>
                    <input
                      type="number"
                      value={newSeriesYear}
                      onChange={(e) => setNewSeriesYear(e.target.value)}
                      className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                {/* Cast (comma-separated) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                    Cast (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={newSeriesCastInput}
                    onChange={(e) => setNewSeriesCastInput(e.target.value)}
                    placeholder="Gordon Cormier, Kiawentiio, Ian Ousley, Dallas Liu"
                    className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Right Column: Genre Tags & Poster Image Box */}
              <div className="space-y-4">
                {/* Genre Tags */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-purple-200 uppercase tracking-wider flex items-center gap-1">
                    <Tag size={12} className="text-purple-400" />
                    <span>Genre Tags</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-[#0f0d19] border border-purple-900/40 max-h-[130px] overflow-y-auto">
                    {AVAILABLE_GENRES.map((genre) => {
                      const isSelected = newSeriesGenres.includes(genre);
                      return (
                        <button
                          type="button"
                          key={genre}
                          onClick={() => handleToggleGenre(genre)}
                          className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${isSelected
                              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30'
                              : 'bg-[#18142a] text-purple-300/60 hover:text-white border border-purple-900/30'
                            }`}
                        >
                          {isSelected ? '✓ ' : '+ '}{genre}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Poster Image Upload Box with Toggle */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-purple-200 uppercase tracking-wider flex items-center gap-1.5">
                      <ImageIcon size={14} className="text-purple-400" />
                      <span>Poster Image</span>
                    </label>

                    {/* "Upload" vs "URL" Toggle Buttons */}
                    <div className="flex bg-[#0f0d19] p-1 rounded-xl border border-purple-900/50 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setPosterInputMode('upload')}
                        className={`px-3 py-1 rounded-lg flex items-center gap-1 transition-all ${posterInputMode === 'upload'
                            ? 'bg-purple-600 text-white shadow-md'
                            : 'text-purple-400 hover:text-white'
                          }`}
                      >
                        <Upload size={12} />
                        <span>Upload File</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPosterInputMode('url')}
                        className={`px-3 py-1 rounded-lg flex items-center gap-1 transition-all ${posterInputMode === 'url'
                            ? 'bg-purple-600 text-white shadow-md'
                            : 'text-purple-400 hover:text-white'
                          }`}
                      >
                        <LinkIcon size={12} />
                        <span>Image URL</span>
                      </button>
                    </div>
                  </div>

                  {/* Upload Box Input Areas */}
                  <div className="p-4 rounded-2xl bg-[#0f0d19] border border-purple-900/50 space-y-3">
                    {posterInputMode === 'upload' ? (
                      <div className="relative border-2 border-dashed border-purple-900/60 hover:border-purple-500/60 rounded-xl p-5 text-center cursor-pointer transition-colors group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePosterFileChange}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="space-y-1 text-xs text-purple-300/70">
                          <Upload size={24} className="mx-auto text-purple-500 group-hover:scale-110 transition-transform" />
                          <p className="font-bold text-white">Click or Drag & Drop Poster Image</p>
                          <p className="text-[10px] text-purple-400/60">Supports PNG, JPG, WebP</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <input
                          type="url"
                          value={posterUrl}
                          onChange={(e) => handlePosterUrlChange(e.target.value)}
                          placeholder="https://images.unsplash.com/photo-..."
                          className="w-full bg-[#151224] border border-purple-900/50 rounded-xl px-3.5 py-2 text-xs text-white placeholder-purple-400/30 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    )}

                    {/* Poster Preview Box */}
                    {posterPreview && (
                      <div className="flex items-center gap-3 pt-2 border-t border-purple-900/30">
                        <img
                          src={posterPreview}
                          alt="Poster Preview"
                          className="w-12 h-16 rounded-lg object-cover border border-purple-500/40 shadow-md"
                        />
                        <div>
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 size={12} /> Poster Ready
                          </span>
                          <p className="text-[10px] text-purple-300/60 truncate max-w-[200px]">
                            {posterFile ? posterFile.name : 'Remote URL poster'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Create Series Submission CTA Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <Plus size={18} />
                <span>Publish New Series</span>
              </button>
            </div>
          </form>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: "MANAGE SERIES & EPISODES" ACCORDION LIST                      */}
        {/* ========================================================================= */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Film className="text-purple-400" size={22} />
                <span>Manage Series & Episodes</span>
              </h2>
              <p className="text-xs text-purple-300/60 mt-0.5">
                Click any series to expand its seasons, view episodes, or append new episodes.
              </p>
            </div>

            {/* Search Filter */}
            <div className="relative min-w-[240px]">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search series by title or genre..."
                className="w-full bg-[#151224] border border-purple-900/40 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Series Accordion List */}
          {filteredSeries.length === 0 ? (
            <div className="text-center py-16 bg-[#151224] rounded-3xl border border-purple-900/40 text-purple-300/60 space-y-3">
              <Tv size={36} className="mx-auto text-purple-500/40" />
              <p className="text-sm font-bold text-white">No series found matching your query.</p>
              <p className="text-xs">Use the "Create Series" form above to publish your first series!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSeries.map((series) => {
                const isExpanded = expandedSeriesId === series.id;

                const episodesList = series.episodes || [];
                const genresList = series.genres || [];

                // Unique Seasons count & Season numbers list
                const seasonNumbers = Array.from(
                  new Set(episodesList.map((ep) => ep.season))
                ).sort((a, b) => a - b);
                if (seasonNumbers.length === 0) seasonNumbers.push(1);

                const episodeForm = getEpisodeForm(series.id);

                return (
                  <div
                    key={series.id}
                    className={`rounded-3xl border transition-all duration-300 overflow-hidden ${isExpanded
                        ? 'bg-[#151224] border-purple-500/50 shadow-2xl shadow-purple-900/20'
                        : 'bg-[#120f21] border-purple-900/40 hover:border-purple-700/50'
                      }`}
                  >
                    {/* ACCORDION HEADER (Series Overview Card) */}
                    <div
                      onClick={() => setExpandedSeriesId(isExpanded ? null : series.id)}
                      className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer select-none group"
                    >
                      <div className="flex items-center gap-4">
                        {/* Poster Thumbnail */}
                        <div className="relative w-14 h-20 sm:w-16 sm:h-24 rounded-xl overflow-hidden bg-purple-950 flex-shrink-0 border border-purple-500/30 shadow-md group-hover:scale-105 transition-transform">
                          <img
                            src={series.posterUrl || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop'}
                            alt={series.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Title & Metadata */}
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-extrabold text-white group-hover:text-purple-300 transition-colors">
                              {series.title}
                            </h3>
                            <span className="text-xs text-purple-300/60 font-semibold">
                              ({series.releaseYear || 2026})
                            </span>
                          </div>

                          <p className="text-xs text-purple-200/70 line-clamp-1 max-w-xl">
                            {series.synopsis || series.overview || 'No synopsis available.'}
                          </p>

                          {/* Genre Badges & Episode Stats */}
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            {genresList.map((g) => (
                              <span
                                key={g}
                                className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-950/80 text-purple-300 border border-purple-800/40"
                              >
                                {g}
                              </span>
                            ))}

                            <span className="text-xs text-purple-400/80 font-medium ml-2">
                              • {seasonNumbers.length} Season{seasonNumbers.length !== 1 ? 's' : ''} | {episodesList.length} Episode{episodesList.length !== 1 ? 's' : ''}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Header Actions */}
                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteSeries(series.id, series.title);
                          }}
                          className="p-2.5 rounded-xl bg-purple-950/60 hover:bg-red-600/30 text-purple-400 hover:text-red-300 border border-purple-800/40 hover:border-red-500/40 transition-colors"
                          title="Delete Series"
                        >
                          <Trash2 size={16} />
                        </button>

                        <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30 group-hover:bg-purple-600 group-hover:text-white transition-all">
                          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </div>
                      </div>
                    </div>

                    {/* ACCORDION CONTENT (Expanded View) */}
                    {isExpanded && (
                      <div className="border-t border-purple-900/40 p-5 sm:p-7 space-y-8 bg-[#0e0c18]/80 animate-fade-in">
                        {/* SECTION A: LIST OF EXISTING EPISODES */}
                        <div className="space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-900/30 pb-3">
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                              <Layers size={16} className="text-purple-400" />
                              <span>Existing Episodes ({episodesList.length})</span>
                            </h4>
                          </div>

                          {episodesList.length === 0 ? (
                            <div className="p-6 rounded-2xl bg-[#151224] border border-purple-900/30 text-center text-xs text-purple-300/60">
                              No episodes added to this series yet. Fill out the form below to add your first episode!
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {episodesList.map((ep) => (
                                <div
                                  key={ep.id}
                                  className="p-4 rounded-2xl bg-[#151224] border border-purple-900/40 hover:border-purple-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                                >
                                  <div className="flex items-start gap-3.5">
                                    <div className="px-3 py-2 rounded-xl bg-gradient-to-br from-purple-900 to-indigo-950 border border-purple-700/50 text-white font-extrabold text-xs flex-shrink-0 flex items-center justify-center min-w-[56px] text-center shadow-md">
                                      S{ep.season}E{ep.episodeNumber}
                                    </div>

                                    <div className="space-y-1">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <h5 className="text-sm font-bold text-white">
                                          {ep.title}
                                        </h5>
                                        <span className="text-xs text-purple-300/60 font-mono flex items-center gap-1">
                                          <Clock size={12} /> {ep.durationMinutes} min
                                        </span>
                                      </div>

                                      <p className="text-xs text-purple-200/70 line-clamp-2 max-w-2xl">
                                        {ep.description}
                                      </p>

                                      <div className="flex items-center gap-2 text-[10px] text-purple-400/70 pt-0.5">
                                        <span className="px-2 py-0.5 rounded bg-purple-950 border border-purple-800/40">
                                          {ep.videoType === 'upload' || ep.videoType === 'file' ? '📁 Local Video File' : '🔗 Web Video Stream'}
                                        </span>
                                        {ep.videoName && <span>({ep.videoName})</span>}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Episode Actions */}
                                  <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setPreviewVideoUrl(ep.videoUrl);
                                        setPreviewVideoTitle(`S${ep.season}E${ep.episodeNumber}: ${ep.title}`);
                                      }}
                                      className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 text-xs font-bold flex items-center gap-1.5 transition-all"
                                    >
                                      <Play size={13} />
                                      <span>Preview</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleDeleteEpisode(series.id, ep.id, ep.title)}
                                      className="p-2 rounded-xl bg-purple-950/60 hover:bg-red-600/30 text-purple-400 hover:text-red-300 border border-purple-800/40 hover:border-red-500/40 transition-colors"
                                      title="Delete Episode"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* SECTION B: "+ ADD EPISODE" NESTED FORM */}
                        <div className="p-6 rounded-3xl bg-[#151224] border border-purple-500/30 shadow-xl space-y-5">
                          <div className="flex items-center gap-2 border-b border-purple-900/30 pb-3">
                            <Plus className="text-purple-400" size={18} />
                            <h4 className="text-sm font-bold text-white">
                              Add Episode to <span className="text-purple-300">"{series.title}"</span>
                            </h4>
                          </div>

                          <form onSubmit={(e) => handleAddEpisodeSubmit(series.id, e)} className="space-y-4">
                            {/* Season & Episode Counters */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                              {/* Season Counter Input */}
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                                  Season Number
                                </label>
                                <div className="flex items-center bg-[#0f0d19] border border-purple-900/50 rounded-xl overflow-hidden p-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateEpisodeForm(series.id, {
                                        season: Math.max(1, episodeForm.season - 1)
                                      })
                                    }
                                    className="p-2 text-purple-300 hover:text-white hover:bg-purple-900/50 rounded-lg transition-colors"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <input
                                    type="number"
                                    min="1"
                                    value={episodeForm.season}
                                    onChange={(e) =>
                                      updateEpisodeForm(series.id, {
                                        season: Math.max(1, parseInt(e.target.value) || 1)
                                      })
                                    }
                                    className="w-full text-center bg-transparent text-sm font-bold text-white focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateEpisodeForm(series.id, {
                                        season: episodeForm.season + 1
                                      })
                                    }
                                    className="p-2 text-purple-300 hover:text-white hover:bg-purple-900/50 rounded-lg transition-colors"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                              </div>

                              {/* Episode Number Counter Input */}
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                                  Episode Number
                                </label>
                                <div className="flex items-center bg-[#0f0d19] border border-purple-900/50 rounded-xl overflow-hidden p-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateEpisodeForm(series.id, {
                                        episodeNumber: Math.max(1, episodeForm.episodeNumber - 1)
                                      })
                                    }
                                    className="p-2 text-purple-300 hover:text-white hover:bg-purple-900/50 rounded-lg transition-colors"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <input
                                    type="number"
                                    min="1"
                                    value={episodeForm.episodeNumber}
                                    onChange={(e) =>
                                      updateEpisodeForm(series.id, {
                                        episodeNumber: Math.max(1, parseInt(e.target.value) || 1)
                                      })
                                    }
                                    className="w-full text-center bg-transparent text-sm font-bold text-white focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateEpisodeForm(series.id, {
                                        episodeNumber: episodeForm.episodeNumber + 1
                                      })
                                    }
                                    className="p-2 text-purple-300 hover:text-white hover:bg-purple-900/50 rounded-lg transition-colors"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                              </div>

                              {/* Episode Title */}
                              <div className="space-y-1.5 sm:col-span-2">
                                <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                                  Episode Title <span className="text-purple-400">*</span>
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={episodeForm.title}
                                  onChange={(e) =>
                                    updateEpisodeForm(series.id, { title: e.target.value })
                                  }
                                  placeholder="e.g. The Boy in the Iceberg"
                                  className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500"
                                />
                              </div>
                            </div>

                            {/* Episode Synopsis & Duration */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              <div className="space-y-1.5 sm:col-span-2">
                                <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                                  Description (Brief synopsis)
                                </label>
                                <input
                                  type="text"
                                  value={episodeForm.description}
                                  onChange={(e) =>
                                    updateEpisodeForm(series.id, { description: e.target.value })
                                  }
                                  placeholder="Short plot summary of this episode..."
                                  className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-purple-500"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                                  Duration (in minutes)
                                </label>
                                <input
                                  type="number"
                                  min="1"
                                  value={episodeForm.durationMinutes}
                                  onChange={(e) =>
                                    updateEpisodeForm(series.id, {
                                      durationMinutes: Math.max(1, parseInt(e.target.value) || 1)
                                    })
                                  }
                                  className="w-full bg-[#0f0d19] border border-purple-900/50 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                                />
                              </div>
                            </div>

                            {/* Video File Upload Box (with Upload vs URL toggle) */}
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <label className="text-xs font-bold text-purple-200 uppercase tracking-wider flex items-center gap-1.5">
                                  <Video size={14} className="text-purple-400" />
                                  <span>Episode Video File (.mp4 / .mkv)</span>
                                </label>

                                {/* Toggle Buttons for Episode Video */}
                                <div className="flex bg-[#0f0d19] p-1 rounded-xl border border-purple-900/50 text-[11px] font-bold">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateEpisodeForm(series.id, { videoInputMode: 'upload' })
                                    }
                                    className={`px-3 py-1 rounded-lg flex items-center gap-1 transition-all ${episodeForm.videoInputMode === 'upload'
                                        ? 'bg-purple-600 text-white shadow-md'
                                        : 'text-purple-400 hover:text-white'
                                      }`}
                                  >
                                    <Upload size={12} />
                                    <span>Upload File</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateEpisodeForm(series.id, { videoInputMode: 'url' })
                                    }
                                    className={`px-3 py-1 rounded-lg flex items-center gap-1 transition-all ${episodeForm.videoInputMode === 'url'
                                        ? 'bg-purple-600 text-white shadow-md'
                                        : 'text-purple-400 hover:text-white'
                                      }`}
                                  >
                                    <LinkIcon size={12} />
                                    <span>Video URL</span>
                                  </button>
                                </div>
                              </div>

                              <div className="p-4 rounded-2xl bg-[#0f0d19] border border-purple-900/50 space-y-3">
                                {episodeForm.videoInputMode === 'upload' ? (
                                  <div className="relative border-2 border-dashed border-purple-900/60 hover:border-purple-500/60 rounded-xl p-5 text-center cursor-pointer transition-colors group">
                                    <input
                                      type="file"
                                      accept="video/mp4,video/x-matroska,video/webm,video/*"
                                      onChange={(e) => handleEpisodeVideoFileChange(series.id, e)}
                                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    <div className="space-y-1 text-xs text-purple-300/70">
                                      <FileVideo size={24} className="mx-auto text-purple-500 group-hover:scale-110 transition-transform" />
                                      <p className="font-bold text-white">Choose or Drag & Drop .mp4 / .mkv File</p>
                                      <p className="text-[10px] text-purple-400/60">High definition video stream</p>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="space-y-2">
                                    <input
                                      type="url"
                                      value={episodeForm.videoUrl}
                                      onChange={(e) =>
                                        updateEpisodeForm(series.id, { videoUrl: e.target.value })
                                      }
                                      placeholder="https://commondatastorage.googleapis.com/.../sample.mp4"
                                      className="w-full bg-[#151224] border border-purple-900/50 rounded-xl px-3.5 py-2 text-xs text-white placeholder-purple-400/30 focus:outline-none focus:border-purple-500"
                                    />
                                  </div>
                                )}

                                {/* Video Preview File Badge */}
                                {(episodeForm.videoName || episodeForm.videoUrl) && (
                                  <div className="p-3 rounded-xl bg-[#151224] border border-purple-500/30 flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-2 truncate">
                                      <FileVideo size={16} className="text-purple-400 flex-shrink-0" />
                                      <span className="text-white font-bold truncate">
                                        {episodeForm.videoName || 'Remote Stream Ready'}
                                      </span>
                                    </div>
                                    <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                                      READY
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Explicit "+ Add Episode" Submission Button */}
                            <button
                              type="submit"
                              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2 active:scale-98"
                            >
                              <Plus size={16} />
                              <span>+ Add Episode</span>
                            </button>
                          </form>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* VIDEO PREVIEW MODAL */}
      {previewVideoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#151224] border border-purple-500/40 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-purple-900/40 pb-3">
              <h4 className="text-base font-extrabold text-white flex items-center gap-2">
                <Play className="text-purple-400" size={18} />
                <span>{previewVideoTitle}</span>
              </h4>
              <button
                onClick={() => setPreviewVideoUrl(null)}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-purple-900/40"
              >
                <X size={18} />
              </button>
            </div>

            <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-purple-900/50 shadow-inner">
              <video
                src={previewVideoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>

            <div className="text-right">
              <button
                onClick={() => setPreviewVideoUrl(null)}
                className="px-5 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-500 transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SeriesAdminManager;
