import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AccessibilityMode } from '@/types';

export interface UserPreferences {
  accessibilityMode: AccessibilityMode;
  fontSize: 'normal' | 'large' | 'xlarge';
  highContrast: boolean;
  reduceMotion: boolean;
  voiceEnabled: boolean;
  autoSpeak: boolean;
}

interface PreferencesState {
  preferences: UserPreferences;
  setPreference: <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => void;
  setAccessibilityMode: (mode: AccessibilityMode) => void;
  resetPreferences: () => void;
}

const defaultPreferences: UserPreferences = {
  accessibilityMode: 'standard',
  fontSize: 'normal',
  highContrast: false,
  reduceMotion: false,
  voiceEnabled: true,
  autoSpeak: true,
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      preferences: defaultPreferences,

      setPreference: (key, value) =>
        set((state) => ({
          preferences: { ...state.preferences, [key]: value },
        })),

      setAccessibilityMode: (mode) =>
        set((state) => {
          const newPrefs = { ...state.preferences, accessibilityMode: mode };

          // Auto-adjust related preferences based on mode
          switch (mode) {
            case 'visual':
              newPrefs.fontSize = 'xlarge';
              newPrefs.highContrast = true;
              newPrefs.autoSpeak = true;
              break;
            case 'motor':
              newPrefs.fontSize = 'large';
              newPrefs.reduceMotion = true;
              break;
            case 'cognitive':
              newPrefs.fontSize = 'large';
              newPrefs.reduceMotion = true;
              newPrefs.autoSpeak = true;
              break;
            case 'standard':
              // Reset to defaults
              return { preferences: defaultPreferences };
          }

          return { preferences: newPrefs };
        }),

      resetPreferences: () =>
        set({ preferences: defaultPreferences }),
    }),
    {
      name: 'accessibility-preferences',
    }
  )
);
