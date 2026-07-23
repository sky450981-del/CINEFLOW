import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { HERO_MOVIE, MOCK_MOVIES, INITIAL_REVIEWS } from '../data/mockData';
import { getVideoUrl } from '../utils/storageDB';

const MovieContext = createContext();

// ─── LocalStorage helpers ───────────────────────────────────────────

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`[CineVerse] localStorage write failed for "${key}":`, e.message);
  }
}

// ─── Merge logic ────────────────────────────────────────────────────
// Merges system default movies with user-uploaded movies already in storage.
// Default movies are identified by their hard-coded IDs (e.g. "m-1", "hero-cyber-pulse").
// Custom movies (uploaded by admin) have IDs starting with "custom-movie-".
// If a default movie is updated in code, the code version wins.

function buildDefaultMoviesMap() {
  const map = new Map();
  map.set(HERO_MOVIE.id, HERO_MOVIE);
  MOCK_MOVIES.forEach((m) => map.set(m.id, m));
  return map;
}

/**
 * Merges new default movies from mockData with whatever the user previously
 * had in localStorage, so that:
 *   - Updated default movies get their new metadata from code
 *   - User-uploaded custom movies are preserved from localStorage
 *   - Deleted default movies are removed
 */
function mergeCustomMoviesWithDefaults(storedCustom) {
  // Custom movies are user-uploaded; they are NOT in the defaults map.
  // We only keep custom movies that still parse correctly.
  return storedCustom.filter((m) => m && m.id && m.title);
}

// ─── Provider ───────────────────────────────────────────────────────

