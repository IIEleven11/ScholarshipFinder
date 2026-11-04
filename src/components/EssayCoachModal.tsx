import React, { useState, useEffect } from 'react';
import { Scholarship, UserProfile } from '../types';
import {
  X,
  Sparkles,
  Copy,
  Check,
  BookOpen,
  Award,
  Send,
  HelpCircle,
  FileText,
  AlertTriangle,
} from 'lucide-react';

interface EssayCoachModalProps {
  scholarship: Scholarship | null;
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
}

export const EssayCoachModal: React.FC<EssayCoachModalProps> = ({
  scholarship,
  profile,
  isOpen,
  onClose,
}) => {
  const [advice, setAdvice] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdvice = async (promptOverride?: string) => {
    if (!scholarship) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/scholarships/essay-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scholarship,
          profile,
          customPrompt: promptOverride !== undefined ? promptOverride : customPrompt,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to generate essay advice');
      }

      const data = await res.json();
      setAdvice(data.advice || 'No advice received.');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error communicating with AI coach');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && scholarship) {
      setCustomPrompt('');
      fetchAdvice('');
    } else {
      setAdvice('');
    }
  }, [isOpen, scholarship]);

  if (!isOpen || !scholarship) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(advice);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">AI Application & Essay Strategist</h3>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  Tailored to You
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate max-w-md">
                {scholarship.name} • {scholarship.provider}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Custom Prompt Input Bar */}
        <div className="px-6 py-3 bg-slate-800/40 border-b border-slate-800 flex items-center gap-2">
          <FileText className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                fetchAdvice();
              }
            }}
            placeholder="Have a specific essay question? e.g., 'Describe how you overcame a major hardship...'"
            className="flex-1 bg-slate-950 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
          <button
            onClick={() => fetchAdvice()}
            disabled={isLoading}
            className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Send className="w-3 h-3" />
            <span>Regenerate</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {isLoading ? (
            <div className="py-16 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-8 h-8 border-3 border-teal-500/30 border-t-teal-400 rounded-full animate-spin" />
              <p className="text-sm font-semibold text-slate-300">
                Crafting personalized essay strategy & outline...
              </p>
              <p className="text-xs text-slate-500 max-w-sm">
                Analyzing your major ({profile.intendedMajor}), extracurriculars, and the selection criteria for {scholarship.name}.
              </p>
            </div>
          ) : error ? (
            <div className="bg-red-950/30 border border-red-900/50 rounded-xl p-4 text-xs text-red-200 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Unable to generate essay advice</p>
                <p className="mt-1 text-red-300">{error}</p>
                <button
                  onClick={() => fetchAdvice()}
                  className="mt-2 px-3 py-1 bg-red-900/50 hover:bg-red-800 text-red-100 rounded text-xs font-medium"
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none text-slate-200 leading-relaxed whitespace-pre-wrap">
              {advice}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Award Value: <strong className="text-white">{scholarship.awardAmount}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              disabled={isLoading || !advice}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 flex items-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Strategy</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
