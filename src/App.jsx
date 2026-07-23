import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { MovieProvider, useMovie } from './context/MovieContext';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { AuthModal } from './components/AuthModal';
import { HomeScreen } from './screens/HomeScreen';
import { MovieDetailScreen } from './screens/MovieDetailScreen';
import { WatchlistScreen } from './screens/WatchlistScreen';
import { SearchScreen } from './screens/SearchScreen';
import { AdminScreen } from './screens/AdminScreen';
import { DownloadsScreen } from './screens/DownloadsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { Film, Heart, Globe, Share2, Sparkles } from 'lucide-react';

const MainContent = () => {
  const { activeTab } = useMovie();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 flex-1">
      {activeTab === 'home' && <HomeScreen />}
      {activeTab === 'detail' && <MovieDetailScreen />}
      {activeTab === 'watchlist' && <WatchlistScreen />}
      {activeTab === 'search' && <SearchScreen />}
      {activeTab === 'admin' && <AdminScreen />}
      {activeTab === 'downloads' && <DownloadsScreen />}
      {activeTab === 'profile' && <ProfileScreen />}
    </main>
  );
};

const Footer = () => {
  return (
    <footer className="w-full bg-[#07080c] border-t border-white/5 py-12 px-4 sm:px-8 mt-12 text-gray-500 text-xs mb-14 md:mb-0">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white">
              <Film size={18} />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Cine<span className="text-red-600">Verse</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-6 font-medium text-gray-400">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#help" className="hover:text-white transition-colors">Help Center</a>
            <a href="#admin" className="hover:text-white transition-colors">Admin Portal</a>
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            <Globe size={16} className="hover:text-white cursor-pointer transition-colors" />
            <Share2 size={16} className="hover:text-white cursor-pointer transition-colors" />
            <Sparkles size={16} className="hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} CineVerse Inc. All Rights Reserved. Mobile Responsive Movie Discovery & Streaming.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart size={12} className="text-red-500 fill-red-500" />
            <span>for cinema lovers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export function App() {
  return (
    <AuthProvider>
      <MovieProvider>
        <div className="min-h-screen bg-[#090a0f] text-gray-100 dark:bg-[#090a0f] dark:text-gray-100 font-sans antialiased flex flex-col justify-between selection:bg-red-600 selection:text-white transition-colors duration-300">
          <Navbar />
          <MainContent />
          <Footer />
          <MobileNav />
          <VideoPlayerModal />
          <AuthModal />
        </div>
      </MovieProvider>
    </AuthProvider>
  );
}

export default App;
