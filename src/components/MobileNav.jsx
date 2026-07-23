import React from 'react';
import { Home, Search, Bookmark, Download, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMovie } from '../context/MovieContext';

export const MobileNav = () => {
  const { user, openAuthModal } = useAuth();
  const { activeTab, setActiveTab, watchlist, downloads } = useMovie();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#090a0f]/90 backdrop-blur-xl border-t border-white/10 px-4 py-2">
      <div className="flex justify-around items-center">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'home' ? 'text-red-500' : 'text-gray-400'
          }`}
        >
          <Home size={18} />
          <span className="text-[10px] font-semibold">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'search' ? 'text-red-500' : 'text-gray-400'
          }`}
        >
          <Search size={18} />
          <span className="text-[10px] font-semibold">Search</span>
        </button>

        <button
          onClick={() => setActiveTab('downloads')}
          className={`relative flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'downloads' ? 'text-red-500' : 'text-gray-400'
          }`}
        >
          <Download size={18} />
          <span className="text-[10px] font-semibold">Downloads</span>
          {downloads.length > 0 && (
            <span className="absolute -top-1 right-2 bg-emerald-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {downloads.length}
            </span>
          )}
        </button>

        {user && user.isAdmin && (
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'admin' ? 'text-red-500 font-bold' : 'text-gray-400'
            }`}
          >
            <ShieldCheck size={18} />
            <span className="text-[10px] font-semibold">Admin</span>
          </button>
        )}

        <button
          onClick={() => (user ? setActiveTab('profile') : openAuthModal('login'))}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'profile' ? 'text-red-500 font-bold' : 'text-gray-400'
          }`}
        >
          {user ? (
            <img src={user.avatar} alt={user.name} className="w-4 h-4 rounded-full object-cover border border-white/20" />
          ) : (
            <User size={18} />
          )}
          <span className="text-[10px] font-semibold">{user ? 'Profile' : 'Sign In'}</span>
        </button>
      </div>
    </div>
  );
};
