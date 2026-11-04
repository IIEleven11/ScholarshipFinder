import React from 'react';
import { Award, BookmarkCheck, Search, Sparkles, SlidersHorizontal, BookOpen } from 'lucide-react';

interface HeaderProps {
  activeTab: 'search' | 'tracker' | 'quick-explore';
  setActiveTab: (tab: 'search' | 'tracker' | 'quick-explore') => void;
  savedCount: number;
  totalSavedPotential: number;
  onOpenPresets?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  totalSavedPotential,
  onOpenPresets,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-emerald-500 to-teal-400 p-[2px] shadow-lg shadow-emerald-500/10">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Award className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  Scholar<span className="text-emerald-400">Match</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> AI Search Grounded
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Precision scholarship discovery tailored to your unique profile
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('search')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'search'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-700/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Finder</span>
            </button>

            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all relative ${
                activeTab === 'tracker'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-700/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>My Tracker</span>
              {savedCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 text-[11px] font-bold bg-amber-400 text-slate-950 rounded-full">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('quick-explore')}
              className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'quick-explore'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-700/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Niche Finder</span>
            </button>

            {onOpenPresets && (
              <button
                onClick={onOpenPresets}
                className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-amber-300 hover:bg-slate-700 hover:text-amber-200 transition-colors ml-2"
                title="Load example student profiles"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Sample Profiles</span>
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
