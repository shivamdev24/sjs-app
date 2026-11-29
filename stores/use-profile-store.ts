import { create } from "zustand";

export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  phone?: string | null;
  image?: string | null;
}

interface ProfileState {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;

  setProfile: (profile: UserProfile | null) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  profile: null,
  loading: false,
  error: null,
};

export const useProfileStore = create<ProfileState>((set) => ({
  ...initialState,

  setProfile: (profile) => set({ profile }),

  updateProfile: (data) =>
    set((state) => ({
      profile: state.profile ? { ...state.profile, ...data } : null,
    })),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  reset: () => set(initialState),
}));
