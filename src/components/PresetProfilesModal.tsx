import React from 'react';
import { PRESET_PERSONAS } from '../data/personas';
import { PersonaPreset } from '../types';
import { X, Check, GraduationCap, MapPin, Sparkles, UserCheck } from 'lucide-react';

interface PresetProfilesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (preset: PersonaPreset) => void;
  currentProfileName?: string;
}

export const PresetProfilesModal: React.FC<PresetProfilesModalProps> = ({
  isOpen,
  onClose,
  onSelectPreset,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl max-h-[88vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Select a Sample Student Profile</h3>
              <p className="text-xs text-slate-400">
                Explore how the AI searches and personalizes matches for diverse backgrounds and academic stages.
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

        {/* Personas List */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRESET_PERSONAS.map((preset) => {
            const prof = preset.profile;
            return (
              <div
                key={preset.id}
                className="bg-slate-950 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all group hover:shadow-lg hover:shadow-emerald-950/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {preset.badge}
                    </span>
                    <span className="text-xs font-semibold text-amber-400">
                      GPA {prof.gpa}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {preset.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {prof.fullName} • {preset.subtitle}
                  </p>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-300 border-t border-slate-900 pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="text-slate-400 font-medium">Major:</span>
                      <span className="truncate">{prof.intendedMajor}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="text-slate-400 font-medium">Location:</span>
                      <span>{prof.stateOrRegion}, {prof.country}</span>
                    </div>

                    {prof.demographics.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {prof.demographics.map((d, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 text-[10px] bg-slate-900 text-slate-300 rounded border border-slate-800"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}

                    {prof.specialCircumstances && (
                      <p className="text-[11px] text-slate-400 italic line-clamp-2 mt-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/60">
                        "{prof.specialCircumstances}"
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    onSelectPreset(preset);
                    onClose();
                  }}
                  className="mt-4 w-full py-2 bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Load This Profile</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
