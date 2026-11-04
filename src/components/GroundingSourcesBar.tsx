import React from 'react';
import { GroundingSource } from '../types';
import { Globe, ExternalLink, ShieldCheck } from 'lucide-react';

interface GroundingSourcesBarProps {
  sources: GroundingSource[];
  searchQueries?: string[];
}

export const GroundingSourcesBar: React.FC<GroundingSourcesBarProps> = ({
  sources,
  searchQueries,
}) => {
  if (!sources || sources.length === 0) return null;

  // Deduplicate sources by URI
  const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => t.uri === v.uri) === i);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 my-6">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Verified Live Web Sources (Google Search Grounded)
          </h4>
        </div>
        <span className="text-[11px] text-slate-400 font-medium">
          {uniqueSources.length} verified references retrieved
        </span>
      </div>

      {searchQueries && searchQueries.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
          <span className="text-[11px] text-slate-500 font-medium">Search queries:</span>
          {searchQueries.slice(0, 3).map((q, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[11px]"
            >
              "{q}"
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {uniqueSources.map((source, index) => {
          if (!source.uri) return null;
          return (
            <a
              key={index}
              href={source.uri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-emerald-300 border border-slate-800 text-xs transition-colors group"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 shrink-0" />
              <span className="truncate max-w-[200px] sm:max-w-[280px]">
                {source.title || new URL(source.uri).hostname}
              </span>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-emerald-400 shrink-0" />
            </a>
          );
        })}
      </div>
    </div>
  );
};
