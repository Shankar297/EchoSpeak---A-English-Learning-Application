import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProfile } from '../types/user';
import type { LevelCode } from '../types/course';
import { getTodayDateString } from '../utils/dateUtils';

interface UserState {
  profile: UserProfile;
  favoriteLessonIds: string[];
  weakAreas: string[];

  // Actions
  updateProfile: (partial: Partial<UserProfile>) => void;
  setOnboardingComplete: (targetLevel: LevelCode, dailyGoalMinutes: number) => void;
  toggleFavoriteLesson: (lessonId: string) => void;
  addWeakArea: (tag: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: {
        name: 'Learner',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        targetLevel: 'A1',
        dailyGoalMinutes: 10,
        joinDate: getTodayDateString(),
        onboardingComplete: false,
        streakFreezeActive: true,
      },
      favoriteLessonIds: [],
      weakAreas: ['Speech Velocity', 'Prepositions'],

      updateProfile: (partial) => {
        set((state) => ({
          profile: { ...state.profile, ...partial },
        }));
      },

      setOnboardingComplete: (targetLevel, dailyGoalMinutes) => {
        set((state) => ({
          profile: {
            ...state.profile,
            targetLevel,
            dailyGoalMinutes,
            onboardingComplete: true,
          },
        }));
      },

      toggleFavoriteLesson: (lessonId) => {
        const current = get().favoriteLessonIds;
        if (current.includes(lessonId)) {
          set({ favoriteLessonIds: current.filter((id) => id !== lessonId) });
        } else {
          set({ favoriteLessonIds: [...current, lessonId] });
        }
      },

      addWeakArea: (tag) => {
        const current = get().weakAreas;
        if (!current.includes(tag)) {
          set({ weakAreas: [...current, tag] });
        }
      },
    }),
    {
      name: 'english-shadowing-user-store',
      version: 1,
    }
  )
);
