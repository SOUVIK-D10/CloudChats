import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  isClassicLayout: boolean;
  toggleLayout: () => void;
  setLayout: (isClassic: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      isClassicLayout: true,
      toggleLayout: () => set((state) => ({ isClassicLayout: !state.isClassicLayout })),
      setLayout: (isClassic) => set({ isClassicLayout: isClassic }),
    }),
    {
      name: 'cloudchat-settings-storage', // unique key in localStorage
    }
  )
);