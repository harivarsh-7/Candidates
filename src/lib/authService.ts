import {
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  signInAnonymously,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  limit,
} from 'firebase/firestore';
import { auth, db, googleProvider } from './firebase';

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  createdAt?: string;
}

/**
 * Searches Firestore for an existing user account or candidate record
 */
export async function findUserByEmail(email: string): Promise<AppUser | null> {
  const normalizedEmail = email.trim().toLowerCase();
  const rawEmail = email.trim();

  try {
    const usersRef = collection(db, 'users');

    // 1. Check in 'users' collection with normalized email
    const q1 = query(usersRef, where('email', '==', normalizedEmail), limit(1));
    const snap1 = await getDocs(q1);

    if (!snap1.empty) {
      const userDoc = snap1.docs[0];
      const data = userDoc.data();
      return {
        uid: userDoc.id,
        name: data.name || data.fullName || 'Candidate User',
        email: data.displayEmail || data.email || rawEmail,
        photoURL: data.photoURL,
        createdAt: data.createdAt,
      };
    }

    // 2. Check in 'users' collection with displayEmail
    const qDisplay = query(usersRef, where('displayEmail', '==', rawEmail), limit(1));
    const snapDisplay = await getDocs(qDisplay);
    if (!snapDisplay.empty) {
      const userDoc = snapDisplay.docs[0];
      const data = userDoc.data();
      return {
        uid: userDoc.id,
        name: data.name || data.fullName || 'Candidate User',
        email: data.displayEmail || data.email || rawEmail,
        photoURL: data.photoURL,
        createdAt: data.createdAt,
      };
    }

    // 3. Check in 'candidates' collection
    const candidatesRef = collection(db, 'candidates');
    const q2 = query(candidatesRef, where('email', '==', normalizedEmail), limit(1));
    const snap2 = await getDocs(q2);

    if (!snap2.empty) {
      const candDoc = snap2.docs[0];
      const candData = candDoc.data();
      return {
        uid: candData.userId || candDoc.id,
        name: candData.fullName || candData.name || 'Candidate User',
        email: candData.email || rawEmail,
        photoURL: candData.photoUrl,
        createdAt: candData.createdAt || candData.appliedAt,
      };
    }
  } catch (err) {
    console.warn('Error querying Firestore for existing user by email:', err);
  }

  return null;
}

/**
 * Universal sign in function:
 * Anyone can enter through sign-in.
 * Authenticates the user, saves/updates their user record in Firestore, and returns AppUser.
 */
export async function signInCandidate(name: string, email: string): Promise<AppUser> {
  const cleanEmail = email.trim();
  const cleanName = name.trim();
  const emailLower = cleanEmail.toLowerCase();

  // Try Firebase authentication
  let user: FirebaseUser | null = auth.currentUser;
  let uid = user?.uid;

  if (!user) {
    try {
      const userCredential = await signInAnonymously(auth);
      user = userCredential.user;
      uid = user.uid;
    } catch (authErr) {
      console.warn('Firebase Auth anonymous signIn error (fallback to local UID):', authErr);
      // Fallback unique client-side UID if anonymous provider is disabled in console
      const sanitizedEmailId = emailLower.replace(/[^a-zA-Z0-9]/g, '_');
      uid = `user_${sanitizedEmailId}`;
    }
  }

  if (user && cleanName) {
    try {
      await updateProfile(user, { displayName: cleanName });
    } catch {
      // Non-blocking
    }
  }

  const existing = await findUserByEmail(cleanEmail);
  const targetUid = existing?.uid || uid || `user_${Date.now()}`;

  const userData: AppUser = {
    uid: targetUid,
    name: cleanName || existing?.name || 'Candidate User',
    email: cleanEmail,
    createdAt: existing?.createdAt || new Date().toISOString(),
  };

  // Upsert user profile to Firestore
  try {
    const userRef = doc(db, 'users', targetUid);
    await setDoc(
      userRef,
      {
        uid: targetUid,
        name: userData.name,
        email: emailLower,
        displayEmail: cleanEmail,
        lastLoginAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        timestamp: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (firestoreErr) {
    console.warn('Firestore user save error (proceeding with local session):', firestoreErr);
  }

  return userData;
}

/**
 * Sign in with Google provider
 */
export async function signInWithGoogle(): Promise<AppUser> {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  const userEmail = user.email || '';
  const cleanName = user.displayName || 'Candidate User';

  const userData: AppUser = {
    uid: user.uid,
    name: cleanName,
    email: userEmail,
    photoURL: user.photoURL || undefined,
    createdAt: new Date().toISOString(),
  };

  try {
    const userRef = doc(db, 'users', user.uid);
    await setDoc(
      userRef,
      {
        uid: user.uid,
        name: cleanName,
        email: userEmail.toLowerCase(),
        displayEmail: userEmail,
        photoURL: user.photoURL || null,
        lastLoginAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        timestamp: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn('Error saving Google user to Firestore:', err);
  }

  return userData;
}

/**
 * Quick demo account authentication: signs in demo candidate user
 */
export async function authenticateDemoUser(): Promise<AppUser> {
  return signInCandidate('Alex Morgan', 'alex.morgan@devspawn.io');
}

/**
 * Sign out of Firebase Auth
 */
export async function logOutCandidate(): Promise<void> {
  await firebaseSignOut(auth);
}

/**
 * Subscribe to Auth State changes
 */
export function subscribeAuthState(callback: (user: AppUser | null) => void): () => void {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      callback(null);
      return;
    }

    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const data = userSnap.data();
        callback({
          uid: firebaseUser.uid,
          name: data.name || firebaseUser.displayName || 'Candidate User',
          email: data.displayEmail || data.email || firebaseUser.email || '',
          photoURL: data.photoURL || firebaseUser.photoURL || undefined,
          createdAt: data.createdAt,
        });
      } else {
        callback({
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || 'Candidate User',
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL || undefined,
        });
      }
    } catch (err) {
      console.warn('Error fetching Firestore user profile on auth change:', err);
      callback({
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || 'Candidate User',
        email: firebaseUser.email || '',
        photoURL: firebaseUser.photoURL || undefined,
      });
    }
  });
}
