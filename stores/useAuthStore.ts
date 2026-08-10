import { create } from 'zustand';
import Cookies from 'js-cookie';
import type { User } from '@/types';
import { mockUserAdmin, mockUserGuru, mockUserSiswa } from '@/mock/seed';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (token, user) => {
    Cookies.set('access_token', token, { expires: 1 });
    set({ user, isAuthenticated: true });
  },
  logout: () => {
    Cookies.remove('access_token');
    set({ user: null, isAuthenticated: false });
  },
  checkAuth: () => {
    const token = Cookies.get('access_token');
    if (token) {
      if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
        set({ user: mockUserSiswa, isAuthenticated: true });
      }
    } else {
      set({ user: null, isAuthenticated: false });
    }
  },
}));
