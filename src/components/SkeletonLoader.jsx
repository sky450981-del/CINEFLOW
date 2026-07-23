import React from 'react';

export const MovieCardSkeleton = () => {
  return (
    <div className="w-[160px] sm:w-[200px] md:w-[240px] flex-shrink-0 rounded-xl overflow-hidden bg-[#13151f] border border-white/5 shadow-lg">
      {/* Poster image placeholder */}
      <div className="w-full h-[240px] sm:h-[300px] md:h-[340px] animate-shimmer bg-white/5" />
      {/* Card Info */}
      <div className="p-3 space-y-2">
        <div className="h-4 bg-white/10 rounded animate-shimmer w-3/4" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-3 bg-white/10 rounded animate-shimmer w-1/3" />
          <div className="h-3 bg-white/10 rounded animate-shimmer w-1/4" />
        </div>
      </div>
    </div>
  );
};

export const HeroSkeleton = () => {
  return (
    <div className="w-full h-[75vh] min-h-[500px] animate-shimmer bg-white/5 rounded-3xl relative overflow-hidden flex items-end p-6 md:p-12">
      <div className="space-y-4 max-w-xl w-full">
        <div className="h-6 w-32 bg-white/10 rounded" />
        <div className="h-12 w-3/4 bg-white/10 rounded" />
        <div className="h-16 w-full bg-white/10 rounded" />
        <div className="flex gap-4 pt-2">
          <div className="h-12 w-36 bg-white/10 rounded-xl" />
          <div className="h-12 w-36 bg-white/10 rounded-xl" />
        </div>
      </div>
    </div>
  );
};
