import React, { useState } from 'react';
import { Movie, Region } from '../types';
import { X, Dices, Sparkles, Globe, Star, Play, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RouletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  movies: Movie[];
  onOpenDetails: (movie: Movie) => void;
  onOpenTrailer: (movie: Movie) => void;
}

export const RouletteModal: React.FC<RouletteModalProps> = ({
  isOpen,
  onClose,
  movies,
  onOpenDetails,
  onOpenTrailer
}) => {
  const [selectedRegion, setSelectedRegion] = useState<Region>('All');
  const [isSpinning, setIsSpinning] = useState(false);
  const [chosenMovie, setChosenMovie] = useState<Movie | null>(null);

  if (!isOpen) return null;

  const eligibleMovies = movies.filter(m => selectedRegion === 'All' || m.region === selectedRegion);

  const handleSpin = () => {
    if (eligibleMovies.length === 0) return;
    setIsSpinning(true);
    setChosenMovie(null);

    let counter = 0;
    const interval = setInterval(() => {
      const randomM = eligibleMovies[Math.floor(Math.random() * eligibleMovies.length)];
      setChosenMovie(randomM);
      counter++;
      if (counter > 14) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 120);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="bg-[#0a0a0a] border border-[#222] rounded-sm max-w-lg w-full p-6 sm:p-8 relative shadow-2xl text-center space-y-6 text-[#F2F2F2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-[#161616] hover:bg-[#E50914] text-[#888] hover:text-white w-8 h-8 rounded-xs flex items-center justify-center border border-[#333] transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <div className="w-12 h-12 rounded-xs bg-[#161616] text-[#E50914] mx-auto flex items-center justify-center border border-[#333]">
            <Dices className={`w-6 h-6 ${isSpinning ? 'animate-spin' : ''}`} />
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-[#F2F2F2] display-type uppercase">Curator's Wheel</h3>
          <p className="text-[11px] mono-label text-[#888]">
            LET SERENDIPITY SELECT YOUR NEXT WORLD CINEMA MASTERPIECE.
          </p>
        </div>

        {/* Region Filter Option */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {(['All', 'Asia', 'Europe', 'Americas', 'Middle East & Africa'] as Region[]).map(reg => (
            <button
              key={reg}
              onClick={() => {
                setSelectedRegion(reg);
                setChosenMovie(null);
              }}
              className={`px-3 py-1 rounded-full mono-label text-[9px] uppercase font-bold transition ${
                selectedRegion === reg
                  ? 'bg-[#E50914] text-white shadow-sm'
                  : 'border border-[#333] text-[#888] hover:text-white hover:border-[#555]'
              }`}
            >
              {reg === 'All' ? 'GLOBAL' : reg.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Spin Box Display */}
        <div className="min-h-[220px] bg-[#111] rounded-xs border border-[#222] p-4 flex flex-col items-center justify-center relative overflow-hidden">
          {chosenMovie ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-3 w-full flex flex-col items-center"
            >
              <div className="w-20 h-28 rounded-xs overflow-hidden shadow-xl border border-[#333] bg-[#080808]">
                <img
                  src={chosenMovie.poster}
                  alt={chosenMovie.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center justify-center gap-1.5 mono-label text-[10px] text-[#E50914] font-bold mb-1">
                  <span>{chosenMovie.flagEmoji}</span>
                  <span>{chosenMovie.country.toUpperCase()} • {chosenMovie.year}</span>
                </div>
                <h4 className="text-lg font-black uppercase text-[#F2F2F2] line-clamp-1">{chosenMovie.title}</h4>
                <p className="text-[10px] mono-label text-[#888]">{chosenMovie.originalTitle}</p>
                <div className="flex items-center justify-center gap-2 mt-2 mono-label text-[10px] text-[#AAA]">
                  <span className="text-[#E50914] font-bold">★ {chosenMovie.rating}</span>
                  <span>•</span>
                  <span>{chosenMovie.genres.join(', ').toUpperCase()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => {
                    onOpenDetails(chosenMovie);
                    onClose();
                  }}
                  className="bg-[#E50914] hover:bg-[#c40811] text-white mono-label text-[10px] font-bold px-4 py-2 rounded-xs transition flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>VIEW DETAILS</span>
                </button>
                <button
                  onClick={() => {
                    onOpenTrailer(chosenMovie);
                    onClose();
                  }}
                  className="bg-[#161616] hover:bg-[#222] text-[#F2F2F2] mono-label text-[10px] font-bold px-4 py-2 rounded-xs border border-[#333] transition flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>TRAILER</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="text-[#666] space-y-2 py-4">
              <Globe className="w-10 h-10 mx-auto text-[#333]" />
              <p className="text-xs mono-label text-[#888]">SELECT A REGION AND DRAW A TITLED GEM.</p>
            </div>
          )}
        </div>

        {/* Spin Trigger CTA */}
        <button
          id="trigger-spin-btn"
          disabled={isSpinning}
          onClick={handleSpin}
          className="w-full bg-[#E50914] hover:bg-[#c40811] text-white mono-label font-bold text-xs py-3.5 rounded-xs shadow-xl shadow-[#E50914]/30 transition transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-wider"
        >
          <Dices className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
          <span>{isSpinning ? 'CURATING SELECTION...' : 'ROLL THE CINEMA WHEEL'}</span>
        </button>
      </motion.div>
    </div>
  );
};
