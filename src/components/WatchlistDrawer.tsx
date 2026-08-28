import React, { useState } from 'react';
import { Movie, WatchlistEntry } from '../types';
import { 
  X, Bookmark, Check, Trash2, Star, Eye, ExternalLink, 
  Download, Film, Sparkles, Filter 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WatchlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  watchlist: WatchlistEntry[];
  allMovies: Movie[];
  onToggleBookmark: (movieId: number) => void;
  onToggleWatched: (movieId: number) => void;
  onOpenDetails: (movie: Movie) => void;
  onClearWatchlist: () => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  isOpen,
  onClose,
  watchlist,
  allMovies,
  onToggleBookmark,
  onToggleWatched,
  onOpenDetails,
  onClearWatchlist
}) => {
  const [filterType, setFilterType] = useState<'all' | 'unwatched' | 'watched'>('all');

  if (!isOpen) return null;

  // Enrich entries with movie data
  const enrichedEntries = watchlist
    .map(entry => {
      const movie = allMovies.find(m => m.id === entry.movieId);
      return { entry, movie };
    })
    .filter(item => item.movie !== undefined) as { entry: WatchlistEntry; movie: Movie }[];

  const filteredEntries = enrichedEntries.filter(({ entry }) => {
    if (filterType === 'watched') return entry.watched;
    if (filterType === 'unwatched') return !entry.watched;
    return true;
  });

  const watchedCount = enrichedEntries.filter(i => i.entry.watched).length;

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(watchlist, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "globalflix_watchlist.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/85 backdrop-blur-sm flex justify-end">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative z-10 w-full max-w-md bg-[#0a0a0a] border-l border-[#222] h-full flex flex-col shadow-2xl text-[#F2F2F2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#222] flex items-center justify-between bg-[#0e0e0e]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xs bg-[#161616] text-[#E50914] flex items-center justify-center border border-[#333]">
              <Bookmark className="w-4 h-4 fill-[#E50914]" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#F2F2F2] display-type uppercase">Personal Archive</h3>
              <p className="text-[10px] mono-label text-[#888]">
                {enrichedEntries.length} SAVED FILMS // {watchedCount} VIEWED
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xs text-[#888] hover:text-white hover:bg-[#161616] border border-transparent hover:border-[#333] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills & Actions */}
        {enrichedEntries.length > 0 && (
          <div className="px-5 py-3 border-b border-[#222] bg-[#0c0c0c] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 bg-[#161616] p-1 rounded-xs border border-[#2c2c2c] text-xs">
              <button
                onClick={() => setFilterType('all')}
                className={`px-2.5 py-1 rounded-xs mono-label text-[9px] font-bold uppercase transition ${
                  filterType === 'all' ? 'bg-[#E50914] text-white' : 'text-[#888] hover:text-white'
                }`}
              >
                All ({enrichedEntries.length})
              </button>
              <button
                onClick={() => setFilterType('unwatched')}
                className={`px-2.5 py-1 rounded-xs mono-label text-[9px] font-bold uppercase transition ${
                  filterType === 'unwatched' ? 'bg-[#E50914] text-white' : 'text-[#888] hover:text-white'
                }`}
              >
                Queue ({enrichedEntries.length - watchedCount})
              </button>
              <button
                onClick={() => setFilterType('watched')}
                className={`px-2.5 py-1 rounded-xs mono-label text-[9px] font-bold uppercase transition ${
                  filterType === 'watched' ? 'bg-[#E50914] text-white' : 'text-[#888] hover:text-white'
                }`}
              >
                Watched ({watchedCount})
              </button>
            </div>

            <button
              onClick={handleExportJSON}
              title="Export Watchlist Backup"
              className="p-1.5 mono-label text-[10px] text-[#888] hover:text-white hover:bg-[#161616] rounded-xs border border-[#2c2c2c] transition flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>EXPORT</span>
            </button>
          </div>
        )}

        {/* Movies List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {filteredEntries.length === 0 ? (
            <div className="text-center py-16 text-[#666] space-y-3">
              <Film className="w-12 h-12 mx-auto text-[#333] stroke-1" />
              <p className="text-xs mono-label text-[#888]">
                {enrichedEntries.length === 0
                  ? "YOUR LIBRARY ARCHIVE IS EMPTY. BOOKMARK MASTERPIECES TO CURATE YOUR PERSONAL PROGRAM."
                  : "NO TITLES MATCHING THIS FILTER."}
              </p>
            </div>
          ) : (
            filteredEntries.map(({ entry, movie }) => (
              <div
                key={movie.id}
                className="group p-3 rounded-xs bg-[#111] border border-[#222] hover:border-[#444] transition flex gap-3 items-center relative"
              >
                {/* Poster Thumbnail */}
                <div
                  onClick={() => {
                    onOpenDetails(movie);
                    onClose();
                  }}
                  className="w-14 h-20 rounded-xs overflow-hidden bg-[#080808] shrink-0 cursor-pointer relative border border-[#222]"
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition opacity-90"
                  />
                  {entry.watched && (
                    <div className="absolute inset-0 bg-black/75 flex items-center justify-center">
                      <Check className="w-5 h-5 text-emerald-400 stroke-2" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[9px] mono-label text-[#888] mb-0.5">
                    <span>{movie.flagEmoji}</span>
                    <span className="truncate uppercase">{movie.country} • {movie.year}</span>
                  </div>

                  <h4
                    onClick={() => {
                      onOpenDetails(movie);
                      onClose();
                    }}
                    className="font-bold text-xs uppercase text-[#F2F2F2] truncate hover:text-[#E50914] cursor-pointer"
                  >
                    {movie.title}
                  </h4>

                  <div className="flex items-center gap-2 mt-1 text-xs">
                    <span className="text-[#E50914] font-bold text-[11px] flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-[#E50914]" />
                      {movie.rating}
                    </span>

                    {entry.userRating ? (
                      <span className="text-[#E50914] mono-label text-[10px] font-bold">
                        MY: {entry.userRating}★
                      </span>
                    ) : null}

                    <span className="text-[#666] mono-label text-[9px]">• {movie.genres[0].toUpperCase()}</span>
                  </div>

                  {entry.userNotes && (
                    <p className="text-[10px] text-[#AAA] italic line-clamp-1 mt-1 bg-[#161616] px-2 py-0.5 rounded-xs border border-[#2c2c2c]">
                      "{entry.userNotes}"
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    onClick={() => onToggleWatched(movie.id)}
                    title={entry.watched ? 'Mark as unwatched' : 'Mark as watched'}
                    className={`p-1.5 rounded-xs border transition ${
                      entry.watched
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
                        : 'bg-[#161616] text-[#888] hover:text-white border-[#333]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onToggleBookmark(movie.id)}
                    title="Remove from watchlist"
                    className="p-1.5 rounded-xs bg-[#161616] text-[#888] hover:text-[#E50914] hover:bg-[#222] border border-[#333] transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {enrichedEntries.length > 0 && (
          <div className="p-4 border-t border-[#222] bg-[#0e0e0e] flex items-center justify-between">
            <button
              onClick={onClearWatchlist}
              className="mono-label text-[10px] text-[#E50914] hover:text-white transition flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>CLEAR ARCHIVE</span>
            </button>

            <button
              onClick={onClose}
              className="bg-[#E50914] hover:bg-[#c40811] text-white mono-label text-[10px] font-bold px-4 py-2 rounded-xs transition"
            >
              CLOSE
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

