/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Movie, Region, WatchlistEntry, SortOption } from './types';
import { GLOBAL_MOVIES } from './data/movies';
import { Header } from './components/Header';
import { HeroSpotlight } from './components/HeroSpotlight';
import { FilterBar } from './components/FilterBar';
import { MovieCard } from './components/MovieCard';
import { MovieModal } from './components/MovieModal';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import { RouletteModal } from './components/RouletteModal';
import { TrailerModal } from './components/TrailerModal';
import { Footer } from './components/Footer';
import { Film, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'globalflix_watchlist_entries';
const LEGACY_STORAGE_KEY = 'globalflix_watchlist';

export default function App() {
  // --- 1. STATE INITIALIZATION ---
  const [watchlist, setWatchlist] = useState<WatchlistEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
      // Migrate legacy array of IDs if exists
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        const ids: number[] = JSON.parse(legacy);
        return ids.map(id => ({
          movieId: id,
          addedAt: new Date().toISOString(),
          watched: false
        }));
      }
    } catch (e) {
      console.error('Failed to load watchlist from localStorage', e);
    }
    // Default initial saved movies for good first-time experience
    return [
      { movieId: 1, addedAt: new Date().toISOString(), watched: true, userRating: 5, userNotes: 'Absolute masterpiece of modern storytelling and tension.' },
      { movieId: 3, addedAt: new Date().toISOString(), watched: false }
    ];
  });

  const [currentRegion, setCurrentRegion] = useState<Region>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [selectedDecade, setSelectedDecade] = useState<string>('All');
  const [awardWinnersOnly, setAwardWinnersOnly] = useState<boolean>(false);
  const [sortOption, setSortOption] = useState<SortOption>('rating-desc');
  const [showingWatchlistOnly, setShowingWatchlistOnly] = useState<boolean>(false);

  // Modals and Drawers
  const [selectedMovieDetails, setSelectedMovieDetails] = useState<Movie | null>(null);
  const [selectedTrailerMovie, setSelectedTrailerMovie] = useState<Movie | null>(null);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState<boolean>(false);
  const [isRouletteOpen, setIsRouletteOpen] = useState<boolean>(false);

  // --- 2. PERSISTENCE ---
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
      localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(watchlist.map(w => w.movieId)));
    } catch (e) {
      console.error('Failed to save watchlist to localStorage', e);
    }
  }, [watchlist]);

  // --- 3. WATCHLIST HANDLERS ---
  const isMovieSaved = (movieId: number): boolean => {
    return watchlist.some(item => item.movieId === movieId);
  };

  const handleToggleBookmark = (movieId: number) => {
    setWatchlist(prev => {
      if (prev.some(item => item.movieId === movieId)) {
        return prev.filter(item => item.movieId !== movieId);
      } else {
        return [
          ...prev,
          {
            movieId,
            addedAt: new Date().toISOString(),
            watched: false
          }
        ];
      }
    });
  };

  const handleToggleWatched = (movieId: number) => {
    setWatchlist(prev =>
      prev.map(item =>
        item.movieId === movieId ? { ...item, watched: !item.watched } : item
      )
    );
  };

  const handleUpdateWatchlistNotes = (
    movieId: number,
    watched: boolean,
    rating?: number,
    notes?: string
  ) => {
    setWatchlist(prev => {
      const exists = prev.some(item => item.movieId === movieId);
      if (exists) {
        return prev.map(item =>
          item.movieId === movieId
            ? { ...item, watched, userRating: rating, userNotes: notes }
            : item
        );
      } else {
        return [
          ...prev,
          {
            movieId,
            addedAt: new Date().toISOString(),
            watched,
            userRating: rating,
            userNotes: notes
          }
        ];
      }
    });
  };

  const handleClearWatchlist = () => {
    if (window.confirm('Are you sure you want to clear all movies from your watchlist?')) {
      setWatchlist([]);
    }
  };

  // --- 4. FILTERING & SORTING LOGIC ---
  const filteredAndSortedMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = GLOBAL_MOVIES.filter(movie => {
      // Region
      if (currentRegion !== 'All' && movie.region !== currentRegion) {
        return false;
      }

      // Genre
      if (selectedGenre !== 'All' && !movie.genres.includes(selectedGenre)) {
        return false;
      }

      // Language
      if (selectedLanguage !== 'All' && !movie.language.toLowerCase().includes(selectedLanguage.toLowerCase())) {
        return false;
      }

      // Decade
      if (selectedDecade !== 'All') {
        if (selectedDecade === 'Classic') {
          if (movie.year > 1989) return false;
        } else if (movie.decade !== selectedDecade) {
          return false;
        }
      }

      // Award winners
      if (awardWinnersOnly && (!movie.awards || movie.awards.length === 0)) {
        return false;
      }

      // Watchlist only
      if (showingWatchlistOnly && !watchlist.some(w => w.movieId === movie.id)) {
        return false;
      }

      // Search Query
      if (q) {
        const matchesTitle = movie.title.toLowerCase().includes(q);
        const matchesOriginalTitle = movie.originalTitle.toLowerCase().includes(q);
        const matchesCountry = movie.country.toLowerCase().includes(q);
        const matchesDirector = movie.director.toLowerCase().includes(q);
        const matchesCast = movie.cast.some(c => c.toLowerCase().includes(q));
        const matchesGenres = movie.genres.some(g => g.toLowerCase().includes(q));
        const matchesSynopsis = movie.synopsis.toLowerCase().includes(q);

        if (
          !matchesTitle &&
          !matchesOriginalTitle &&
          !matchesCountry &&
          !matchesDirector &&
          !matchesCast &&
          !matchesGenres &&
          !matchesSynopsis
        ) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    filtered.sort((a, b) => {
      switch (sortOption) {
        case 'rating-desc':
          return b.rating - a.rating;
        case 'year-desc':
          return b.year - a.year;
        case 'year-asc':
          return a.year - b.year;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'runtime-desc':
          return b.runtimeMinutes - a.runtimeMinutes;
        default:
          return 0;
      }
    });

    return filtered;
  }, [
    currentRegion,
    selectedGenre,
    selectedLanguage,
    selectedDecade,
    awardWinnersOnly,
    showingWatchlistOnly,
    searchQuery,
    sortOption,
    watchlist
  ]);

  const handleResetFilters = () => {
    setCurrentRegion('All');
    setSearchQuery('');
    setSelectedGenre('All');
    setSelectedLanguage('All');
    setSelectedDecade('All');
    setAwardWinnersOnly(false);
    setShowingWatchlistOnly(false);
    setSortOption('rating-desc');
  };

  const currentDetailsWatchlistEntry = selectedMovieDetails
    ? watchlist.find(w => w.movieId === selectedMovieDetails.id)
    : undefined;

  return (
    <div className="min-h-screen bg-[#080808] text-[#F2F2F2] flex flex-col font-sans selection:bg-[#E50914] selection:text-white">
      {/* 1. TOP NAVIGATION HEADER */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        savedCount={watchlist.length}
        onOpenWatchlist={() => setIsWatchlistOpen(true)}
        onOpenRoulette={() => setIsRouletteOpen(true)}
        showingWatchlistOnly={showingWatchlistOnly}
        onToggleWatchlistFilter={() => setShowingWatchlistOnly(prev => !prev)}
      />

      {/* 2. MAIN APPLICATION CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full">
        
        {/* Spotlight Hero Banner (only visible if no deep search or watchlist filter) */}
        {!searchQuery && !showingWatchlistOnly && currentRegion === 'All' && selectedGenre === 'All' && (
          <HeroSpotlight
            movies={GLOBAL_MOVIES}
            onOpenDetails={setSelectedMovieDetails}
            onOpenTrailer={setSelectedTrailerMovie}
            isSaved={isMovieSaved}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {/* Dynamic Filter Toolbar */}
        <FilterBar
          currentRegion={currentRegion}
          onRegionChange={setCurrentRegion}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
          selectedDecade={selectedDecade}
          onDecadeChange={setSelectedDecade}
          awardWinnersOnly={awardWinnersOnly}
          onToggleAwardWinners={() => setAwardWinnersOnly(prev => !prev)}
          sortOption={sortOption}
          onSortChange={setSortOption}
          movieCount={filteredAndSortedMovies.length}
          totalMovies={GLOBAL_MOVIES.length}
          onResetFilters={handleResetFilters}
          showingWatchlistOnly={showingWatchlistOnly}
          onResetWatchlistView={() => setShowingWatchlistOnly(false)}
        />

        {/* Movies Grid / Empty State */}
        {filteredAndSortedMovies.length > 0 ? (
          <div
            id="movie-grid"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6"
          >
            <AnimatePresence>
              {filteredAndSortedMovies.map(movie => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isSaved={isMovieSaved(movie.id)}
                  onToggleBookmark={handleToggleBookmark}
                  onOpenDetails={setSelectedMovieDetails}
                  onOpenTrailer={setSelectedTrailerMovie}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div id="empty-state" className="text-center py-20 bg-[#111] rounded-xs border border-[#222] p-8">
            <div className="w-16 h-16 rounded-xs bg-[#161616] flex items-center justify-center mx-auto mb-4 border border-[#333] text-[#E50914]">
              <Film className="w-8 h-8 text-[#E50914]" />
            </div>
            <h3 className="text-xl font-bold uppercase display-type text-[#F2F2F2] mb-2">No Matching Films Found</h3>
            <p className="text-[#888] mono-label text-xs max-w-md mx-auto mb-6">
              NO INTERNATIONAL TITLES FOUND MATCHING YOUR SPECIFIED SEARCH CRITERIA.
            </p>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#c40811] text-white mono-label text-xs font-bold px-5 py-2.5 rounded-xs transition active:scale-95 uppercase tracking-wider"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>RESET ALL CRITERIA</span>
            </button>
          </div>
        )}

      </main>

      {/* 3. MODALS & DRAWERS */}
      
      {/* Detailed Film Modal */}
      <AnimatePresence>
        {selectedMovieDetails && (
          <MovieModal
            movie={selectedMovieDetails}
            onClose={() => setSelectedMovieDetails(null)}
            isSaved={isMovieSaved(selectedMovieDetails.id)}
            watchlistEntry={currentDetailsWatchlistEntry}
            onToggleBookmark={handleToggleBookmark}
            onUpdateWatchlistNotes={handleUpdateWatchlistNotes}
            allMovies={GLOBAL_MOVIES}
            onSelectMovie={setSelectedMovieDetails}
          />
        )}
      </AnimatePresence>

      {/* Quick Trailer Modal */}
      <AnimatePresence>
        {selectedTrailerMovie && (
          <TrailerModal
            movie={selectedTrailerMovie}
            onClose={() => setSelectedTrailerMovie(null)}
            onOpenDetails={(m) => {
              setSelectedTrailerMovie(null);
              setSelectedMovieDetails(m);
            }}
          />
        )}
      </AnimatePresence>

      {/* Watchlist Slide-over Drawer */}
      <AnimatePresence>
        {isWatchlistOpen && (
          <WatchlistDrawer
            isOpen={isWatchlistOpen}
            onClose={() => setIsWatchlistOpen(false)}
            watchlist={watchlist}
            allMovies={GLOBAL_MOVIES}
            onToggleBookmark={handleToggleBookmark}
            onToggleWatched={handleToggleWatched}
            onOpenDetails={setSelectedMovieDetails}
            onClearWatchlist={handleClearWatchlist}
          />
        )}
      </AnimatePresence>

      {/* World Cinema Roulette Modal */}
      <AnimatePresence>
        {isRouletteOpen && (
          <RouletteModal
            isOpen={isRouletteOpen}
            onClose={() => setIsRouletteOpen(false)}
            movies={GLOBAL_MOVIES}
            onOpenDetails={setSelectedMovieDetails}
            onOpenTrailer={setSelectedTrailerMovie}
          />
        )}
      </AnimatePresence>

      {/* 4. FOOTER */}
      <Footer />
    </div>
  );
}
