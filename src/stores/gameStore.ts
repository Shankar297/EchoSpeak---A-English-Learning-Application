import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GAME_RULES, calculateUserLevel, updateStreakOnPractice } from '../utils/gameRules';
import { getTodayDateString } from '../utils/dateUtils';

interface GameState {
  totalXp: number;
  userLevel: number;
  hearts: number;
  maxHearts: number;
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null;
  dailyGoalMinutes: number;
  dailyMinutesPracticedToday: number;
  comboMultiplier: number;
  unlockedAchievementIds: string[];

  // Actions
  addXp: (amount: number) => { newTotalXp: number; leveledUp: boolean; newLevel: number };
  loseHeart: () => boolean; // Returns true if hearts reached 0
  refuelHearts: () => void;
  recordPracticeSession: (minutes: number) => void;
  unlockAchievement: (achievementId: string) => boolean;
  incrementCombo: () => void;
  resetCombo: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      totalXp: 0,
      userLevel: 1,
      hearts: GAME_RULES.MAX_HEARTS,
      maxHearts: GAME_RULES.MAX_HEARTS,
      currentStreak: 0,
      longestStreak: 0,
      lastPracticeDate: null,
      dailyGoalMinutes: 10,
      dailyMinutesPracticedToday: 0,
      comboMultiplier: 1,
      unlockedAchievementIds: [],

      addXp: (amount) => {
        const currentXp = get().totalXp;
        const currentLvl = get().userLevel;
        const combo = get().comboMultiplier;
        const xpToAdd = Math.round(amount * combo);
        const newTotalXp = currentXp + xpToAdd;

        const { level: newLevel } = calculateUserLevel(newTotalXp);
        const leveledUp = newLevel > currentLvl;

        set({
          totalXp: newTotalXp,
          userLevel: newLevel,
        });

        return { newTotalXp, leveledUp, newLevel };
      },

      loseHeart: () => {
        const currentHearts = get().hearts;
        const newHearts = Math.max(0, currentHearts - 1);
        set({ hearts: newHearts, comboMultiplier: 1 });
        return newHearts === 0;
      },

      refuelHearts: () => {
        set({ hearts: GAME_RULES.MAX_HEARTS });
      },

      recordPracticeSession: (minutes) => {
        const { lastPracticeDate, currentStreak, longestStreak, dailyMinutesPracticedToday } = get();
        const today = getTodayDateString();

        const streakResult = updateStreakOnPractice(
          lastPracticeDate,
          currentStreak,
          longestStreak
        );

        const isSameDay = lastPracticeDate === today;
        const newDailyMinutes = isSameDay ? dailyMinutesPracticedToday + minutes : minutes;

        set({
          currentStreak: streakResult.newStreak,
          longestStreak: streakResult.newLongest,
          lastPracticeDate: today,
          dailyMinutesPracticedToday: newDailyMinutes,
        });
      },

      unlockAchievement: (achievementId) => {
        const current = get().unlockedAchievementIds;
        if (current.includes(achievementId)) return false;
        set({ unlockedAchievementIds: [...current, achievementId] });
        return true;
      },

      incrementCombo: () => {
        set((state) => ({
          comboMultiplier: Math.min(2.5, state.comboMultiplier + 0.1),
        }));
      },

      resetCombo: () => {
        set({ comboMultiplier: 1 });
      },
    }),
    {
      name: 'english-shadowing-game-store',
      version: 1,
    }
  )
);
