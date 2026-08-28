import React from 'react';
import { Search, Bookmark, Dices, X, Globe, Sparkles } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  savedCount: number;
  onOpenWatchlist: () => void;
  onOpenRoulette: () => void;
  showingWatchlistOnly: boolean;
  onToggleWatchlistFilter: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  savedCount,
  onOpenWatchlist,
  onOpenRoulette,
  showingWatchlistOnly,
  onToggleWatchlistFilter
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-[#222] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Eyebrow */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-pulse"></div>
              <span className="mono-label text-[#E50914] text-[10px] font-bold tracking-widest uppercase">
                World Cinema Archive — 2026
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-3xl sm:text-4xl font-black display-type accent-glow uppercase tracking-tight text-[#F2F2F2]">
                Global<span className="text-[#E50914]">Flix</span>
              </h1>
              <span className="hidden sm:inline-block text-[9px] mono-label text-[#666] border border-[#222] px-1.5 py-0.5 rounded-xs">
                EDITION 2.0
              </span>
            </div>
          </div>

          {/* Mobile Action Buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="mobile-roulette-btn"
              onClick={onOpenRoulette}
              title="Cinema Roulette"
              className="p-2 rounded-sm bg-[#111] border border-[#222] text-[#F2F2F2] hover:border-[#E50914] transition"
            >
              <Dices className="w-4 h-4 text-[#E50914]" />
            </button>
            <button
              id="watchlist-btn-mobile"
              onClick={onOpenWatchlist}
              className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-sm border transition ${
                showingWatchlistOnly
                  ? 'bg-[#E50914] text-white border-[#E50914]'
                  : 'bg-[#111] text-[#F2F2F2] border-[#222] hover:border-[#444]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${showingWatchlistOnly ? 'fill-white' : 'text-[#E50914]'}`} />
              <span className="mono-label text-[10px]">SAVED ({savedCount})</span>
            </button>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative w-full md:max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#666] pointer-events-none" />
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search films, directors, actors, countries, themes..."
            className="w-full bg-[#111] text-sm text-[#F2F2F2] placeholder-[#666] pl-10 pr-9 py-2.5 rounded-sm border border-[#222] focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914]/40 transition shadow-inner font-sans"
          />
          {searchQuery && (
            <button
              id="clear-search-btn"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#F2F2F2] p-0.5 rounded-sm"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Desktop Editorial Navigation & Actions */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-6">
            <button
              onClick={() => {
                if (showingWatchlistOnly) onToggleWatchlistFilter();
              }}
              className={`flex flex-col items-start transition group ${
                !showingWatchlistOnly ? 'border-b-2 border-[#E50914] pb-0.5' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <span className="mono-label text-[9px] text-[#666] group-hover:text-[#E50914]">01</span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F2F2F2]">Catalog</span>
            </button>

            <button
              id="desktop-roulette-btn"
              onClick={onOpenRoulette}
              className="flex flex-col items-start transition opacity-70 hover:opacity-100 group"
            >
              <span className="mono-label text-[9px] text-[#666] group-hover:text-[#E50914]">02</span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F2F2F2] flex items-center gap-1">
                <Dices className="w-3 h-3 text-[#E50914] group-hover:rotate-45 transition-transform" />
                Roulette
              </span>
            </button>

            <button
              id="watchlist-btn-desktop"
              onClick={onOpenWatchlist}
              className={`flex flex-col items-start transition group ${
                showingWatchlistOnly ? 'border-b-2 border-[#E50914] pb-0.5' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <span className="mono-label text-[9px] text-[#E50914]">03</span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F2F2F2] flex items-center gap-1.5">
                <Bookmark className="w-3 h-3 text-[#E50914]" />
                Library <span className="bg-[#E50914] text-white text-[9px] px-1.5 py-0.2 rounded-xs font-mono font-bold">{savedCount}</span>
              </span>
            </button>
          </nav>
        </div>

      </div>
    </header>
  );
};

