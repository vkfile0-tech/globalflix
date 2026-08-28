import React from 'react';
import { Region, SortOption } from '../types';
import { GENRE_OPTIONS, LANGUAGE_OPTIONS, DECADE_OPTIONS } from '../data/movies';
import { Filter, Trophy, ArrowUpDown, X, Globe2, Sparkles } from 'lucide-react';

interface FilterBarProps {
  currentRegion: Region;
  onRegionChange: (region: Region) => void;
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
  selectedDecade: string;
  onDecadeChange: (decade: string) => void;
  awardWinnersOnly: boolean;
  onToggleAwardWinners: () => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  movieCount: number;
  totalMovies: number;
  onResetFilters: () => void;
  showingWatchlistOnly: boolean;
  onResetWatchlistView?: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  currentRegion,
  onRegionChange,
  selectedGenre,
  onGenreChange,
  selectedLanguage,
  onLanguageChange,
  selectedDecade,
  onDecadeChange,
  awardWinnersOnly,
  onToggleAwardWinners,
  sortOption,
  onSortChange,
  movieCount,
  totalMovies,
  onResetFilters,
  showingWatchlistOnly,
  onResetWatchlistView
}) => {
  const regions: { label: string; value: Region; hint?: string }[] = [
    { label: 'All Regions', value: 'All' },
    { label: 'Asia', value: 'Asia', hint: 'KR, JP, IN, HK' },
    { label: 'Europe', value: 'Europe', hint: 'FR, IT, ES, DE' },
    { label: 'Americas', value: 'Americas', hint: 'BR, MX, AR, US' },
    { label: 'Middle East & Africa', value: 'Middle East & Africa', hint: 'LB, SN, JO' },
    { label: 'Oceania', value: 'Oceania', hint: 'AU, NZ' }
  ];

  const hasActiveFilters =
    currentRegion !== 'All' ||
    selectedGenre !== 'All' ||
    selectedLanguage !== 'All' ||
    selectedDecade !== 'All' ||
    awardWinnersOnly ||
    showingWatchlistOnly;

  return (
    <div className="space-y-4 mb-8">
      {/* 1. Region Navigation Pill Bar with Bold Typography */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#222] pb-3">
        <div className="flex items-center gap-2">
          <span className="mono-label text-[10px] text-[#666]">EXPLORE TERRITORIES //</span>
        </div>
        <div className="overflow-x-auto pb-1 scrollbar-none">
          <div className="flex items-center gap-2 min-w-max" id="region-tags">
            {regions.map(r => {
              const isActive = currentRegion === r.value && !showingWatchlistOnly;
              return (
                <button
                  key={r.value}
                  data-region={r.value}
                  onClick={() => {
                    if (showingWatchlistOnly && onResetWatchlistView) {
                      onResetWatchlistView();
                    }
                    onRegionChange(r.value);
                  }}
                  className={`region-btn flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-tighter transition-all ${
                    isActive
                      ? 'bg-[#E50914] text-white shadow-md shadow-[#E50914]/30'
                      : 'border border-[#333] text-[#aaa] hover:bg-white hover:text-black hover:border-white'
                  }`}
                >
                  <span>{r.label}</span>
                  {r.hint && (
                    <span className={`text-[9px] px-1 py-0.2 rounded-full font-mono ${isActive ? 'bg-black/30 text-white' : 'text-[#666]'}`}>
                      {r.hint}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Secondary Filter & Sort Control Bar */}
      <div className="bg-[#0e0e0e] p-3.5 sm:p-4 rounded-sm border border-[#222] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Dropdowns & Accolades Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Genre */}
          <div className="relative">
            <select
              id="genre-select"
              value={selectedGenre}
              onChange={(e) => onGenreChange(e.target.value)}
              className="bg-[#161616] hover:bg-[#1a1a1a] text-[#F2F2F2] text-xs mono-label pl-3 pr-7 py-2 rounded-xs border border-[#2c2c2c] focus:outline-none focus:border-[#E50914] appearance-none cursor-pointer transition uppercase"
            >
              {GENRE_OPTIONS.map(genre => (
                <option key={genre} value={genre} className="bg-[#111] text-white">
                  {genre === 'All' ? 'GENRE: ALL' : `GENRE: ${genre.toUpperCase()}`}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#666]">
              <ArrowUpDown className="w-3 h-3" />
            </div>
          </div>

          {/* Language */}
          <div className="relative">
            <select
              id="language-select"
              value={selectedLanguage}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="bg-[#161616] hover:bg-[#1a1a1a] text-[#F2F2F2] text-xs mono-label pl-3 pr-7 py-2 rounded-xs border border-[#2c2c2c] focus:outline-none focus:border-[#E50914] appearance-none cursor-pointer transition uppercase"
            >
              {LANGUAGE_OPTIONS.map(lang => (
                <option key={lang.value} value={lang.value} className="bg-[#111] text-white">
                  {lang.value === 'All' ? 'LANG: ALL' : `LANG: ${lang.value.toUpperCase()}`}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#666]">
              <ArrowUpDown className="w-3 h-3" />
            </div>
          </div>

          {/* Decade */}
          <div className="relative">
            <select
              id="decade-select"
              value={selectedDecade}
              onChange={(e) => onDecadeChange(e.target.value)}
              className="bg-[#161616] hover:bg-[#1a1a1a] text-[#F2F2F2] text-xs mono-label pl-3 pr-7 py-2 rounded-xs border border-[#2c2c2c] focus:outline-none focus:border-[#E50914] appearance-none cursor-pointer transition uppercase"
            >
              {DECADE_OPTIONS.map(d => (
                <option key={d.value} value={d.value} className="bg-[#111] text-white">
                  {d.value === 'All' ? 'ERA: ALL DECADES' : `ERA: ${d.label.toUpperCase()}`}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#666]">
              <ArrowUpDown className="w-3 h-3" />
            </div>
          </div>

          {/* Award Winners Toggle */}
          <button
            id="award-filter-btn"
            onClick={onToggleAwardWinners}
            className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-xs border mono-label transition ${
              awardWinnersOnly
                ? 'bg-[#E50914] text-white border-[#E50914] font-bold shadow-sm'
                : 'bg-[#161616] text-[#888] border-[#2c2c2c] hover:text-white hover:border-[#444]'
            }`}
          >
            <Trophy className={`w-3.5 h-3.5 ${awardWinnersOnly ? 'text-white' : 'text-[#E50914]'}`} />
            <span>AWARD WINNERS</span>
          </button>
        </div>

        {/* Sort & Status count */}
        <div className="flex items-center justify-between lg:justify-end gap-4 border-t lg:border-t-0 pt-3 lg:pt-0 border-[#222]">
          {/* Sorting */}
          <div className="flex items-center gap-2">
            <span className="mono-label text-[10px] text-[#666]">SORT:</span>
            <select
              id="sort-select"
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-[#161616] text-[#F2F2F2] text-xs mono-label px-3 py-1.5 rounded-xs border border-[#2c2c2c] focus:outline-none focus:border-[#E50914] cursor-pointer uppercase"
            >
              <option value="rating-desc">HIGHEST RATED</option>
              <option value="year-desc">NEWEST FIRST</option>
              <option value="year-asc">CLASSICS FIRST</option>
              <option value="title-asc">TITLE (A-Z)</option>
              <option value="runtime-desc">LONGEST RUNTIME</option>
            </select>
          </div>

          {/* Count Badge & Reset */}
          <div className="flex items-center gap-2">
            <div className="mono-label text-[10px] text-[#666]">
              SHOWING <span id="movie-count" className="text-[#F2F2F2] font-bold">{movieCount}</span> / {totalMovies}
            </div>

            {hasActiveFilters && (
              <button
                id="reset-filters-btn"
                onClick={onResetFilters}
                className="flex items-center gap-1 mono-label text-[9px] text-[#E50914] hover:text-white bg-[#1f0506] hover:bg-[#E50914] border border-[#E50914]/50 px-2 py-1 rounded-xs transition"
              >
                <X className="w-3 h-3" />
                <span>RESET</span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Active Watchlist Filter Banner if applied */}
      {showingWatchlistOnly && (
        <div className="bg-[#140607] border-l-4 border-[#E50914] border-y border-r border-[#3a0d10] rounded-xs px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs mono-label text-[#F2F2F2]">
            <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
            <span>FILTERING BY YOUR <strong>SAVED LIBRARY</strong></span>
          </div>
          {onResetWatchlistView && (
            <button
              onClick={onResetWatchlistView}
              className="text-xs mono-label text-[#E50914] hover:text-white underline underline-offset-4"
            >
              VIEW ALL ARCHIVES
            </button>
          )}
        </div>
      )}
    </div>
  );
};

