import { create } from 'zustand';

interface AuthState {
  user: { id: string; name: string; email: string } | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: AuthState['user']) => void;
  setLoading: (loading: boolean) => void;
  signOut: () => void;
}

const useAuthStore = create<AuthState>(set => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  setUser: user =>
    set({
      user,
      isAuthenticated: user !== null,
    }),

  setLoading: loading =>
    set({
      isLoading: loading,
    }),

  signOut: () =>
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    }),
}));

export default useAuthStore;
