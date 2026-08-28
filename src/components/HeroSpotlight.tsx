import React, { useState, useEffect } from 'react';
import { Movie } from '../types';
import { Play, Bookmark, Trophy, Star, Clock, Globe, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroSpotlightProps {
  movies: Movie[];
  onOpenDetails: (movie: Movie) => void;
  onOpenTrailer: (movie: Movie) => void;
  isSaved: (movieId: number) => boolean;
  onToggleBookmark: (movieId: number) => void;
}

export const HeroSpotlight: React.FC<HeroSpotlightProps> = ({
  movies,
  onOpenDetails,
  onOpenTrailer,
  isSaved,
  onToggleBookmark
}) => {
  const featuredMovies = movies.filter(m => m.featured);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (featuredMovies.length <= 1 || isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % featuredMovies.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [featuredMovies.length, isHovered]);

  if (featuredMovies.length === 0) return null;

  const current = featuredMovies[currentIndex];
  const saved = isSaved(current.id);

  return (
    <div 
      className="relative w-full rounded-sm overflow-hidden border border-[#222] bg-[#080808] mb-10 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[460px] md:min-h-[520px] w-full flex flex-col justify-end p-6 sm:p-10 md:p-14 overflow-hidden border-l-4 border-[#E50914]"
        >
          {/* Backdrop Image with High Contrast Gradients */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105 group-hover:scale-100 opacity-60"
            style={{ backgroundImage: `url(${current.backdrop || current.poster})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-transparent" />

          {/* Content Container */}
          <div className="relative z-10 max-w-3xl">
            {/* Top Eyebrow & Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="mono-label text-[10px] text-[#E50914] font-bold tracking-widest uppercase bg-[#111] px-2.5 py-1 border border-[#E50914]/40">
                ★ FEATURED SPOTLIGHT
              </span>

              <span className="mono-label text-[10px] text-[#F2F2F2] border border-[#333] bg-[#080808]/80 px-2.5 py-1">
                {current.flagEmoji} {current.country.toUpperCase()}
              </span>

              <span className="mono-label text-[10px] text-[#888] border border-[#222] bg-[#080808]/80 px-2.5 py-1">
                {current.year} • {current.runtimeMinutes}M • {current.genres[0].toUpperCase()}
              </span>

              <span className="mono-label text-[10px] text-white font-bold bg-[#E50914] px-2 py-0.5">
                {current.rating} / 10
              </span>
            </div>

            {/* Title with Bold Display Typography */}
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-[#F2F2F2] display-type accent-glow uppercase tracking-tight mb-2">
              {current.title}
            </h2>

            {/* Original Title */}
            <p className="text-xs sm:text-sm mono-label text-[#888] tracking-widest uppercase mb-4">
              ORIGINAL: <span className="text-[#F2F2F2] font-serif italic normal-case tracking-normal">{current.originalTitle}</span> — DIRECTED BY <span className="text-[#F2F2F2]">{current.director.toUpperCase()}</span>
            </p>

            {/* Awards teaser */}
            {current.awards && current.awards.length > 0 && (
              <div className="inline-flex items-center gap-2 text-xs mono-label text-[#E50914] border-l-2 border-[#E50914] pl-3 py-0.5 mb-4 bg-[#111]/80">
                <Trophy className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                <span className="truncate uppercase font-bold text-[11px]">{current.awards[0]}</span>
              </div>
            )}

            {/* Synopsis */}
            <p className="text-[#BBB] text-sm md:text-base line-clamp-2 md:line-clamp-3 mb-8 max-w-2xl font-light leading-relaxed">
              {current.synopsis}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                id={`hero-play-trailer-${current.id}`}
                onClick={() => onOpenTrailer(current)}
                className="flex items-center gap-2 bg-[#E50914] hover:bg-[#c40811] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-sm shadow-lg shadow-[#E50914]/20 transition active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Watch Trailer</span>
              </button>

              <button
                id={`hero-view-details-${current.id}`}
                onClick={() => onOpenDetails(current)}
                className="border border-[#444] hover:border-white bg-[#111] hover:bg-white hover:text-black text-[#F2F2F2] font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-sm transition"
              >
                Explore Archive
              </button>

              <button
                id={`hero-bookmark-${current.id}`}
                onClick={() => onToggleBookmark(current.id)}
                title={saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
                className={`p-3.5 rounded-sm border transition ${
                  saved 
                    ? 'bg-[#E50914] text-white border-[#E50914]' 
                    : 'bg-[#111] text-[#888] border-[#333] hover:text-white hover:border-[#666]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Index / Indicators */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 bg-[#111] px-4 py-2 border border-[#222] rounded-sm">
        <button
          onClick={() => setCurrentIndex(prev => (prev === 0 ? featuredMovies.length - 1 : prev - 1))}
          className="text-[#666] hover:text-white transition"
          aria-label="Previous Featured Film"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="mono-label text-[10px] text-[#F2F2F2] font-bold">
          0{currentIndex + 1} <span className="text-[#555]">/</span> 0{featuredMovies.length}
        </span>

        <button
          onClick={() => setCurrentIndex(prev => (prev + 1) % featuredMovies.length)}
          className="text-[#666] hover:text-white transition"
          aria-label="Next Featured Film"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

