import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { CandidateProfile } from '../types/candidate';

const CANDIDATES_COLLECTION = 'candidates';

// Helper to remove any undefined fields before Firestore write
function sanitizeForFirestore<T extends Record<string, any>>(obj: T): Record<string, any> {
  const clean: Record<string, any> = {};
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    if (value !== undefined) {
      if (Array.isArray(value)) {
        clean[key] = value.map((item) =>
          item && typeof item === 'object' ? sanitizeForFirestore(item) : item
        );
      } else if (value !== null && typeof value === 'object' && !(value instanceof Date)) {
        clean[key] = sanitizeForFirestore(value);
      } else {
        clean[key] = value;
      }
    }
  }
  return clean;
}

/**
 * Subscribes to real-time updates of all candidates from Cloud Firestore
 */
export function subscribeCandidateProfiles(
  onUpdate: (candidates: CandidateProfile[]) => void,
  onError?: (err: Error) => void
): () => void {
  try {
    const colRef = collection(db, CANDIDATES_COLLECTION);
    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        const candidates: CandidateProfile[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as CandidateProfile;
          candidates.push({
            ...data,
            id: docSnap.id,
          });
        });
        onUpdate(candidates);
      },
      (error) => {
        console.error('Firestore snapshot listener error:', error);
        if (onError) onError(error);
      }
    );
    return unsubscribe;
  } catch (err) {
    console.error('Failed to initialize candidate listener:', err);
    return () => {};
  }
}

/**
 * Persists a candidate profile to Cloud Firestore
 */
export async function saveCandidateToFirestore(
  profile: CandidateProfile,
  userId?: string
): Promise<void> {
  const profileRef = doc(db, CANDIDATES_COLLECTION, profile.id);
  const dataToSave = sanitizeForFirestore({
    ...profile,
    userId: userId || 'anonymous',
    updatedAt: new Date().toISOString(),
    firestoreTimestamp: serverTimestamp(),
  });

  await setDoc(profileRef, dataToSave, { merge: true });
}

/**
 * Deletes a candidate profile from Cloud Firestore
 */
export async function deleteCandidateFromFirestore(profileId: string): Promise<void> {
  const profileRef = doc(db, CANDIDATES_COLLECTION, profileId);
  await deleteDoc(profileRef);
}
