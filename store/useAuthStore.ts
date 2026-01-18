import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const mockUser: User = {
  id: 'user-1',
  email: 'alex@electricshop.com',
  name: 'Alex Johnson',
  phone: '+1 (555) 123-4567',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  createdAt: new Date('2023-06-15'),
  preferences: {
    notifications: true,
    darkMode: true,
    language: 'en',
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));
    set({ user: mockUser, isAuthenticated: true, isLoading: false });
  },

  signup: async (email, password, name) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));
    set({
      user: { ...mockUser, email, name },
      isAuthenticated: true,
      isLoading: false,
    });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: (data) => {
    set(state => ({
      user: state.user ? { ...state.user, ...data } : null,
    }));
  },
}));