export const MovieProvider = ({ children }) => {
  // Custom user-uploaded movies, loaded from localStorage on init
  const [customMovies, setCustomMovies] = useState(() => {
    const stored = loadJSON('cineverse_custom_movies', []);
    return mergeCustomMoviesWithDefaults(stored);
  });

  // Combine default mock movies and custom uploaded movies.
  // Default movies always come from code; custom movies from localStorage/state.
  const allMovies = [...customMovies, HERO_MOVIE, ...MOCK_MOVIES];

  // Watchlist state
  const [watchlist, setWatchlist] = useState(() =>
    loadJSON('cineverse_watchlist', [HERO_MOVIE, MOCK_MOVIES[0]])
  );

  // Offline Downloads state
  const [downloads, setDownloads] = useState(() =>
    loadJSON('cineverse_downloads', [MOCK_MOVIES[1]])
  );

  // Stream views analytics count
  const [streamViewsCount, setStreamViewsCount] = useState(() => {
    try {
      return Number(localStorage.getItem('cineverse_stream_views') || 14820);
    } catch {
      return 14820;
    }
  });

  // Movie reviews state — merge stored reviews with any new INITIAL_REVIEWS keys
  const [reviewsMap, setReviewsMap] = useState(() => {
    const stored = loadJSON('cineverse_reviews', null);
    if (!stored) return INITIAL_REVIEWS;
    // Merge: keep stored reviews, but add any new default review keys that aren't stored yet
    const merged = { ...stored };
    Object.keys(INITIAL_REVIEWS).forEach((movieId) => {
      if (!merged[movieId]) {
        merged[movieId] = INITIAL_REVIEWS[movieId];
      }
    });
    return merged;
  });

  // Movie Player Modal State
  const [activePlayerMovie, setActivePlayerMovie] = useState(null);

  // Active Selected Movie for Detail View
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  // Search and Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Navigation screen state
  const [activeTab, setActiveTab] = useState('home');

  // ─── Persist to localStorage on state changes ───────────────────

  useEffect(() => { saveJSON('cineverse_downloads', downloads); }, [downloads]);
  useEffect(() => {
    try { localStorage.setItem('cineverse_stream_views', streamViewsCount.toString()); } catch {}
  }, [streamViewsCount]);

  useEffect(() => {
    // When persisting custom movies, strip any stale blob: URLs from streamUrl
    // (blob URLs die on page reload). The video blob is in IndexedDB; on next load,
    // the player will re-create a fresh blob URL from IndexedDB.
    const serializable = customMovies.map((m) => ({
      ...m,
      streamUrl: m.streamUrl && m.streamUrl.startsWith('blob:')
        ? '__INDEXED_DB__'   // sentinel: video is in IndexedDB
        : m.streamUrl
    }));
    saveJSON('cineverse_custom_movies', serializable);
  }, [customMovies]);

  useEffect(() => { saveJSON('cineverse_watchlist', watchlist); }, [watchlist]);
  useEffect(() => { saveJSON('cineverse_reviews', reviewsMap); }, [reviewsMap]);

  // ─── Custom movie CRUD ──────────────────────────────────────────

  const addCustomMovie = useCallback((newMovie) => {
    setCustomMovies((prev) => [newMovie, ...prev]);
  }, []);

  const updateCustomMovie = useCallback((movieId, updates) => {
    setCustomMovies((prev) =>
      prev.map((m) => (m.id === movieId ? { ...m, ...updates } : m))
    );
  }, []);

  const deleteCustomMovie = useCallback((movieId) => {
    setCustomMovies((prev) => prev.filter((m) => m.id !== movieId));
    setWatchlist((prev) => prev.filter((m) => m.id !== movieId));
    setDownloads((prev) => prev.filter((m) => m.id !== movieId));
    // Note: the caller should also call deleteVideoBlob(movieId) from storageDB
  }, []);

  // ─── Watchlist ──────────────────────────────────────────────────

  const toggleWatchlist = useCallback((movie) => {
    setWatchlist((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      return exists
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie];
    });
  }, []);

  const isInWatchlist = useCallback((movieId) => {
    return watchlist.some((m) => m.id === movieId);
  }, [watchlist]);

  // ─── Downloads ──────────────────────────────────────────────────

  const toggleDownload = useCallback((movie) => {
    setDownloads((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      if (exists) return prev.filter((m) => m.id !== movie.id);
      return [...prev, {
        ...movie,
        downloadSize: movie.videoSize || '1.8 GB',
        downloadedAt: 'Just now'
      }];
    });
  }, []);

  const isDownloaded = useCallback((movieId) => {
    return downloads.some((m) => m.id === movieId);
  }, [downloads]);

  // ─── Reviews ────────────────────────────────────────────────────

  const addReview = useCallback((movieId, { rating, comment, userName, userAvatar }) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      userName: userName || 'Anonymous Cinephile',
      userAvatar: userAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      rating: Number(rating),
      comment,
      date: 'Just now'
    };
    setReviewsMap((prev) => ({
      ...prev,
      [movieId]: [newReview, ...(prev[movieId] || [])]
    }));
  }, []);

  const getMovieReviews = useCallback((movieId) => {
    return reviewsMap[movieId] || [];
  }, [reviewsMap]);

  // ─── Player ─────────────────────────────────────────────────────

  const openPlayer = useCallback(async (movie) => {
    let movieToPlay = { ...movie };

    // If the stream URL is the IndexedDB sentinel or a stale blob, resolve from IndexedDB
    if (!movieToPlay.streamUrl ||
        movieToPlay.streamUrl === '__INDEXED_DB__' ||
        movieToPlay.streamUrl.startsWith('blob:')) {
      const stored = await getVideoUrl(movieToPlay.id);
      if (stored) {
        movieToPlay.streamUrl = stored.url;
      }
      // If IndexedDB also has nothing, the player's fallback logic will handle it
    }

    setActivePlayerMovie(movieToPlay);
    setStreamViewsCount((prev) => prev + 1);
  }, []);

  const closePlayer = useCallback(() => {
    setActivePlayerMovie(null);
  }, []);

  // ─── Navigation ─────────────────────────────────────────────────

  const viewMovieDetail = useCallback((movie) => {
    setSelectedMovieId(movie.id);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const getMovieById = useCallback((id) => {
    return allMovies.find((m) => m.id === id) || HERO_MOVIE;
  }, [allMovies]);

  // ─── Context value ──────────────────────────────────────────────

  return (
    <MovieContext.Provider
      value={{
        allMovies,
        customMovies,
        heroMovie: HERO_MOVIE,
        addCustomMovie,
        updateCustomMovie,
        deleteCustomMovie,
        watchlist,
        toggleWatchlist,
        isInWatchlist,
        downloads,
        toggleDownload,
        isDownloaded,
        streamViewsCount,
        reviewsMap,
        addReview,
        getMovieReviews,
        activePlayerMovie,
        openPlayer,
        closePlayer,
        selectedMovieId,
        viewMovieDetail,
        getMovieById,
        searchQuery,
        setSearchQuery,
        selectedGenre,
        setSelectedGenre,
        activeTab,
        setActiveTab
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovie = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovie must be used within a MovieProvider');
  }
  return context;
};
