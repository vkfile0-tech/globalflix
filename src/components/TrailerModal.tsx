import React, { useEffect } from 'react';
import { Movie } from '../types';
import { X, Globe, Star, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface TrailerModalProps {
  movie: Movie | null;
  onClose: () => void;
  onOpenDetails: (movie: Movie) => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({
  movie,
  onClose,
  onOpenDetails
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#0a0a0a] border border-[#222] rounded-sm max-w-4xl w-full overflow-hidden shadow-2xl relative text-[#F2F2F2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 bg-[#0e0e0e] flex items-center justify-between border-b border-[#222]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-base">{movie.flagEmoji}</span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-black uppercase text-[#F2F2F2] truncate tracking-wide">
                {movie.title} ({movie.year}) // OFFICIAL TRAILER
              </h3>
              <p className="text-[10px] mono-label text-[#888] truncate">
                ORIGINAL: {movie.originalTitle} • DIR: {movie.director.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                onClose();
                onOpenDetails(movie);
              }}
              className="text-xs bg-[#161616] hover:bg-[#222] text-[#F2F2F2] px-3 py-1.5 rounded-xs border border-[#333] transition flex items-center gap-1 mono-label text-[10px] font-bold"
            >
              <Eye className="w-3.5 h-3.5 text-[#E50914]" />
              <span className="hidden sm:inline">EXPLORE ARCHIVE</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xs bg-[#161616] text-[#888] hover:text-white border border-[#333] transition"
              aria-label="Close trailer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${movie.trailerYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={`${movie.title} Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </motion.div>
    </div>
  );
};

