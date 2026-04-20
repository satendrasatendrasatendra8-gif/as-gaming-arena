import { create } from "zustand";
import type { TabId, User } from "./types";

interface AppStore {
  user: User | null;
  loading: boolean;
  activeTab: TabId;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setActiveTab: (tab: TabId) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  user: null,
  loading: true,
  activeTab: "home",
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
