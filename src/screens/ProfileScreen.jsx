import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  Moon,
  Sun,
  Bookmark,
  Download,
  LogOut,
  Sparkles,
  Film,
  Check,
  Settings,
  Pencil,
  Save,
  X,
  CheckCircle2,
  Camera
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMovie } from '../context/MovieContext';

export const ProfileScreen = () => {
  const { user, logout, theme, toggleTheme, openAuthModal, toggleUserAdminRole, updateUserProfile } = useAuth();
  const { watchlist, downloads, setActiveTab } = useMovie();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [savedSuccessMsg, setSavedSuccessMsg] = useState('');

  if (!user) {
    return (
      <div className="text-center py-20 bg-[#10121d] rounded-3xl border border-white/5 space-y-4 max-w-md mx-auto my-10">
        <User size={48} className="mx-auto text-gray-500" />
        <h3 className="text-xl font-bold text-white">Sign In Required</h3>
        <p className="text-xs text-gray-400">
          Create an account or sign in to access your profile, manage light/dark theme settings, and save watchlists.
        </p>
        <button
          onClick={() => openAuthModal('login')}
          className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
        >
          Sign In / Create Account
        </button>
      </div>
    );
  }

  const handleAvatarSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    updateUserProfile({
      name: name.trim(),
      email: email.trim(),
      avatar: avatar || user.avatar
    });

    setSavedSuccessMsg('Profile updated successfully!');
    setTimeout(() => {
      setSavedSuccessMsg('');
      setIsEditingProfile(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-20 max-w-3xl mx-auto animate-fade-in">
      {/* Profile Card Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#11131f] border border-white/10 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative group">
            <img
              src={avatar || user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-red-600/40 shadow-xl"
            />
            {isEditingProfile && (
              <label className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center cursor-pointer opacity-90 hover:opacity-100 transition-opacity">
                <Camera size={20} className="text-white" />
                <input type="file" accept="image/*" onChange={handleAvatarSelect} className="hidden" />
              </label>
            )}
          </div>

          <div className="text-center sm:text-left space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-2xl font-black text-white">{user.name}</h2>
              {user.isAdmin ? (
                <span className="bg-red-600/20 text-red-400 border border-red-500/40 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck size={12} /> Admin Director
                </span>
              ) : (
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  Standard Cinephile
                </span>
              )}
            </div>

            <p className="text-xs text-gray-400">{user.email}</p>
            <p className="text-[11px] text-gray-500">Member since {user.joinedDate || '2026'}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setName(user.name);
                setEmail(user.email);
                setAvatar(user.avatar);
                setIsEditingProfile(!isEditingProfile);
              }}
              className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 hover:bg-amber-500 text-amber-400 hover:text-white font-semibold text-xs transition-colors flex items-center gap-1.5"
            >
              <Pencil size={14} />
              <span>{isEditingProfile ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>

            <button
              onClick={logout}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-red-600 hover:border-red-500 text-gray-300 hover:text-white font-semibold text-xs transition-colors flex items-center gap-1.5"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Inline Edit Form if Active */}
        {isEditingProfile && (
          <form onSubmit={handleSaveProfile} className="p-4 rounded-2xl bg-[#080910] border border-white/10 space-y-4 animate-fade-in">
            {savedSuccessMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 size={16} />
                <span>{savedSuccessMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Display Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-[#11131f] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#11131f] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">Avatar Image (Upload or URL)</label>
              <input
                type="text"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder="https://..."
                className="w-full bg-[#11131f] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 mb-2"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarSelect}
                className="text-xs text-gray-400 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:bg-white/10 file:text-white file:text-xs hover:file:bg-white/20"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsEditingProfile(false)}
                className="px-4 py-2 rounded-xl bg-white/5 text-gray-400 text-xs font-semibold hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-red-600/30"
              >
                <Save size={14} />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        )}

        {/* Activity Quick Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
          <div
            onClick={() => setActiveTab('watchlist')}
            className="p-4 rounded-2xl bg-[#090a10] border border-white/5 text-center cursor-pointer hover:border-red-500/40 transition-colors"
          >
            <Bookmark size={20} className="mx-auto text-red-500 mb-1" />
            <span className="text-lg font-bold text-white block">{watchlist.length}</span>
            <span className="text-[11px] text-gray-400">Watchlist Movies</span>
          </div>

          <div
            onClick={() => setActiveTab('downloads')}
            className="p-4 rounded-2xl bg-[#090a10] border border-white/5 text-center cursor-pointer hover:border-red-500/40 transition-colors"
          >
            <Download size={20} className="mx-auto text-emerald-400 mb-1" />
            <span className="text-lg font-bold text-white block">{downloads.length}</span>
            <span className="text-[11px] text-gray-400">Offline Downloads</span>
          </div>

          <div
            onClick={() => setActiveTab(user.isAdmin ? 'admin' : 'home')}
            className="p-4 rounded-2xl bg-[#090a10] border border-white/5 text-center cursor-pointer hover:border-red-500/40 transition-colors col-span-2 sm:col-span-1"
          >
            <Film size={20} className="mx-auto text-amber-400 mb-1" />
            <span className="text-lg font-bold text-white block">{user.isAdmin ? 'Full' : 'Standard'}</span>
            <span className="text-[11px] text-gray-400">Studio Access</span>
          </div>
        </div>
      </div>

      {/* Profile Settings & Preferences */}
      <div className="p-6 rounded-3xl bg-[#11131f] border border-white/10 shadow-2xl space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/5 pb-3">
          <Settings size={18} className="text-red-500" />
          <span>App Preferences & Settings</span>
        </h3>

        {/* Light & Dark Theme Switcher */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#090a10] border border-white/5">
          <div className="space-y-0.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              {theme === 'dark' ? <Moon size={16} className="text-indigo-400" /> : <Sun size={16} className="text-amber-400" />}
              <span>Appearance Theme</span>
            </h4>
            <p className="text-xs text-gray-400">
              Current mode: <strong className="text-white capitalize">{theme} Theme</strong>
            </p>
          </div>

          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all shadow-md"
          >
            {theme === 'dark' ? (
              <>
                <Sun size={14} className="text-amber-400" />
                <span>Switch to Light Mode</span>
              </>
            ) : (
              <>
                <Moon size={14} className="text-indigo-400" />
                <span>Switch to Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Admin Role Toggle (For Testing / Management) */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#090a10] border border-white/5">
          <div className="space-y-0.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck size={16} className="text-red-500" />
              <span>Admin Studio Access Role</span>
            </h4>
            <p className="text-xs text-gray-400">
              Enable Admin privileges to manage movie uploads & view user analytics
            </p>
          </div>

          <button
            onClick={() => toggleUserAdminRole(user.id)}
            className={`px-4 py-2 rounded-xl font-bold text-xs transition-all border ${
              user.isAdmin
                ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/30'
                : 'bg-white/5 border-white/10 text-gray-300 hover:text-white'
            }`}
          >
            {user.isAdmin ? 'Admin Active ✓' : 'Promote to Admin'}
          </button>
        </div>
      </div>
    </div>
  );
};
