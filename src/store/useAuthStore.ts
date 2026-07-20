import { create } from 'zustand';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  onboardingData: any | null;
  
  // Actions
  initAuthListener: () => () => void;
  logout: () => Promise<void>;
  setOnboardedStatus: (status: boolean, data?: any) => void;
  setSimulatedAdminUser: (email: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  isAuthenticated: false,
  isOnboarded: false,
  onboardingData: null,

  initAuthListener: () => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      set({ loading: true });
      if (firebaseUser) {
        const userObj: AuthUser = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        };

        // Check if user is onboarded in Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists() && userDoc.data().isOnboarded) {
            set({
              user: userObj,
              isAuthenticated: true,
              isOnboarded: true,
              onboardingData: userDoc.data(),
              loading: false,
            });
          } else {
            set({
              user: userObj,
              isAuthenticated: true,
              isOnboarded: false,
              onboardingData: userDoc.exists() ? userDoc.data() : null,
              loading: false,
            });
          }
        } catch (err) {
          console.error("Error fetching user profile in listener:", err);
          // Fallback to authenticated but not onboarded to prevent lockouts
          set({
            user: userObj,
            isAuthenticated: true,
            isOnboarded: false,
            loading: false,
          });
        }
      } else {
        set({
          user: null,
          isAuthenticated: false,
          isOnboarded: false,
          onboardingData: null,
          loading: false,
        });
      }
    });

    return unsubscribe;
  },

  logout: async () => {
    set({ loading: true });
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Error signing out:", err);
    } finally {
      set({
        user: null,
        isAuthenticated: false,
        isOnboarded: false,
        onboardingData: null,
        loading: false,
      });
    }
  },

  setOnboardedStatus: (status: boolean, data: any = null) => {
    set({ isOnboarded: status, onboardingData: data });
  },

  setSimulatedAdminUser: (email: string) => {
    set({
      user: {
        uid: 'admin_root',
        email: email,
        displayName: 'Arman Sunasra',
        photoURL: null
      },
      isAuthenticated: true,
      isOnboarded: true,
      loading: false
    });
  }
}));
