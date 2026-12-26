import React, { useState } from 'react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Briefcase, 
  CheckCircle2, 
  X,
  UserCheck,
  GraduationCap,
  DollarSign,
  User,
  FileCode,
  Download,
  Calendar,
} from 'lucide-react';
import { CandidateProfile } from '../types/candidate';

interface LinkedInCandidateProfileProps {
  profile: CandidateProfile;
  allProfiles?: CandidateProfile[];
  onSelectProfile?: (profile: CandidateProfile) => void;
  onDeleteProfile?: (id: string) => void;
}

export function LinkedInCandidateProfile({
  profile,
  allProfiles = [],
  onSelectProfile,
}: LinkedInCandidateProfileProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  // Extract initials
  const initials = profile.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'CP';

  return (
    <div className="w-full max-w-xl mx-auto space-y-2 font-sans text-slate-900 text-xs">
      {/* Top Candidate Switcher if multiple applications */}
      {allProfiles.length > 1 && (
        <div className="bg-white border border-slate-200/90 rounded-lg px-2.5 py-1.5 shadow-2xs flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider shrink-0">
            <UserCheck className="w-3 h-3 text-orange-600" />
            <span>Applications ({allProfiles.length}):</span>
          </div>
          <div className="flex items-center gap-1">
            {allProfiles.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProfile && onSelectProfile(p)}
                className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all ${
                  p.id === profile.id
                    ? 'bg-orange-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {p.fullName || 'Unnamed'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Consolidated Compact Candidate Card */}
      <div className="bg-white border border-slate-200/90 rounded-xl shadow-xs overflow-hidden">
        {/* Sleek Gradient Header Banner */}
        <div className="h-10 w-full bg-linear-to-r from-slate-900 via-slate-800 to-orange-900 relative px-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-semibold text-orange-200 tracking-wide">
              DEVspawn Candidate Profile
            </span>
          </div>
          <span className="text-[9px] font-mono text-slate-300">
            Ref: {profile.id}
          </span>
        </div>

        <div className="p-3.5 space-y-3">
          {/* Header Row: Avatar, Identity & Quick Action Badges */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              {/* Compact Avatar with status */}
              <div className="relative shrink-0">
                <div className="w-11 h-11 rounded-full p-0.5 bg-emerald-500 shadow-2xs">
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={profile.fullName}
                      className="w-full h-full rounded-full object-cover border border-white"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-slate-900 border border-white flex items-center justify-center text-white text-xs font-bold">
                      {initials}
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[7px] font-bold px-1 rounded-full uppercase border border-white shadow-2xs whitespace-nowrap">
                  Open
                </div>
              </div>

              {/* Name, Target Role & Location */}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h1 className="text-sm font-bold text-slate-900 truncate">
                    {profile.fullName || 'Candidate Name'}
                  </h1>
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200">
                    Verified
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 font-medium truncate">
                  {profile.role || 'Software Engineer'} • Applicant
                </p>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 flex-wrap">
                  {profile.phone && (
                    <span className="inline-flex items-center gap-0.5 text-slate-600">
                      <MapPin className="w-2.5 h-2.5 text-slate-400" />
                      {profile.phone}
                    </span>
                  )}
                  {profile.appliedAt && (
                    <span className="inline-flex items-center gap-0.5 text-slate-500">
                      <Calendar className="w-2.5 h-2.5" />
                      {profile.appliedAt}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setIsFollowing(!isFollowing)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all cursor-pointer ${
                  isFollowing
                    ? 'bg-slate-100 text-slate-700'
                    : 'bg-sky-700 hover:bg-sky-800 text-white shadow-2xs'
                }`}
              >
                {isFollowing ? 'Following' : '+ Follow'}
              </button>
              <button
                type="button"
                onClick={() => setShowContactModal(true)}
                className="px-2.5 py-1 rounded-full text-[10px] font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Compact 4-Block Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-slate-100">
            {/* 1. Experience */}
            <div className="p-2 bg-slate-50/80 rounded-lg border border-slate-200/80">
              <div className="flex items-center gap-1 text-[9px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                <Briefcase className="w-2.5 h-2.5 text-orange-600" />
                <span>Experience</span>
              </div>
              <p className="text-[11px] font-bold text-slate-900 truncate">
                {profile.experience || 'Not specified'}
              </p>
            </div>

            {/* 2. Expected Salary */}
            <div className="p-2 bg-slate-50/80 rounded-lg border border-slate-200/80">
              <div className="flex items-center gap-1 text-[9px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                <DollarSign className="w-2.5 h-2.5 text-emerald-600" />
                <span>Salary</span>
              </div>
              <p className="text-[11px] font-bold text-emerald-700 truncate">
                {profile.salaryExpectation || 'Negotiable'}
              </p>
            </div>

            {/* 3. Education / Qualification */}
            <div className="p-2 bg-slate-50/80 rounded-lg border border-slate-200/80">
              <div className="flex items-center gap-1 text-[9px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                <GraduationCap className="w-2.5 h-2.5 text-sky-600" />
                <span>Education</span>
              </div>
              <p className="text-[11px] font-bold text-slate-900 truncate" title={profile.qualification}>
                {profile.qualification || 'Degree / Equivalent'}
              </p>
            </div>

            {/* 4. Age & Gender */}
            <div className="p-2 bg-slate-50/80 rounded-lg border border-slate-200/80">
              <div className="flex items-center gap-1 text-[9px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                <User className="w-2.5 h-2.5 text-slate-500" />
                <span>Demographics</span>
              </div>
              <p className="text-[11px] font-bold text-slate-900 truncate">
                {profile.age ? `${profile.age} yrs` : 'N/A'} {profile.gender && profile.gender !== 'Prefer not to say' ? `• ${profile.gender}` : ''}
              </p>
            </div>
          </div>

          {/* Attached Files (Compact Strip if present) */}
          {profile.projectFiles && profile.projectFiles.length > 0 && (
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider shrink-0">
                Attached Files ({profile.projectFiles.length}):
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {profile.projectFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 hover:bg-slate-200 rounded text-[10px] text-slate-800 font-medium transition-colors border border-slate-200"
                  >
                    <FileCode className="w-2.5 h-2.5 text-orange-600" />
                    <span className="max-w-[120px] truncate">{file.name}</span>
                    {file.size && <span className="text-[8px] text-slate-500">({file.size})</span>}
                    <Download className="w-2.5 h-2.5 text-slate-400 ml-0.5" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compact Contact Info Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl border border-slate-200 p-4 max-w-xs w-full shadow-xl space-y-2.5 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                {profile.fullName}&apos;s Contact
              </h3>
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2 text-[11px]">
              <div className="flex items-start gap-2">
                <Mail className="w-3 h-3 text-slate-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-500 text-[9px] uppercase">Email</p>
                  <a href={`mailto:${profile.email}`} className="text-sky-700 hover:underline font-medium">
                    {profile.email || 'Not specified'}
                  </a>
                </div>
              </div>

              {profile.phone && (
                <div className="flex items-start gap-2">
                  <Phone className="w-3 h-3 text-slate-400 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-500 text-[9px] uppercase">Phone / Location</p>
                    <p className="text-slate-800 font-medium">{profile.phone}</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2">
                <Briefcase className="w-3 h-3 text-slate-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-500 text-[9px] uppercase">Role</p>
                  <p className="text-slate-800 font-medium">{profile.role}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <DollarSign className="w-3 h-3 text-slate-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-500 text-[9px] uppercase">Salary Expectation</p>
                  <p className="text-slate-800 font-medium">{profile.salaryExpectation || 'Negotiable'}</p>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                className="w-full py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
