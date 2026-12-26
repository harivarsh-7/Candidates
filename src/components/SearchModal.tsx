import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Briefcase, 
  User, 
  GraduationCap, 
  CheckCircle2, 
  MapPin, 
  DollarSign, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { CandidateProfile } from '../types/candidate';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidates: CandidateProfile[];
  onSelectCandidate: (candidate: CandidateProfile) => void;
  currentCandidateId?: string | null;
}

export function SearchModal({
  isOpen,
  onClose,
  candidates,
  onSelectCandidate,
  currentCandidateId,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
      setSelectedRoleFilter('All');
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Extract unique roles for quick filter chips
  const roleFilters = useMemo(() => {
    const set = new Set<string>();
    candidates.forEach((c) => {
      if (c.role) set.add(c.role);
    });
    return ['All', ...Array.from(set).slice(0, 5)];
  }, [candidates]);

  // Filter candidates based on query and role
  const filteredCandidates = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return candidates.filter((c) => {
      // Role filter check
      if (selectedRoleFilter !== 'All' && c.role !== selectedRoleFilter) {
        return false;
      }

      if (!trimmed) return true;

      const nameMatch = c.fullName?.toLowerCase().includes(trimmed);
      const roleMatch = c.role?.toLowerCase().includes(trimmed);
      const emailMatch = c.email?.toLowerCase().includes(trimmed);
      const phoneMatch = c.phone?.toLowerCase().includes(trimmed);
      const qualMatch = c.qualification?.toLowerCase().includes(trimmed);
      const expMatch = c.experience?.toLowerCase().includes(trimmed);
      const idMatch = c.id?.toLowerCase().includes(trimmed);

      return nameMatch || roleMatch || emailMatch || phoneMatch || qualMatch || expMatch || idMatch;
    });
  }, [candidates, query, selectedRoleFilter]);

  if (!isOpen) return null;

  return (
    <div 
      id="search-modal-backdrop" 
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-fadeIn overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="search-modal-container"
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl my-4 sm:my-8 overflow-hidden flex flex-col max-h-[88vh]"
      >
        {/* Search Header Bar */}
        <div className="p-3.5 sm:p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
          <div className="p-2 bg-orange-100 text-orange-600 rounded-xl shrink-0">
            <Search className="w-5 h-5" />
          </div>

          <div className="flex-1 relative">
            <input
              ref={inputRef}
              id="search-candidate-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search candidate by name, role, email, qualification, or Ref ID..."
              className="w-full bg-white border border-slate-200 rounded-xl pl-3.5 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all shadow-2xs"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            id="close-search-modal-button"
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            title="Close (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Filter Category Chips */}
        <div className="px-4 py-2 border-b border-slate-100 bg-white flex items-center gap-1.5 overflow-x-auto text-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            Filter:
          </span>
          {roleFilters.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setSelectedRoleFilter(role)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
                selectedRoleFilter === role
                  ? 'bg-orange-600 text-white shadow-2xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {role}
            </button>
          ))}
          <span className="ml-auto text-[11px] text-slate-400 shrink-0 font-medium">
            {filteredCandidates.length} found
          </span>
        </div>

        {/* Search Results List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2">
          {filteredCandidates.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-800">No candidates found</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                We couldn&apos;t find any application matching &quot;{query}&quot;. Try checking for typos or searching by a different term.
              </p>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-3 px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-semibold rounded-lg border border-orange-200 transition-colors cursor-pointer"
                >
                  Clear Search Filter
                </button>
              )}
            </div>
          ) : (
            filteredCandidates.map((c) => {
              const isSelected = c.id === currentCandidateId;
              const initials = c.fullName
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2) || 'CP';

              return (
                <div
                  key={c.id}
                  onClick={() => {
                    onSelectCandidate(c);
                    onClose();
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-orange-50/70 border-orange-300 ring-1 ring-orange-400/40 shadow-xs'
                      : 'bg-white hover:bg-slate-50/90 border-slate-200/90 hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full shrink-0 overflow-hidden bg-slate-900 border border-slate-200 flex items-center justify-center text-white text-xs font-bold shadow-2xs">
                      {c.photoUrl ? (
                        <img
                          src={c.photoUrl}
                          alt={c.fullName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{initials}</span>
                      )}
                    </div>

                    {/* Candidate Info */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {c.fullName || 'Unnamed Candidate'}
                        </span>
                        <CheckCircle2 className="w-3 h-3 text-sky-600 shrink-0" />
                        <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded border border-slate-200">
                          Ref: {c.id}
                        </span>
                        {isSelected && (
                          <span className="text-[9px] font-bold text-orange-700 bg-orange-100/80 px-1.5 py-0.2 rounded">
                            Active
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-700 font-medium truncate mt-0.5">
                        {c.role || 'Applicant'} • {c.experience || 'Not specified'}
                      </p>

                      <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1 flex-wrap">
                        {c.qualification && (
                          <span className="inline-flex items-center gap-0.5 text-slate-600 truncate max-w-[160px]">
                            <GraduationCap className="w-2.5 h-2.5 text-slate-400" />
                            {c.qualification}
                          </span>
                        )}
                        {c.salaryExpectation && (
                          <span className="inline-flex items-center gap-0.5 text-emerald-700 font-medium">
                            <DollarSign className="w-2.5 h-2.5 text-emerald-600" />
                            {c.salaryExpectation}
                          </span>
                        )}
                        {c.email && (
                          <span className="text-slate-400 truncate max-w-[150px]">
                            {c.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-1">
                    <button
                      type="button"
                      className="px-2.5 py-1.5 bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info bar */}
        <div className="p-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1 text-[11px]">
            <Sparkles className="w-3 h-3 text-orange-600" />
            <span>DEVspawn Candidate Directory ({candidates.length} total)</span>
          </div>
          <span className="text-[10px] text-slate-400 hidden sm:inline">
            Press <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[9px] font-mono text-slate-600">Esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}
