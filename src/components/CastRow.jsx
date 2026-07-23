import React from 'react';

export const CastRow = ({ cast = [] }) => {
  if (!cast || cast.length === 0) return null;

  return (
    <div className="space-y-3 py-2">
      <h3 className="text-lg font-bold text-white flex items-center gap-2">
        <span>Top Cast & Characters</span>
      </h3>
      <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
        {cast.map((actor) => (
          <div
            key={actor.id}
            className="flex-shrink-0 w-28 text-center group cursor-pointer"
          >
            <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-white/10 group-hover:border-red-500 transition-colors shadow-lg bg-[#1a1d2d]">
              <img
                src={actor.avatar}
                alt={actor.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <h5 className="mt-2 text-xs font-semibold text-gray-200 group-hover:text-red-400 truncate">
              {actor.name}
            </h5>
            <p className="text-[11px] text-gray-400 truncate">
              {actor.character}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
