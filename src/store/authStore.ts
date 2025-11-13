import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
}

const USERS_KEY = 'framez_users';
const CURRENT_USER_KEY = 'framez_current_user';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email: string, password: string) => {
    try {
      const usersJson = await SecureStore.getItemAsync(USERS_KEY);
      const users = usersJson ? JSON.parse(usersJson) : [];
      
      const user = users.find(
        (u: any) => u.email === email && u.password === password
      );

      if (!user) {
        throw new Error('Invalid email or password');
      }

      await SecureStore.setItemAsync(CURRENT_USER_KEY, JSON.stringify(user));
      
      set({ 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name,
          avatarUrl: user.avatarUrl 
        }, 
        isAuthenticated: true 
      });
    } catch (error) {
      throw error;
    }
  },

  signup: async (email: string, password: string, name: string) => {
    try {
      const usersJson = await SecureStore.getItemAsync(USERS_KEY);
      const users = usersJson ? JSON.parse(usersJson) : [];
      
      const existingUser = users.find((u: any) => u.email === email);
      if (existingUser) {
        throw new Error('User already exists');
      }

      const newUser = {
        id: `user_${Date.now()}`,
        email,
        password,
        name,
        avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff`,
        createdAt: Date.now(),
      };

      users.push(newUser);
      await SecureStore.setItemAsync(USERS_KEY, JSON.stringify(users));
      await SecureStore.setItemAsync(CURRENT_USER_KEY, JSON.stringify(newUser));

      set({ 
        user: { 
          id: newUser.id, 
          email: newUser.email, 
          name: newUser.name,
          avatarUrl: newUser.avatarUrl 
        }, 
        isAuthenticated: true 
      });
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync(CURRENT_USER_KEY);
    set({ user: null, isAuthenticated: false });
  },

  loadUser: async () => {
    try {
      const userJson = await SecureStore.getItemAsync(CURRENT_USER_KEY);
      if (userJson) {
        const user = JSON.parse(userJson);
        set({ 
          user: { 
            id: user.id, 
            email: user.email, 
            name: user.name,
            avatarUrl: user.avatarUrl 
          }, 
          isAuthenticated: true,
          isLoading: false
        });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },
}));