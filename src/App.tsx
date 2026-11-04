import React, { useState, useEffect } from 'react';
import { UserProfile, Scholarship, SearchResult, SavedScholarshipItem, ApplicationStatus, PersonaPreset } from './types';
import { INITIAL_EMPTY_PROFILE, PRESET_PERSONAS } from './data/personas';
import { Header } from './components/Header';
import { ProfileForm } from './components/ProfileForm';
import { ScholarshipCard } from './components/ScholarshipCard';
import { EssayCoachModal } from './components/EssayCoachModal';
import { TrackerView } from './components/TrackerView';
import { GroundingSourcesBar } from './components/GroundingSourcesBar';
import { NicheExplorer } from './components/NicheExplorer';
import { PresetProfilesModal } from './components/PresetProfilesModal';
import {
  Sparkles,
  Search,
  Filter,
  ArrowUpDown,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  DollarSign,
  Calendar,
  Layers,
  GraduationCap,
  RotateCcw,
} from 'lucide-react';

const SEARCH_STATUS_MESSAGES = [
  'Querying live Google Search databases for active 2025–2027 scholarships...',
  'Filtering out expired awards, contests, and commercial loan offers...',
  'Matching major, GPA, regional eligibility, and demographic parameters...',
  'Synthesizing verified deadlines, award amounts, and application requirements...',
  'Finalizing personalized advisor assessment and match rankings...',
];

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('scholarmatch_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return PRESET_PERSONAS[0].profile; // Default to Elena - First-Gen CS & AI Undergrad
  });

  const [activeTab, setActiveTab] = useState<'search' | 'tracker' | 'quick-explore'>('search');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMessageIndex, setStatusMessageIndex] = useState<number>(0);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(() => {
    const savedResults = localStorage.getItem('scholarmatch_last_results');
    if (savedResults) {
      try {
        return JSON.parse(savedResults);
      } catch (e) {
        console.error(e);
      }
    }
    return null;
  });

  const [savedItems, setSavedItems] = useState<SavedScholarshipItem[]>(() => {
    const saved = localStorage.getItem('scholarmatch_saved');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [];
  });

  const [activeCoachScholarship, setActiveCoachScholarship] = useState<Scholarship | null>(null);
  const [presetModalOpen, setPresetModalOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Filters for results
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [minScore, setMinScore] = useState<number>(0);
  const [filterRequirement, setFilterRequirement] = useState<string>('All');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [sortBy, setSortBy] = useState<'score' | 'amount' | 'name'>('score');

  // Save profile to localStorage
  useEffect(() => {
    localStorage.setItem('scholarmatch_profile', JSON.stringify(profile));
  }, [profile]);

  // Save tracked scholarships to localStorage
  useEffect(() => {
    localStorage.setItem('scholarmatch_saved', JSON.stringify(savedItems));
  }, [savedItems]);

  // Save last results
  useEffect(() => {
    if (searchResult) {
      localStorage.setItem('scholarmatch_last_results', JSON.stringify(searchResult));
    }
  }, [searchResult]);

  // Animated status message during search
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setStatusMessageIndex((prev) => (prev + 1) % SEARCH_STATUS_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isLoading]);

  // Perform search
  const handleSearch = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setStatusMessageIndex(0);

    try {
      const response = await fetch('/api/scholarships/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to search scholarships');
      }

      const data: SearchResult = await response.json();
      setSearchResult(data);

      // Scroll smoothly down to results
      setTimeout(() => {
        const resultsEl = document.getElementById('search-results-section');
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } catch (err: any) {
      console.error('Search error:', err);
      setErrorMessage(err.message || 'An error occurred while searching scholarships. Please check your network and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle saved status
  const handleToggleSave = (scholarship: Scholarship) => {
    setSavedItems((prev) => {
      const exists = prev.some((item) => item.scholarship.id === scholarship.id || item.scholarship.name === scholarship.name);
      if (exists) {
        return prev.filter((item) => item.scholarship.id !== scholarship.id && item.scholarship.name !== scholarship.name);
      } else {
        const newItem: SavedScholarshipItem = {
          scholarship,
          status: 'Saved',
          savedAt: new Date().toISOString(),
          notes: '',
        };
        return [...prev, newItem];
      }
    });
  };

  const isSaved = (idOrName: string) => {
    return savedItems.some((item) => item.scholarship.id === idOrName || item.scholarship.name === idOrName);
  };

  const handleUpdateStatus = (scholarshipId: string, status: ApplicationStatus) => {
    setSavedItems((prev) =>
      prev.map((item) =>
        item.scholarship.id === scholarshipId || item.scholarship.name === scholarshipId
          ? { ...item, status }
          : item
      )
    );
  };

  const handleUpdateNotes = (scholarshipId: string, notes: string) => {
    setSavedItems((prev) =>
      prev.map((item) =>
        item.scholarship.id === scholarshipId || item.scholarship.name === scholarshipId
          ? { ...item, notes }
          : item
      )
    );
  };

  const handleRemoveSaved = (scholarshipId: string) => {
    setSavedItems((prev) =>
      prev.filter((item) => item.scholarship.id !== scholarshipId && item.scholarship.name !== scholarshipId)
    );
  };

  const handleLoadPreset = (preset: PersonaPreset) => {
    setProfile(preset.profile);
    setSearchResult(null);
  };

  // Filter & sort results
  const filteredScholarships = (searchResult?.scholarships || [])
    .filter((s) => {
      // Category filter
      if (filterCategory !== 'All' && s.category !== filterCategory) return false;
      // Score filter
      if (s.matchScore < minScore) return false;
      // Requirement filter
      if (filterRequirement === 'Need-Based' && !s.isNeedBased) return false;
      if (filterRequirement === 'Merit-Based' && !s.isMeritBased) return false;
      if (filterRequirement === 'No Essay') {
        const hasEssay = s.requirements?.some((r) => r.toLowerCase().includes('essay'));
        if (hasEssay) return false;
      }
      // Keyword search
      if (searchKeyword.trim()) {
        const q = searchKeyword.toLowerCase();
        const inName = s.name.toLowerCase().includes(q);
        const inProvider = s.provider.toLowerCase().includes(q);
        const inReason = s.matchReason.toLowerCase().includes(q);
        const inReqs = s.requirements?.some((r) => r.toLowerCase().includes(q));
        if (!inName && !inProvider && !inReason && !inReqs) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'score') {
        return (b.matchScore || 0) - (a.matchScore || 0);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'amount') {
        const getVal = (amtStr: string) => {
          const match = (amtStr || '').replace(/,/g, '').match(/\$?(\d+)/);
          return match ? parseInt(match[1], 10) : 0;
        };
        return getVal(b.awardAmount) - getVal(a.awardAmount);
      }
      return 0;
    });

  // Unique categories for filter pills
  const availableCategories = Array.from(
    new Set((searchResult?.scholarships || []).map((s) => s.category).filter(Boolean))
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedItems.length}
        totalSavedPotential={0}
        onOpenPresets={() => setPresetModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: SEARCH & FINDER */}
        {activeTab === 'search' && (
          <div className="space-y-8">
            {/* Hero Title */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI-Powered Live Web Grounded Discovery</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                Unlock Scholarships Tailored to Your Story
              </h1>
              <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Enter your academic standing, field of study, location, and unique background.
                Gemini searches real-time web databases to match verified awards with upcoming deadlines.
              </p>
            </div>

            {/* Profile Input Form */}
            <ProfileForm
              profile={profile}
              onChange={setProfile}
              onSearch={handleSearch}
              isLoading={isLoading}
              onLoadPreset={handleLoadPreset}
            />

            {/* Loading Indicator with Animated Status */}
            {isLoading && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center max-w-2xl mx-auto shadow-2xl animate-in fade-in duration-300">
                <div className="relative w-16 h-16 mx-auto mb-5">
                  <div className="w-16 h-16 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-emerald-400 animate-pulse" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  Scanning Web Databases for Matches
                </h3>
                <p className="text-sm text-emerald-400 font-medium transition-all duration-300 min-h-[24px]">
                  {SEARCH_STATUS_MESSAGES[statusMessageIndex]}
                </p>
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {SEARCH_STATUS_MESSAGES.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === statusMessageIndex ? 'w-6 bg-emerald-400' : 'w-1.5 bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="bg-red-950/40 border border-red-900/60 rounded-2xl p-5 max-w-2xl mx-auto flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-red-200">Search Encountered an Issue</h4>
                  <p className="text-xs text-red-300 mt-1">{errorMessage}</p>
                  <button
                    onClick={handleSearch}
                    className="mt-3 px-3 py-1.5 bg-red-900/60 hover:bg-red-800 text-white rounded-lg text-xs font-semibold"
                  >
                    Try Search Again
                  </button>
                </div>
              </div>
            )}

            {/* Search Results Display */}
            {searchResult && (
              <div id="search-results-section" className="space-y-6 pt-4">
                {/* Advisor Assessment Banner */}
                <div className="bg-gradient-to-r from-slate-900 via-emerald-950/30 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>AI Financial Aid Advisor Assessment</span>
                          </h3>
                        </div>
                        {searchResult.quotaExceeded && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/10 border border-amber-500/30 text-amber-300">
                            Curated Registry Active (Key Quota Cooling)
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed font-normal">
                        {searchResult.summary}
                      </p>

                      {/* Strategic Recommendations */}
                      {searchResult.recommendedStrategy && searchResult.recommendedStrategy.length > 0 && (
                        <div className="pt-3 border-t border-slate-800/80">
                          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
                            Key Competitive Strategies:
                          </span>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                            {searchResult.recommendedStrategy.map((strat, i) => (
                              <li
                                key={i}
                                className="text-xs text-slate-300 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800 flex items-start gap-2"
                              >
                                <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                <span>{strat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Grounding Sources (Verified Google Search results) */}
                <GroundingSourcesBar
                  sources={searchResult.groundingSources}
                  searchQueries={searchResult.searchQueries}
                />

                {/* Filter and Control Bar */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Left: Quick search keyword */}
                    <div className="flex items-center gap-3 flex-1">
                      <div className="relative flex-1 max-w-sm">
                        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchKeyword}
                          onChange={(e) => setSearchKeyword(e.target.value)}
                          placeholder="Search matches by keyword, sponsor, or trait..."
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>

                      {/* Score Filter */}
                      <select
                        value={minScore}
                        onChange={(e) => setMinScore(Number(e.target.value))}
                        className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none font-medium"
                      >
                        <option value={0}>All Match Scores</option>
                        <option value={80}>80%+ High Fit</option>
                        <option value={90}>90%+ Top Matches Only</option>
                      </select>

                      {/* Requirement filter */}
                      <select
                        value={filterRequirement}
                        onChange={(e) => setFilterRequirement(e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none font-medium"
                      >
                        <option value="All">All Criteria</option>
                        <option value="No Essay">No Essay Required</option>
                        <option value="Need-Based">Need-Based Only</option>
                        <option value="Merit-Based">Merit-Based Only</option>
                      </select>
                    </div>

                    {/* Right: Sort controls */}
                    <div className="flex items-center gap-2 self-start lg:self-center">
                      <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                        <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
                      </span>
                      <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs">
                        <button
                          onClick={() => setSortBy('score')}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                            sortBy === 'score' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Best Match
                        </button>
                        <button
                          onClick={() => setSortBy('amount')}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                            sortBy === 'amount' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Highest Award
                        </button>
                        <button
                          onClick={() => setSortBy('name')}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                            sortBy === 'name' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Name
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Category Filter Pills */}
                  {availableCategories.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap mt-3 pt-3 border-t border-slate-800/80">
                      <span className="text-[11px] text-slate-500 font-medium mr-1">Categories:</span>
                      <button
                        onClick={() => setFilterCategory('All')}
                        className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                          filterCategory === 'All'
                            ? 'bg-slate-200 text-slate-950 font-bold'
                            : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                        }`}
                      >
                        All ({searchResult.scholarships.length})
                      </button>
                      {availableCategories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setFilterCategory(cat)}
                          className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                            filterCategory === cat
                              ? 'bg-emerald-600 text-white font-bold'
                              : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Scholarship Grid */}
                <div className="flex items-center justify-between text-xs text-slate-400 font-medium px-1">
                  <span>
                    Showing <strong className="text-white">{filteredScholarships.length}</strong> verified scholarships
                  </span>
                  <span>Click 'Essay Strategy' for custom admission coach notes</span>
                </div>

                {filteredScholarships.length === 0 ? (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
                    <p className="text-sm font-semibold text-slate-300">
                      No scholarships match your active filter criteria.
                    </p>
                    <button
                      onClick={() => {
                        setFilterCategory('All');
                        setMinScore(0);
                        setFilterRequirement('All');
                        setSearchKeyword('');
                      }}
                      className="mt-3 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-xl text-xs font-semibold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredScholarships.map((scholarship) => (
                      <ScholarshipCard
                        key={scholarship.id || scholarship.name}
                        scholarship={scholarship}
                        isSaved={isSaved(scholarship.id || scholarship.name)}
                        onToggleSave={handleToggleSave}
                        onOpenEssayCoach={setActiveCoachScholarship}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY APPLICATION TRACKER */}
        {activeTab === 'tracker' && (
          <TrackerView
            savedItems={savedItems}
            onUpdateStatus={handleUpdateStatus}
            onUpdateNotes={handleUpdateNotes}
            onRemove={handleRemoveSaved}
            onOpenEssayCoach={setActiveCoachScholarship}
            onGoToSearch={() => setActiveTab('search')}
          />
        )}

        {/* TAB 3: NICHE EXPLORER */}
        {activeTab === 'quick-explore' && (
          <NicheExplorer
            profile={profile}
            onToggleSave={handleToggleSave}
            isSaved={isSaved}
            onOpenEssayCoach={setActiveCoachScholarship}
          />
        )}
      </main>

      {/* AI Essay Coach Modal */}
      <EssayCoachModal
        scholarship={activeCoachScholarship}
        profile={profile}
        isOpen={!!activeCoachScholarship}
        onClose={() => setActiveCoachScholarship(null)}
      />

      {/* Preset Profiles Modal */}
      <PresetProfilesModal
        isOpen={presetModalOpen}
        onClose={() => setPresetModalOpen(false)}
        onSelectPreset={handleLoadPreset}
        currentProfileName={profile.fullName}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">ScholarMatch AI</span>
            <span>•</span>
            <span>Powered by Gemini Live Search Grounding</span>
          </div>
          <p className="text-slate-500">
            Current academic cycles: 2025–2027 • Always verify official deadlines and requirements on sponsoring websites.
          </p>
        </div>
      </footer>
    </div>
  );
}
