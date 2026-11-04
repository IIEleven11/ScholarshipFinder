import React, { useState } from 'react';
import { SavedScholarshipItem, ApplicationStatus, Scholarship } from '../types';
import {
  BookmarkCheck,
  Calendar,
  ExternalLink,
  Trash2,
  Edit3,
  Download,
  Share2,
  DollarSign,
  FileCheck,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

interface TrackerViewProps {
  savedItems: SavedScholarshipItem[];
  onUpdateStatus: (scholarshipId: string, status: ApplicationStatus) => void;
  onUpdateNotes: (scholarshipId: string, notes: string) => void;
  onRemove: (scholarshipId: string) => void;
  onOpenEssayCoach: (scholarship: Scholarship) => void;
  onGoToSearch: () => void;
}

export const TrackerView: React.FC<TrackerViewProps> = ({
  savedItems,
  onUpdateStatus,
  onUpdateNotes,
  onRemove,
  onOpenEssayCoach,
  onGoToSearch,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState<string>('');

  // Calculate approximate total funding
  const totalPotentialFunding = savedItems.reduce((acc, item) => {
    const raw = item.scholarship.awardAmount || '';
    const match = raw.replace(/,/g, '').match(/\$?(\d+)/);
    if (match && match[1]) {
      return acc + parseInt(match[1], 10);
    }
    return acc;
  }, 0);

  const filteredItems = savedItems.filter((item) => {
    if (filterStatus === 'All') return true;
    return item.status === filterStatus;
  });

  const handleStartEditNotes = (item: SavedScholarshipItem) => {
    setEditingNotesId(item.scholarship.id);
    setTempNotes(item.notes || '');
  };

  const handleSaveNotes = (id: string) => {
    onUpdateNotes(id, tempNotes);
    setEditingNotesId(null);
  };

  const exportCSV = () => {
    if (savedItems.length === 0) return;
    const headers = ['Scholarship Name', 'Provider', 'Award Amount', 'Deadline', 'Status', 'Notes', 'Link'];
    const rows = savedItems.map((item) => [
      `"${item.scholarship.name.replace(/"/g, '""')}"`,
      `"${item.scholarship.provider.replace(/"/g, '""')}"`,
      `"${item.scholarship.awardAmount.replace(/"/g, '""')}"`,
      `"${item.scholarship.deadline.replace(/"/g, '""')}"`,
      `"${item.status}"`,
      `"${(item.notes || '').replace(/"/g, '""')}"`,
      `"${item.scholarship.directUrl || ''}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ScholarMatch_Tracker_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case 'Awarded':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Submitted':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'In Progress':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Passed':
        return 'bg-slate-800 text-slate-400 border-slate-700';
      default:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
    }
  };

  if (savedItems.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center max-w-2xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-4">
          <BookmarkCheck className="w-8 h-8 text-emerald-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Your Scholarship Tracker is Empty</h3>
        <p className="text-sm text-slate-400 mb-6 max-w-md mx-auto">
          As you browse AI-recommended scholarships, bookmark the ones you're interested in to manage deadlines, track application status, and write winning essays.
        </p>
        <button
          onClick={onGoToSearch}
          className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm inline-flex items-center gap-2 transition-all shadow-lg shadow-emerald-700/20 cursor-pointer"
        >
          <span>Find Scholarships</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Aggregate Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Tracked Applications
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-white mt-1 block">
            {savedItems.length}
          </span>
          <span className="text-xs text-slate-500 mt-1 block">
            {savedItems.filter((i) => i.status === 'Submitted' || i.status === 'Awarded').length} active or completed
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Potential Target Funding
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-amber-400 mt-1 block">
            ${totalPotentialFunding.toLocaleString()}
          </span>
          <span className="text-xs text-slate-500 mt-1 block">
            Cumulative sum of tracked award minimums
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
              Application Milestones
            </span>
            <div className="flex items-center gap-2 mt-2 text-xs font-medium text-slate-300">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {savedItems.filter((i) => i.status === 'Awarded').length} Won
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                {savedItems.filter((i) => i.status === 'Submitted').length} Sent
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                {savedItems.filter((i) => i.status === 'In Progress').length} Drafting
              </span>
            </div>
          </div>
          <button
            onClick={exportCSV}
            className="mt-3 px-3.5 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg flex items-center justify-center gap-1.5 transition-colors self-start cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export to CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-1.5 flex-wrap">
          {(['All', 'Saved', 'In Progress', 'Submitted', 'Awarded', 'Passed'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterStatus === st
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {st} ({st === 'All' ? savedItems.length : savedItems.filter((i) => i.status === st).length})
            </button>
          ))}
        </div>
      </div>

      {/* List of Tracked Scholarships */}
      <div className="space-y-4">
        {filteredItems.map((item) => (
          <div
            key={item.scholarship.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-md border ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                  <span className="px-2 py-0.5 text-xs font-medium bg-slate-800 text-slate-300 rounded-md">
                    {item.scholarship.category}
                  </span>
                  <span className="text-xs text-slate-500">
                    Saved on {new Date(item.savedAt).toLocaleDateString()}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white tracking-tight">
                  {item.scholarship.name}
                </h4>
                <p className="text-xs text-slate-400 mb-2">
                  {item.scholarship.provider}
                </p>

                <div className="flex items-center gap-4 text-xs font-semibold text-slate-300 mt-2">
                  <span className="text-amber-400 text-sm font-bold">
                    {item.scholarship.awardAmount}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Deadline: {item.scholarship.deadline}</span>
                  </span>
                </div>

                {/* Notes section */}
                <div className="mt-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {editingNotesId === item.scholarship.id ? (
                    <div className="space-y-2">
                      <textarea
                        value={tempNotes}
                        onChange={(e) => setTempNotes(e.target.value)}
                        placeholder="Add tasks, reminders, or submission notes..."
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          onClick={() => setEditingNotesId(null)}
                          className="px-2.5 py-1 text-xs text-slate-400 hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveNotes(item.scholarship.id)}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs text-slate-300 italic">
                        {item.notes ? item.notes : 'No private notes yet (e.g. essay draft deadline, recommender names).'}
                      </p>
                      <button
                        onClick={() => handleStartEditNotes(item)}
                        className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 shrink-0"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Selector & Actions */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-medium">Status:</span>
                  <select
                    value={item.status}
                    onChange={(e) => onUpdateStatus(item.scholarship.id, e.target.value as ApplicationStatus)}
                    className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                  >
                    <option value="Saved">Saved</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Awarded">Awarded 🏆</option>
                    <option value="Passed">Passed</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenEssayCoach(item.scholarship)}
                    className="px-3 py-1.5 bg-teal-500/15 border border-teal-500/30 text-teal-300 hover:bg-teal-500/25 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                    <span>Essay Coach</span>
                  </button>

                  {item.scholarship.directUrl && (
                    <a
                      href={item.scholarship.directUrl.startsWith('http') ? item.scholarship.directUrl : `https://${item.scholarship.directUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700"
                      title="Open application website"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  <button
                    onClick={() => onRemove(item.scholarship.id)}
                    className="p-1.5 bg-slate-800 hover:bg-red-900/40 text-slate-400 hover:text-red-300 rounded-lg border border-slate-700 hover:border-red-800/40 transition-colors"
                    title="Remove from tracker"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
