import React, { useState } from 'react';
import { Scholarship, UserProfile } from '../types';
import {
  Compass,
  Search,
  Sparkles,
  Zap,
  Award,
  BookOpen,
  Users,
  Briefcase,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { ScholarshipCard } from './ScholarshipCard';

interface NicheExplorerProps {
  profile: UserProfile;
  onToggleSave: (scholarship: Scholarship) => void;
  isSaved: (id: string) => boolean;
  onOpenEssayCoach: (scholarship: Scholarship) => void;
}

const POPULAR_NICHES = [
  {
    title: 'No-Essay Scholarships',
    query: 'No essay legitimate scholarships 2025 2026 for high school and college students',
    description: 'Quick application awards without lengthy essay requirements.',
    icon: Zap,
    color: 'from-amber-500/20 to-orange-500/10 text-amber-300 border-amber-500/30',
  },
  {
    title: 'Full-Tuition & Major Fellowships',
    query: 'Full tuition renewable undergraduate scholarships STEM humanities leadership 2025',
    description: 'Prestigious national awards offering full coverage and stipends.',
    icon: Award,
    color: 'from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30',
  },
  {
    title: 'First-Gen & Diversity Grants',
    query: 'First-generation college student underrepresented minority scholarships 2025',
    description: 'Dedicated funding programs for trailblazing first-in-family scholars.',
    icon: Users,
    color: 'from-purple-500/20 to-indigo-500/10 text-purple-300 border-purple-500/30',
  },
  {
    title: 'State & Regional Endowments',
    query: 'State resident community foundation educational grants scholarships 2025',
    description: 'Local and state-specific funds with significantly less competition.',
    icon: Compass,
    color: 'from-blue-500/20 to-cyan-500/10 text-blue-300 border-blue-500/30',
  },
  {
    title: 'Tech, AI & Engineering',
    query: 'Computer science engineering tech diversity hackathon scholarships 2025 2026',
    description: 'Industry-backed sponsorships from Google, Amazon, Palantir, ASME, IEEE.',
    icon: Layers,
    color: 'from-cyan-500/20 to-blue-500/10 text-cyan-300 border-cyan-500/30',
  },
  {
    title: 'Healthcare & Pre-Med Aid',
    query: 'Nursing pre-med biology healthcare student scholarships grants 2025 2026',
    description: 'Hospital foundations, medical associations, and health science endowments.',
    icon: Briefcase,
    color: 'from-rose-500/20 to-pink-500/10 text-rose-300 border-rose-500/30',
  },
];

export const NicheExplorer: React.FC<NicheExplorerProps> = ({
  profile,
  onToggleSave,
  isSaved,
  onOpenEssayCoach,
}) => {
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [results, setResults] = useState<Scholarship[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeNicheTitle, setActiveNicheTitle] = useState<string>('');

  const executeSearch = async (queryText: string, title?: string) => {
    setActiveQuery(queryText);
    if (title) setActiveNicheTitle(title);
    setIsLoading(true);

    try {
      const res = await fetch('/api/scholarships/quick-filter-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          state: profile.stateOrRegion,
          major: profile.intendedMajor,
          academicLevel: profile.academicLevel,
        }),
      });

      if (!res.ok) throw new Error('Search failed');
      const data = await res.json();
      setResults(data.scholarships || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-400 mb-1">
            <Compass className="w-4 h-4" />
            <span>Targeted Web Discovery</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Explore Curated Scholarship Niches
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Looking for something specific like no-essay contests, full-ride honors, or local community endowments? Search live web databases with one click.
          </p>
        </div>

        {/* Custom Quick Search Bar */}
        <div className="mt-5 flex items-center gap-2 max-w-xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={activeQuery}
              onChange={(e) => setActiveQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  executeSearch(activeQuery, 'Custom Search');
                }
              }}
              placeholder="e.g. Graphic design portfolio grants, Veterans in AI..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder:text-slate-500"
            />
          </div>
          <button
            onClick={() => executeSearch(activeQuery, 'Custom Search')}
            disabled={isLoading || !activeQuery.trim()}
            className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs sm:text-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            Search
          </button>
        </div>
      </div>

      {/* Preset Niche Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {POPULAR_NICHES.map((niche) => {
          const Icon = niche.icon;
          return (
            <button
              key={niche.title}
              onClick={() => executeSearch(niche.query, niche.title)}
              className={`p-5 rounded-2xl bg-gradient-to-br ${niche.color} border text-left hover:scale-[1.01] transition-all cursor-pointer group`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-slate-900/60 border border-white/10 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
              </div>
              <h3 className="font-bold text-base text-white">{niche.title}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed opacity-90">
                {niche.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Results Section */}
      {isLoading ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
          <div className="w-8 h-8 border-3 border-teal-500/30 border-t-teal-400 rounded-full animate-spin mx-auto mb-3" />
          <h4 className="font-bold text-white text-sm">Searching Web for {activeNicheTitle}...</h4>
          <p className="text-xs text-slate-400 mt-1">Grounding against verified foundation and university registries.</p>
        </div>
      ) : results.length > 0 ? (
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Results for {activeNicheTitle}</span>
              <span className="text-xs text-slate-400 font-normal">({results.length} found)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((item, idx) => (
              <ScholarshipCard
                key={item.id || idx}
                scholarship={item}
                isSaved={isSaved(item.id || item.name)}
                onToggleSave={onToggleSave}
                onOpenEssayCoach={onOpenEssayCoach}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};
