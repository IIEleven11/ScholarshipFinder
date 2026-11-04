import React, { useState } from 'react';
import { Scholarship } from '../types';
import {
  Award,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  FileText,
  Building,
  Target,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ScholarshipCardProps {
  scholarship: Scholarship;
  isSaved: boolean;
  onToggleSave: (scholarship: Scholarship) => void;
  onOpenEssayCoach: (scholarship: Scholarship) => void;
}

export const ScholarshipCard: React.FC<ScholarshipCardProps> = ({
  scholarship,
  isSaved,
  onToggleSave,
  onOpenEssayCoach,
}) => {
  const [expanded, setExpanded] = useState(false);

  // Match score color logic
  const getScoreBadge = (score: number) => {
    if (score >= 90) {
      return {
        bg: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
        ring: 'text-emerald-400',
        label: 'Top Match',
      };
    }
    if (score >= 80) {
      return {
        bg: 'bg-teal-500/15 border-teal-500/30 text-teal-300',
        ring: 'text-teal-400',
        label: 'Strong Fit',
      };
    }
    return {
      bg: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
      ring: 'text-amber-400',
      label: 'Good Fit',
    };
  };

  const scoreBadge = getScoreBadge(scholarship.matchScore);

  return (
    <div
      className={`bg-slate-900 border rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:shadow-xl hover:shadow-emerald-950/20 ${
        isSaved
          ? 'border-emerald-600/50 bg-gradient-to-b from-slate-900 to-emerald-950/10'
          : 'border-slate-800 hover:border-slate-700'
      }`}
    >
      {/* Top Header Row */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            {/* Category tag */}
            <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-slate-800 text-slate-300 rounded-md border border-slate-700">
              {scholarship.category || 'General Scholarship'}
            </span>

            {scholarship.difficulty && (
              <span className="px-2 py-0.5 text-[11px] font-medium bg-slate-950 text-slate-400 rounded-md border border-slate-800">
                {scholarship.difficulty}
              </span>
            )}

            {scholarship.isNeedBased && (
              <span className="px-2 py-0.5 text-[11px] font-medium bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 rounded-md">
                Need-Based
              </span>
            )}

            {scholarship.isMeritBased && (
              <span className="px-2 py-0.5 text-[11px] font-medium bg-purple-950/60 text-purple-300 border border-purple-800/40 rounded-md">
                Merit-Based
              </span>
            )}
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug group-hover:text-emerald-300">
            {scholarship.name}
          </h3>

          <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
            <Building className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{scholarship.provider}</span>
          </div>
        </div>

        {/* Match Score Badge */}
        <div className="flex flex-col items-end shrink-0">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${scoreBadge.bg}`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>{scholarship.matchScore}% Match</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">
            {scoreBadge.label}
          </span>
        </div>
      </div>

      {/* Award & Deadline Banner */}
      <div className="my-4 py-3 px-4 rounded-xl bg-slate-950 border border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
            Award Amount
          </span>
          <span className="text-lg sm:text-xl font-black text-amber-400 tracking-tight">
            {scholarship.awardAmount}
          </span>
        </div>

        <div>
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
            Deadline
          </span>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>{scholarship.deadline}</span>
          </div>
        </div>
      </div>

      {/* Why you match */}
      <div className="mb-4 bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-3 text-xs">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-emerald-300">Why You Qualify: </span>
            <span className="text-slate-300 leading-relaxed">{scholarship.matchReason}</span>
          </div>
        </div>
      </div>

      {/* Requirements preview */}
      {scholarship.requirements && scholarship.requirements.length > 0 && (
        <div className="mb-4">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            Application Requirements:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {scholarship.requirements.map((req, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-xs bg-slate-800/80 text-slate-300 border border-slate-700/60 rounded-lg flex items-center gap-1.5"
              >
                <FileText className="w-3 h-3 text-slate-400" />
                <span>{req}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Expanded details (Eligibility & Insider Tip) */}
      {expanded && (
        <div className="space-y-3 pt-3 border-t border-slate-800/80 animate-in fade-in duration-200">
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Eligibility Details
            </span>
            <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800">
              {scholarship.eligibilitySummary}
            </p>
          </div>

          {scholarship.applicationTip && (
            <div className="bg-amber-950/20 border border-amber-900/40 rounded-xl p-3 text-xs">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-amber-300">Advisor Insider Tip: </span>
                  <span className="text-amber-100/90 leading-relaxed">
                    {scholarship.applicationTip}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Card Action Buttons */}
      <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5 mt-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-slate-400 hover:text-slate-200 font-medium flex items-center gap-1 py-1"
        >
          <span>{expanded ? 'Less Details' : 'Full Eligibility & Tips'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          {/* AI Essay Coach Button */}
          <button
            onClick={() => onOpenEssayCoach(scholarship)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-teal-500/15 border border-teal-500/30 text-teal-300 hover:bg-teal-500/25 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Generate custom essay outline and winning hook"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>Essay Strategy</span>
          </button>

          {/* Save / Tracker Button */}
          <button
            onClick={() => onToggleSave(scholarship)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border flex items-center gap-1.5 transition-colors cursor-pointer ${
              isSaved
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-3.5 h-3.5 text-white" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5 text-slate-400" />
                <span>Save</span>
              </>
            )}
          </button>

          {/* Official Link */}
          {scholarship.directUrl && (
            <a
              href={scholarship.directUrl.startsWith('http') ? scholarship.directUrl : `https://${scholarship.directUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <span>Apply Link</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
