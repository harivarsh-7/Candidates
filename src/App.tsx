/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { ApplicationPage } from './components/ApplicationPage';
import { LinkedInCandidateProfile } from './components/LinkedInCandidateProfile';
import { CandidateProfile } from './types/candidate';
import {
  AppUser,
  subscribeAuthState,
  logOutCandidate,
} from './lib/authService';
import {
  subscribeCandidateProfiles,
  saveCandidateToFirestore,
  deleteCandidateFromFirestore,
} from './lib/candidateFirestore';
import { LogOut, User as UserIcon, CheckCircle2, X, Search } from 'lucide-react';
import { SearchModal } from './components/SearchModal';

const ACTIVE_PROFILE_KEY = 'devspawn_active_candidate_id';

export default function App() {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [authInitialized, setAuthInitialized] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'application'>('home');
  const [candidates, setCandidates] = useState<CandidateProfile[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_PROFILE_KEY) || null;
    } catch {
      return null;
    }
  });

  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  // 1. Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribeAuth = subscribeAuthState((user) => {
      setCurrentUser(user);
      setAuthInitialized(true);
    });

    return () => unsubscribeAuth();
  }, []);

  // 2. Subscribe to real-time Cloud Firestore candidate profiles
  useEffect(() => {
    const unsubscribeFirestore = subscribeCandidateProfiles((firestoreCandidates) => {
      setCandidates(firestoreCandidates);
      
      // Auto-select candidate profile if matching current user or if none selected yet
      if (firestoreCandidates.length > 0) {
        if (!activeProfileId) {
          const userMatch = firestoreCandidates.find(
            (c) =>
              (currentUser?.email && c.email?.toLowerCase() === currentUser.email.toLowerCase()) ||
              (currentUser?.uid && c.userId === currentUser.uid)
          );
          setActiveProfileId(userMatch ? userMatch.id : firestoreCandidates[0].id);
        }
      }
    });

    return () => unsubscribeFirestore();
  }, [activeProfileId, currentUser]);

  // Persist active candidate tab selection
  useEffect(() => {
    try {
      if (activeProfileId) {
        localStorage.setItem(ACTIVE_PROFILE_KEY, activeProfileId);
      } else {
        localStorage.removeItem(ACTIVE_PROFILE_KEY);
      }
    } catch (e) {
      console.error('Failed to persist active profile ID', e);
    }
  }, [activeProfileId]);

  const handleLoginSuccess = (userData: AppUser) => {
    setCurrentUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = async () => {
    try {
      await logOutCandidate();
      setCurrentUser(null);
      setCurrentPage('home');
    } catch (err) {
      console.error('Error logging out from Firebase:', err);
    }
  };

  const handleSaveApplication = async (newProfile: CandidateProfile) => {
    setIsSaving(true);
    // Optimistically update local state so candidate data is instantly visible
    setCandidates((prev) => {
      const filtered = prev.filter((p) => p.id !== newProfile.id);
      return [newProfile, ...filtered];
    });
    setActiveProfileId(newProfile.id);
    setSubmittedMessage(`Application for ${newProfile.fullName} submitted successfully! Your candidate profile is displayed below.`);
    setCurrentPage('home');

    try {
      // Persist directly to Cloud Firestore
      await saveCandidateToFirestore(newProfile, currentUser?.uid);
    } catch (err) {
      console.error('Failed to persist profile to Firestore:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const userApplication =
    candidates.find(
      (c) =>
        (currentUser?.email && c.email && c.email.trim().toLowerCase() === currentUser.email.trim().toLowerCase()) ||
        (currentUser?.uid && c.userId === currentUser.uid)
    ) || null;

  const activeProfile =
    (activeProfileId ? candidates.find((p) => p.id === activeProfileId) : null) ||
    userApplication ||
    candidates[0] ||
    null;

  const handleDeleteProfile = async (id: string) => {
    try {
      await deleteCandidateFromFirestore(id);
      const remaining = candidates.filter((p) => p.id !== id);
      if (activeProfileId === id) {
        setActiveProfileId(remaining.length > 0 ? remaining[0].id : null);
      }
    } catch (err) {
      console.error('Failed to delete profile from Firestore:', err);
      setCandidates((prev) => prev.filter((p) => p.id !== id));
      if (activeProfileId === id) {
        const remaining = candidates.filter((p) => p.id !== id);
        setActiveProfileId(remaining.length > 0 ? remaining[0].id : null);
      }
    }
  };

  const handleDeleteApplication = async (id: string) => {
    await handleDeleteProfile(id);
    setSubmittedMessage('Your candidate application was successfully removed.');
    setCurrentPage('home');
  };

  // Loading indicator while Firebase Auth initializes on initial load
  if (!authInitialized) {
    return (
      <div className="min-h-screen bg-[#FFFDFB] flex flex-col items-center justify-center font-sans">
        <div className="text-center space-y-3">
          <div className="text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
            DEV<span className="text-orange-600">spawn</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-500 text-xs">
            <span className="w-3.5 h-3.5 border-2 border-orange-500/30 border-t-orange-600 rounded-full animate-spin" />
            <span>Connecting to Firebase...</span>
          </div>
        </div>
      </div>
    );
  }

  // 1. If not authenticated, render the Firebase Login & Signup Page as the first page
  if (!currentUser) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  // 2. Application Form Page
  if (currentPage === 'application') {
    return (
      <ApplicationPage
        onBack={() => setCurrentPage('home')}
        onSubmitApplication={handleSaveApplication}
        onDeleteApplication={handleDeleteApplication}
        initialProfile={userApplication}
        defaultUser={currentUser}
      />
    );
  }

  // 3. Home Page View (After Firebase Login)
  return (
    <div className="min-h-screen bg-[#FFFDFB] flex flex-col selection:bg-orange-500 selection:text-white font-sans">
      {/* Top Bar with DEVspawn Branding, Cloud Sync Indicator, User Info, and Apply Button */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-orange-100/80 px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900 font-sans">
              DEV<span className="text-orange-600">spawn</span>
            </div>

            {/* Cloud Firestore connected status */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200/80 rounded-full text-[11px] font-medium text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Firestore Connected</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Search Button in Right Corner */}
            <button
              id="search-header-button"
              type="button"
              onClick={() => setIsSearchOpen(true)}
              title="Search applications and candidates"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-orange-600 bg-white hover:bg-orange-50/80 border border-slate-200 hover:border-orange-300 rounded-lg shadow-2xs hover:shadow-xs transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-orange-600" />
              <span className="hidden sm:inline">Search</span>
              {candidates.length > 0 && (
                <span className="px-1.5 py-0.2 bg-slate-100 text-slate-600 rounded-full text-[10px] font-mono">
                  {candidates.length}
                </span>
              )}
            </button>

            {/* User Profile Pill */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-orange-50/90 border border-orange-200/80 rounded-lg text-xs font-semibold text-orange-950">
              <UserIcon className="w-3.5 h-3.5 text-orange-600" />
              <span className="max-w-[100px] truncate">{currentUser.name}</span>
            </div>

            <button
              id="apply-button"
              type="button"
              onClick={() => setCurrentPage('application')}
              className="px-4 sm:px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm rounded-lg shadow-2xs hover:shadow-xs transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              {userApplication ? 'My Application' : 'Apply'}
            </button>

            <button
              id="logout-button"
              type="button"
              onClick={handleLogout}
              title={`Logged in as ${currentUser.name} (${currentUser.email}). Click to sign out.`}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Home Content */}
      <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-start">
        {submittedMessage && (
          <div className="w-full max-w-lg mx-auto mb-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center justify-between gap-2 shadow-2xs animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold">{submittedMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setSubmittedMessage(null)}
              className="p-1 text-emerald-600 hover:text-emerald-900 rounded-md cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {activeProfile ? (
          /* Render candidate profile as shown on LinkedIn app (in compact format) */
          <div className="w-full">
            <LinkedInCandidateProfile
              profile={activeProfile}
              allProfiles={candidates}
              onSelectProfile={(p) => setActiveProfileId(p.id)}
              onDeleteProfile={handleDeleteProfile}
            />
          </div>
        ) : (
          /* Default clean home page with centered website name and prompt */
          <div className="text-center py-16 my-auto">
            <h1 id="site-name" className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 font-sans mb-4">
              DEV<span className="text-orange-600">spawn</span>
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-md mx-auto mb-6">
              Welcome back, <span className="font-semibold text-slate-800">{currentUser.name}</span>. Click <span className="font-semibold text-red-600">Apply</span> in the top right to start your candidate application.
            </p>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 shadow-2xs transition-all cursor-pointer"
              >
                <Search className="w-4 h-4 text-orange-600" />
                Search Directory
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage('application')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer"
              >
                {userApplication ? 'View My Application' : 'Start Application'}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Candidate & Application Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        candidates={candidates}
        onSelectCandidate={(candidate) => {
          setActiveProfileId(candidate.id);
        }}
        currentCandidateId={activeProfile?.id}
      />
    </div>
  );
}
