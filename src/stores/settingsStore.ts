import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  soundEnabled: boolean;
  speechRate: number; // 0.75, 1.0, 1.25, 1.5
  volume: number; // 0.0 to 1.0
  autoPlayAudio: boolean;
  theme: 'dark' | 'light';

  // Actions
  setSoundEnabled: (enabled: boolean) => void;
  setSpeechRate: (rate: number) => void;
  setVolume: (vol: number) => void;
  setAutoPlayAudio: (autoPlay: boolean) => void;
  setTheme: (theme: 'dark' | 'light') => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundEnabled: true,
      speechRate: 1.0,
      volume: 1.0,
      autoPlayAudio: true,
      theme: 'dark',

      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setSpeechRate: (rate) => set({ speechRate: rate }),
      setVolume: (vol) => set({ volume: vol }),
      setAutoPlayAudio: (autoPlay) => set({ autoPlayAudio: autoPlay }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'english-shadowing-settings-store',
      version: 1,
    }
  )
);
