import React, { useState } from 'react';
import { UserProfile, PersonaPreset } from '../types';
import {
  ACADEMIC_LEVELS,
  POPULAR_MAJORS,
  US_STATES,
  DEMOGRAPHIC_OPTIONS,
  ACTIVITY_OPTIONS,
  PRESET_PERSONAS,
} from '../data/personas';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  MapPin,
  Users,
  Trophy,
  DollarSign,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Plus,
  X,
  Lightbulb,
} from 'lucide-react';

interface ProfileFormProps {
  profile: UserProfile;
  onChange: (updated: UserProfile) => void;
  onSearch: () => void;
  isLoading: boolean;
  onLoadPreset: (preset: PersonaPreset) => void;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({
  profile,
  onChange,
  onSearch,
  isLoading,
  onLoadPreset,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customDemographic, setCustomDemographic] = useState('');
  const [customActivity, setCustomActivity] = useState('');

  const updateField = <K extends keyof UserProfile>(field: K, value: UserProfile[K]) => {
    onChange({
      ...profile,
      [field]: value,
    });
  };

  const toggleDemographic = (item: string) => {
    const exists = profile.demographics.includes(item);
    const updated = exists
      ? profile.demographics.filter((d) => d !== item)
      : [...profile.demographics, item];
    updateField('demographics', updated);
  };

  const toggleActivity = (item: string) => {
    const exists = profile.interestsAndActivities.includes(item);
    const updated = exists
      ? profile.interestsAndActivities.filter((a) => a !== item)
      : [...profile.interestsAndActivities, item];
    updateField('interestsAndActivities', updated);
  };

  const addCustomDemographic = () => {
    if (customDemographic.trim() && !profile.demographics.includes(customDemographic.trim())) {
      updateField('demographics', [...profile.demographics, customDemographic.trim()]);
      setCustomDemographic('');
    }
  };

  const addCustomActivity = () => {
    if (customActivity.trim() && !profile.interestsAndActivities.includes(customActivity.trim())) {
      updateField('interestsAndActivities', [...profile.interestsAndActivities, customActivity.trim()]);
      setCustomActivity('');
    }
  };

  const removeDemographic = (item: string) => {
    updateField('demographics', profile.demographics.filter((d) => d !== item));
  };

  const removeActivity = (item: string) => {
    updateField('interestsAndActivities', profile.interestsAndActivities.filter((a) => a !== item));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
      {/* Top Banner / Presets Bar */}
      <div className="bg-gradient-to-r from-slate-800/80 via-slate-800/40 to-slate-900 px-6 py-4 border-b border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
              <span>Your Student Profile</span>
            </h2>
            <p className="text-xs text-slate-400">
              The more details you share, the more tailored and higher-yield your scholarship search matches will be.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium">Try Preset:</span>
            {PRESET_PERSONAS.slice(0, 3).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onLoadPreset(p)}
                className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-emerald-500/50 transition-colors"
                title={`Load ${p.title}`}
              >
                {p.badge}
              </button>
            ))}
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
        className="p-6 space-y-6"
      >
        {/* Core Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Academic Level */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Academic Level *
            </label>
            <div className="relative">
              <select
                value={profile.academicLevel}
                onChange={(e) => updateField('academicLevel', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                required
              >
                {ACADEMIC_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Major / Field of Study */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Major or Field of Study *
            </label>
            <div className="relative">
              <input
                type="text"
                list="major-suggestions"
                value={profile.intendedMajor}
                onChange={(e) => updateField('intendedMajor', e.target.value)}
                placeholder="e.g., Computer Science, Nursing, Pre-Med..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder:text-slate-500"
                required
              />
              <datalist id="major-suggestions">
                {POPULAR_MAJORS.map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
            </div>
          </div>

          {/* GPA */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              GPA (Weighted or Unweighted)
            </label>
            <div className="relative">
              <input
                type="text"
                value={profile.gpa}
                onChange={(e) => updateField('gpa', e.target.value)}
                placeholder="e.g., 3.8 or 4.2"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* State / Region */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>State / Province (For Local Grants)</span>
            </label>
            <select
              value={profile.stateOrRegion}
              onChange={(e) => updateField('stateOrRegion', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            >
              <option value="">Select State or Region...</option>
              {US_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Citizenship / Residency */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Citizenship / Residency Status
            </label>
            <select
              value={profile.citizenshipStatus}
              onChange={(e) => updateField('citizenshipStatus', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            >
              <option value="U.S. Citizen">U.S. Citizen</option>
              <option value="U.S. Permanent Resident (Green Card)">U.S. Permanent Resident (Green Card)</option>
              <option value="DACA / Undocumented Student">DACA / Undocumented Student</option>
              <option value="International Student (F-1 / Visa)">International Student (F-1 / Visa)</option>
              <option value="Canadian Citizen / PR">Canadian Citizen / PR</option>
              <option value="Other / Non-US">Other / Non-US</option>
            </select>
          </div>

          {/* Financial Need Tier */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-amber-400" />
              <span>Financial Need Orientation</span>
            </label>
            <select
              value={profile.financialNeed}
              onChange={(e) => updateField('financialNeed', e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            >
              <option value="High">High Need (Pell Eligible / Low-Income)</option>
              <option value="Moderate">Moderate Need (Middle Income / Aid Seeker)</option>
              <option value="Low">Low Need (Primarily Merit-Based Focus)</option>
              <option value="Any">Show All (Merit & Need-Based)</option>
            </select>
          </div>
        </div>

        {/* Demographics & Background (Crucial for high-match specialized scholarships) */}
        <div className="pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Identity & Background Factors (Unlocks Specialized Grants)</span>
            </label>
            <span className="text-xs text-slate-400">Click to select all that apply</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {DEMOGRAPHIC_OPTIONS.map((opt) => {
              const selected = profile.demographics.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleDemographic(opt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selected
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {selected ? '✓ ' : '+ '}
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Custom demographic input if needed */}
          <div className="flex items-center gap-2 max-w-md">
            <input
              type="text"
              value={customDemographic}
              onChange={(e) => setCustomDemographic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomDemographic();
                }
              }}
              placeholder="Add other background (e.g., Foster youth, Italian-American...)"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <button
              type="button"
              onClick={addCustomDemographic}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded-lg border border-slate-700 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>

        {/* Extracurriculars & Passions */}
        <div className="pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Extracurriculars, Leadership & Passions</span>
            </label>
            <span className="text-xs text-slate-400">Match club, talent, & service awards</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {ACTIVITY_OPTIONS.map((act) => {
              const selected = profile.interestsAndActivities.includes(act);
              return (
                <button
                  key={act}
                  type="button"
                  onClick={() => toggleActivity(act)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selected
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {selected ? '✓ ' : '+ '}
                  {act}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 max-w-md">
            <input
              type="text"
              value={customActivity}
              onChange={(e) => setCustomActivity(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomActivity();
                }
              }}
              placeholder="Add specific activity (e.g., Chess champion, Eagle Scout, Mock Trial...)"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <button
              type="button"
              onClick={addCustomActivity}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded-lg border border-slate-700 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>

        {/* Advanced Accordion: Special circumstances, institution preferences, focus keywords */}
        <div className="pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center justify-between w-full text-xs font-semibold text-slate-400 hover:text-slate-200 py-1"
          >
            <span className="flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-teal-400" />
              <span>Special Circumstances, Unique Story & Focus Keywords</span>
            </span>
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showAdvanced && (
            <div className="mt-4 space-y-4 pt-3 border-t border-slate-800/60 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Personal Story or Special Circumstances (Helps AI find unique niche awards)
                </label>
                <textarea
                  value={profile.specialCircumstances}
                  onChange={(e) => updateField('specialCircumstances', e.target.value)}
                  rows={2}
                  placeholder="e.g., Parent is a registered nurse, working part-time to self-fund studies, passionate about clean water access in rural communities..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Focus Keywords / Specific Program Names (Optional)
                </label>
                <input
                  type="text"
                  value={profile.focusKeywords}
                  onChange={(e) => updateField('focusKeywords', e.target.value)}
                  placeholder="e.g., Gates Millennium, Jack Kent Cooke, Hispanic Scholarship Fund, DoD SMART..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Action Button Bar */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Google Search Grounding active
            </span>
            <span>•</span>
            <span>2025–2027 Academic Cycles</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-emerald-600/30 hover:brightness-110 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Searching the Web with AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Find My Scholarships</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
