import React from 'react';
import { Globe, Film, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#222] bg-[#050505] py-10 mt-auto text-[#666] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Mission */}
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="font-black text-[#F2F2F2] display-syne tracking-tighter text-base">
              GLOBAL<span className="text-[#E50914]">FLIX</span>
            </span>
            <span className="mono-label text-[9px] bg-[#161616] text-[#888] border border-[#2c2c2c] px-2 py-0.5 rounded-xs">
              EDITION 2026
            </span>
          </div>
          <p className="text-[#777] max-w-sm font-light text-[11px] leading-relaxed">
            Bridging cultures through the visceral craft of global cinema. Celebrating visionary directors across Cannes, Venice, Berlin, Sundance, and beyond.
          </p>
        </div>

        {/* Global Cinema Stats Ticker */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[#AAA] bg-[#0e0e0e] px-5 py-2.5 rounded-xs border border-[#222] mono-label text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="text-[#F2F2F2] font-black text-xs">24</span>
            <span className="text-[#666]">FILMS</span>
          </div>
          <span className="text-[#333]">//</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[#F2F2F2] font-black text-xs">16</span>
            <span className="text-[#666]">NATIONS</span>
          </div>
          <span className="text-[#333]">//</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[#F2F2F2] font-black text-xs">13</span>
            <span className="text-[#666]">LANGUAGES</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-[#555] mono-label text-[10px]">
          <p>© 2026 GLOBALFLIX ARCHIVE. ALL RIGHTS RESERVED.</p>
          <p className="mt-0.5 text-[#444]">CURATED FOR INTERNATIONAL CINÉPHILES.</p>
        </div>

      </div>
    </footer>
  );
};

