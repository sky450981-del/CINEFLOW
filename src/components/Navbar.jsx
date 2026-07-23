import React from 'react';
import { Film, Search, Bookmark, Download, User, LogOut, ShieldCheck, Moon, Sun, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMovie } from '../context/MovieContext';

export const Navbar = () => {
  const { user, logout, openAuthModal, theme, toggleTheme } = useAuth();
  const { watchlist, downloads, activeTab, setActiveTab, searchQuery, setSearchQuery, customMovies } = useMovie();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (e.target.value.trim() && activeTab !== 'search') {
      setActiveTab('search');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090a0f]/85 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/40 group-hover:scale-105 transition-transform">
            <Film size={22} className="text-white" />
          </div>
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white group-hover:text-red-400 transition-colors">
            Cine<span className="text-red-600">Verse</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-300">
          <button
            onClick={() => setActiveTab('home')}
            className={`transition-colors ${
              activeTab === 'home' ? 'text-red-500 font-bold' : 'hover:text-white'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => setActiveTab('search')}
            className={`transition-colors ${
              activeTab === 'search' ? 'text-red-500 font-bold' : 'hover:text-white'
            }`}
          >
            Discover & Search
          </button>

          <button
            onClick={() => setActiveTab('watchlist')}
            className={`flex items-center gap-1.5 transition-colors ${
              activeTab === 'watchlist' ? 'text-red-500 font-bold' : 'hover:text-white'
            }`}
          >
            <span>Watchlist</span>
            {watchlist.length > 0 && (
              <span className="bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {watchlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('downloads')}
            className={`flex items-center gap-1.5 transition-colors ${
              activeTab === 'downloads' ? 'text-red-500 font-bold' : 'hover:text-white'
            }`}
          >
            <Download size={14} />
            <span>Downloads</span>
            {downloads.length > 0 && (
              <span className="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {downloads.length}
              </span>
            )}
          </button>

          {/* Admin Studio Link - Only visible if user is logged in as Admin */}
          {user && user.isAdmin && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all ${
                activeTab === 'admin'
                  ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/30'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <ShieldCheck size={14} className="text-red-400" />
              <span>Admin Studio</span>
            </button>
          )}
        </nav>

        {/* Search Bar Input */}
        <div className="relative flex-1 max-w-xs hidden sm:block">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search movies, genres, actors..."
            className="w-full bg-[#131522] border border-white/10 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
          />
        </div>

        {/* User Auth Section & Theme Toggle */}
        <div className="flex items-center gap-3">
          {/* Quick Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-indigo-400" />}
          </button>

          {user ? (
            <div
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-2.5 bg-[#131522] border border-white/10 px-3 py-1.5 rounded-full cursor-pointer hover:border-red-500/40 transition-colors"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover border border-white/20"
              />
              <span className="text-xs font-semibold text-gray-200 hidden lg:inline max-w-[100px] truncate">
                {user.name}
              </span>
              {user.isAdmin && (
                <span className="bg-red-600/30 text-red-400 text-[9px] font-bold px-1.5 py-0.2 rounded-full hidden lg:inline">
                  ADMIN
                </span>
              )}
            </div>
          ) : (
            <button
              onClick={() => openAuthModal('login')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/30 transition-all active:scale-95"
            >
              <User size={14} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
