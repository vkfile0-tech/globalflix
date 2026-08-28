import React, { useState, useEffect } from 'react';
import { Movie, WatchlistEntry } from '../types';
import { 
  X, Star, Bookmark, Play, Trophy, Globe, Clock, Tv, Film, 
  Calendar, Check, User, Heart, Share2, Sparkles, ExternalLink 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
  isSaved: boolean;
  watchlistEntry?: WatchlistEntry;
  onToggleBookmark: (movieId: number) => void;
  onUpdateWatchlistNotes: (movieId: number, watched: boolean, rating?: number, notes?: string) => void;
  allMovies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

export const MovieModal: React.FC<MovieModalProps> = ({
  movie,
  onClose,
  isSaved,
  watchlistEntry,
  onToggleBookmark,
  onUpdateWatchlistNotes,
  allMovies,
  onSelectMovie
}) => {
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);
  const [userRating, setUserRating] = useState<number>(watchlistEntry?.userRating || 0);
  const [userNotes, setUserNotes] = useState<string>(watchlistEntry?.userNotes || '');
  const [watchedStatus, setWatchedStatus] = useState<boolean>(watchlistEntry?.watched || false);
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (movie) {
      setUserRating(watchlistEntry?.userRating || 0);
      setUserNotes(watchlistEntry?.userNotes || '');
      setWatchedStatus(watchlistEntry?.watched || false);
      setIsPlayingTrailer(false);
    }
  }, [movie, watchlistEntry]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!movie) return null;

  const handleSaveNotes = () => {
    onUpdateWatchlistNotes(movie.id, watchedStatus, userRating, userNotes);
    setShowSavedFeedback(true);
    setTimeout(() => setShowSavedFeedback(false), 2000);
  };

  const handleCopyShare = () => {
    const text = `Check out "${movie.title}" (${movie.country}, ${movie.year}) on GlobalFlix!`;
    navigator.clipboard?.writeText(text);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Find related movies
  const relatedMovies = allMovies
    .filter(m => m.id !== movie.id && (m.region === movie.region || m.country === movie.country || m.genres.some(g => movie.genres.includes(g))))
    .slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.2 }}
        className="bg-[#0a0a0a] border border-[#222] rounded-sm max-w-4xl w-full max-h-[92vh] overflow-y-auto relative shadow-2xl text-[#F2F2F2] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 bg-[#111]/90 hover:bg-[#E50914] text-white w-9 h-9 rounded-xs flex items-center justify-center border border-[#333] transition shadow-lg active:scale-95"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media / Trailer Header */}
        <div className="relative aspect-video sm:aspect-[21/9] w-full bg-[#050505] overflow-hidden shrink-0 border-b border-[#222]">
          {isPlayingTrailer ? (
            <div className="relative w-full h-full">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${movie.trailerYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={`${movie.title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button
                onClick={() => setIsPlayingTrailer(false)}
                className="absolute top-3 left-3 bg-[#111] hover:bg-[#222] text-xs text-white px-3 py-1.5 rounded-xs border border-[#333] flex items-center gap-1.5 transition mono-label text-[10px]"
              >
                <Film className="w-3.5 h-3.5 text-[#E50914]" />
                <span>SHOW POSTER STILL</span>
              </button>
            </div>
          ) : (
            <div className="relative w-full h-full">
              <img
                src={movie.backdrop || movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover object-center opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-black/40" />

              {/* Play Trailer overlay trigger */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <button
                  id="modal-play-trailer-btn"
                  onClick={() => setIsPlayingTrailer(true)}
                  className="group flex items-center gap-2.5 bg-[#E50914] hover:bg-[#c40811] text-white font-bold text-xs uppercase mono-label px-7 py-3.5 rounded-xs shadow-2xl shadow-[#E50914]/40 transition-all transform hover:scale-105 active:scale-95"
                >
                  <Play className="w-4 h-4 fill-white ml-0.5 group-hover:scale-110 transition-transform" />
                  <span>PLAY OFFICIAL TRAILER</span>
                </button>
                <span className="text-[10px] mono-label text-[#AAA] bg-[#0a0a0a]/80 px-3 py-1 border border-[#333] rounded-xs">
                  ORIGINAL AUDIO // ENGLISH SUBTITLES
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Main Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Title Header & Action Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#222] pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#E50914] text-white text-[10px] px-2.5 py-0.5 rounded-xs uppercase font-bold mono-label flex items-center gap-1">
                  <span>{movie.flagEmoji}</span>
                  <span>{movie.country}</span>
                </span>
                <span className="text-[10px] text-[#CCC] mono-label px-2 py-0.5 bg-[#161616] rounded-xs border border-[#333]">
                  {movie.language.toUpperCase()}
                </span>
                <span className="text-[10px] text-[#888] mono-label">
                  REGION: {movie.region.toUpperCase()}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F2F2F2] display-type uppercase accent-glow">
                {movie.title}
              </h2>
              
              <p className="text-xs sm:text-sm mono-label text-[#888] tracking-wider uppercase">
                ORIGINAL: <span className="text-[#F2F2F2] font-serif italic normal-case tracking-normal">{movie.originalTitle}</span> {movie.nativeTitleLanguage ? `[${movie.nativeTitleLanguage}]` : ''}
              </p>
            </div>

            {/* Bookmark & Share Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                id="modal-bookmark-btn"
                onClick={() => onToggleBookmark(movie.id)}
                className={`flex items-center gap-2 text-xs font-bold uppercase mono-label px-4 py-2.5 rounded-xs border transition ${
                  isSaved
                    ? 'bg-[#E50914] text-white border-[#E50914]'
                    : 'bg-[#161616] hover:bg-[#222] text-[#F2F2F2] border-[#333]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                <span>{isSaved ? 'IN LIBRARY' : 'SAVE TO LIBRARY'}</span>
              </button>

              <button
                id="modal-share-btn"
                onClick={handleCopyShare}
                title="Share this film"
                className="p-2.5 rounded-xs bg-[#161616] hover:bg-[#222] text-[#888] hover:text-white border border-[#333] transition"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#111] p-4 rounded-xs border border-[#222]">
            <div className="flex items-center gap-2.5">
              <Star className="w-4 h-4 text-[#E50914] fill-[#E50914] shrink-0" />
              <div>
                <div className="text-[9px] uppercase mono-label text-[#666]">IMDb Score</div>
                <div className="text-sm font-black text-[#F2F2F2]">{movie.rating} / 10</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-sm">🍅</span>
              <div>
                <div className="text-[9px] uppercase mono-label text-[#666]">Rotten Tomatoes</div>
                <div className="text-sm font-black text-[#F2F2F2]">{movie.rottenTomatoesScore ? `${movie.rottenTomatoesScore}%` : 'Certified Fresh'}</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#888] shrink-0" />
              <div>
                <div className="text-[9px] uppercase mono-label text-[#666]">Runtime</div>
                <div className="text-sm font-black text-[#F2F2F2]">{movie.runtimeMinutes} MIN</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#888] shrink-0" />
              <div>
                <div className="text-[9px] uppercase mono-label text-[#666]">Release Year</div>
                <div className="text-sm font-black text-[#F2F2F2]">{movie.year}</div>
              </div>
            </div>
          </div>

          {/* Synopsis & Cultural Context */}
          <div className="space-y-4">
            <div>
              <h3 className="mono-label text-[10px] text-[#666] mb-2">SYNOPSIS //</h3>
              <p className="text-sm sm:text-base text-[#CCC] leading-relaxed font-light">
                {movie.synopsis}
              </p>
            </div>

            {/* Cultural Context Insight Box */}
            {movie.culturalContext && (
              <div className="p-4 rounded-xs bg-[#111] border-l-4 border-[#E50914] border-y border-r border-[#222]">
                <div className="flex items-center gap-2 mono-label text-[10px] text-[#E50914] font-bold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>CINEMATIC & CULTURAL SIGNIFICANCE</span>
                </div>
                <p className="text-xs sm:text-sm text-[#BBB] leading-relaxed font-light">
                  {movie.culturalContext}
                </p>
              </div>
            )}
          </div>

          {/* Credits: Director & Cast */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#222]">
            <div>
              <h4 className="mono-label text-[10px] text-[#666] mb-1">DIRECTOR //</h4>
              <p className="text-sm font-bold uppercase text-[#F2F2F2]">{movie.director}</p>
            </div>
            <div>
              <h4 className="mono-label text-[10px] text-[#666] mb-1">ENSEMBLE CAST //</h4>
              <p className="text-sm text-[#AAA]">{movie.cast.join(', ')}</p>
            </div>
          </div>

          {/* Awards & Honors */}
          {movie.awards && movie.awards.length > 0 && (
            <div className="pt-2 border-t border-[#222]">
              <h4 className="mono-label text-[10px] text-[#666] mb-2 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#E50914]" />
                <span>ACCOLADES & FESTIVAL AWARDS</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {movie.awards.map((award, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-xs bg-[#161616] text-[#F2F2F2] border border-[#333] px-3 py-1 rounded-xs mono-label text-[10px]"
                  >
                    <span className="text-[#E50914]">★</span>
                    <span>{award}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Where to Stream */}
          {movie.streamingPlatforms && movie.streamingPlatforms.length > 0 && (
            <div className="pt-2 border-t border-[#222]">
              <h4 className="mono-label text-[10px] text-[#666] mb-2 flex items-center gap-1.5">
                <Tv className="w-3.5 h-3.5 text-[#E50914]" />
                <span>WHERE TO STREAM / WATCH</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {movie.streamingPlatforms.map((platform, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 bg-[#111] border border-[#222] px-3 py-1.5 rounded-xs text-xs"
                  >
                    <span className="font-bold text-[#F2F2F2] uppercase text-[11px]">{platform.name}</span>
                    <span className="mono-label text-[9px] text-[#888] bg-[#1a1a1a] px-1.5 py-0.5 rounded-xs">
                      {platform.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Personal Cinema Journal / Watchlist Notes */}
          <div className="p-4 sm:p-5 rounded-xs bg-[#111] border border-[#222] space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 mono-label text-[10px] text-[#F2F2F2] font-bold">
                <Bookmark className="w-3.5 h-3.5 text-[#E50914]" />
                <span>MY CINEMA JOURNAL & RATING</span>
              </div>

              {/* Watched toggle */}
              <label className="flex items-center gap-2 cursor-pointer mono-label text-[10px] text-[#AAA] hover:text-white">
                <input
                  type="checkbox"
                  checked={watchedStatus}
                  onChange={(e) => setWatchedStatus(e.target.checked)}
                  className="rounded-xs border-[#444] text-[#E50914] focus:ring-0 bg-[#222] w-4 h-4 cursor-pointer"
                />
                <span>MARK AS WATCHED</span>
              </label>
            </div>

            {/* 5-Star Custom Rating */}
            <div className="flex items-center gap-2">
              <span className="mono-label text-[10px] text-[#666]">MY RATING:</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star === userRating ? 0 : star)}
                    className="p-1 hover:scale-125 transition-transform"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= userRating
                          ? 'fill-[#E50914] text-[#E50914]'
                          : 'text-[#444] hover:text-[#E50914]'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {userRating > 0 && (
                <span className="mono-label text-[10px] text-[#E50914] font-bold ml-1">
                  {userRating}/5 STARS
                </span>
              )}
            </div>

            {/* Notes Input */}
            <div>
              <textarea
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
                placeholder="Add personal notes, reflections, favorite scenes, or viewing recommendations..."
                rows={2}
                className="w-full bg-[#161616] text-xs text-[#F2F2F2] placeholder-[#666] p-3 rounded-xs border border-[#2c2c2c] focus:outline-none focus:border-[#E50914] transition resize-none font-sans"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                id="save-journal-notes-btn"
                onClick={handleSaveNotes}
                className="bg-[#E50914] hover:bg-[#c40811] text-white mono-label text-[10px] font-bold px-4 py-2 rounded-xs transition active:scale-95"
              >
                SAVE JOURNAL ENTRY
              </button>

              {showSavedFeedback && (
                <span className="mono-label text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>ENTRY SAVED!</span>
                </span>
              )}
            </div>
          </div>

          {/* Related / Similar Masterpieces */}
          {relatedMovies.length > 0 && (
            <div className="pt-2 border-t border-[#222]">
              <h4 className="mono-label text-[10px] text-[#666] mb-3 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#E50914]" />
                <span>MORE FROM {movie.region.toUpperCase()} & SIMILAR MASTERPIECES</span>
              </h4>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {relatedMovies.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectMovie(rel)}
                    className="group bg-[#111] rounded-xs overflow-hidden border border-[#222] hover:border-[#555] cursor-pointer transition flex flex-col"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#080808]">
                      <img
                        src={rel.poster}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                      />
                    </div>
                    <div className="p-2.5">
                      <div className="flex items-center gap-1 text-[9px] mono-label text-[#888] mb-0.5">
                        <span>{rel.flagEmoji}</span>
                        <span className="truncate uppercase">{rel.country}</span>
                      </div>
                      <h5 className="text-xs font-bold text-[#F2F2F2] group-hover:text-[#E50914] truncate uppercase">
                        {rel.title}
                      </h5>
                      <span className="text-[10px] font-bold text-[#E50914]">{rel.rating}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </motion.div>
    </div>
  );
};
