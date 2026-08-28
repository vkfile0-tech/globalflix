import React from 'react';
import { Movie } from '../types';
import { Star, Bookmark, Play, Eye, Trophy, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface MovieCardProps {
  movie: Movie;
  isSaved: boolean;
  onToggleBookmark: (movieId: number) => void;
  onOpenDetails: (movie: Movie) => void;
  onOpenTrailer: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isSaved,
  onToggleBookmark,
  onOpenDetails,
  onOpenTrailer
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-[#111] rounded-sm overflow-hidden border border-[#222] hover:border-[#555] transition-all duration-300 flex flex-col cursor-pointer movie-card shadow-lg hover:shadow-2xl"
      onClick={() => onOpenDetails(movie)}
    >
      {/* Poster Media Box */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#0a0a0a]">
        <img
          src={movie.poster}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />

        {/* Gradient Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/30 to-transparent opacity-85 group-hover:opacity-70 transition-opacity" />

        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5 bg-[#080808]/90 text-[10px] mono-label font-bold text-[#E50914] px-2 py-0.5 border border-[#333]">
          <span>{movie.flagEmoji}</span>
          <span className="truncate max-w-[85px] uppercase">{movie.country}</span>
        </div>

        {/* Quick Bookmark Button */}
        <button
          id={`bookmark-btn-${movie.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(movie.id);
          }}
          title={isSaved ? 'Remove from saved' : 'Save to watchlist'}
          className={`absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-xs flex items-center justify-center transition-all ${
            isSaved
              ? 'bg-[#E50914] text-white border border-[#E50914]'
              : 'bg-[#080808]/85 text-[#888] hover:text-white border border-[#333] hover:border-[#666]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
        </button>

        {/* Quick Trailer Play Button overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenTrailer(movie);
            }}
            className="pointer-events-auto w-11 h-11 rounded-full bg-[#E50914] hover:bg-[#b50710] text-white flex items-center justify-center shadow-xl shadow-[#E50914]/50 transition-transform transform group-hover:scale-100 scale-75 active:scale-95"
            title="Play Trailer"
          >
            <Play className="w-4 h-4 fill-white ml-0.5" />
          </button>
        </div>

        {/* Title overlay in lower image area */}
        <div className="absolute bottom-2.5 left-3 right-3 z-10">
          <h4 className="text-sm sm:text-base font-black uppercase text-[#F2F2F2] group-hover:text-[#E50914] transition-colors line-clamp-1">
            {movie.title}
          </h4>
          <p className="text-[10px] text-[#888] mono-label truncate">
            {movie.originalTitle}
          </p>
        </div>
      </div>

      {/* Movie Details Info Card Bottom */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-3 bg-[#111]">
        <div>
          {/* Metadata Meta Line */}
          <div className="flex items-center justify-between text-[10px] mono-label text-[#666] mb-1">
            <span>{movie.year} • {movie.runtimeMinutes}M</span>
            <span className="text-[#888]">{movie.genres[0].toUpperCase()}</span>
          </div>

          <p className="text-xs text-[#888] line-clamp-2 leading-relaxed font-light mt-1">
            {movie.synopsis}
          </p>
        </div>

        {/* Bottom Specs & Explore CTA */}
        <div className="pt-2.5 border-t border-[#222] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#F2F2F2]">
              {movie.rating}/10
            </span>
            <span className="bg-[#222] text-[#AAA] text-[9px] px-1.5 py-0.2 rounded-xs font-mono uppercase">
              {movie.language.split(' ')[0]}
            </span>
          </div>

          <button
            id={`view-details-${movie.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(movie);
            }}
            className="flex items-center gap-1 mono-label text-[10px] font-bold text-[#E50914] hover:text-white group-hover:underline underline-offset-4"
          >
            <Eye className="w-3 h-3" />
            <span>DETAILS</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

