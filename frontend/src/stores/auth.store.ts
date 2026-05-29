import { create } from "zustand";
import type { User } from "../@types";

interface AuthStoreProps {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (payload: User) => void;
  logout: () => void;
}

const useAuthStore = create<AuthStoreProps>()((set) => ({
  user: null,
  isAuthenticated: false,

  setUser: (payload) =>
    set({
      user: payload,
      isAuthenticated: true,
    }),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
    }),
}));

export default useAuthStore;
