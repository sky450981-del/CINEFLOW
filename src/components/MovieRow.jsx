import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';

export const MovieRow = ({ title, movies }) => {
  const rowRef = useRef(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount = clientWidth * 0.75;
      rowRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-3 py-4 relative group/row">
      {/* Category Header */}
      <div className="flex items-center justify-between px-4 sm:px-8">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          {title}
        </h3>
        <span className="text-xs text-gray-400 font-medium hover:text-red-400 cursor-pointer">
          See All
        </span>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Scroll Left Button */}
        <button
          onClick={() => handleScroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 border border-white/10 hover:bg-red-600 hover:border-red-500 shadow-xl hidden md:flex"
          aria-label="Scroll Left"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Scrollable Items */}
        <div
          ref={rowRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar px-4 sm:px-8 py-2 scroll-smooth"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Scroll Right Button */}
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 border border-white/10 hover:bg-red-600 hover:border-red-500 shadow-xl hidden md:flex"
          aria-label="Scroll Right"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
};
