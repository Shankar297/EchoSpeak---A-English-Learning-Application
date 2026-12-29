import { getTodayDateString, getYesterdayDateString } from './dateUtils';

export const GAME_RULES = {
  MAX_HEARTS: 5,
  XP_REWARDS: {
    LISTEN_EXERCISE: 5,
    EXERCISE_COMPLETE: 10,
    SHADOW_EXERCISE: 15,
    CONVERSATION_EXERCISE: 25,
    LESSON_COMPLETE: 50,
    PERFECT_LESSON_BONUS: 25,
    DAILY_MISSION_COMPLETE: 30,
    DAILY_CHALLENGE_BONUS: 100,
  },
  XP_PER_LEVEL: 250,
};

export function calculateUserLevel(totalXp: number): { level: number; currentXpInLevel: number; xpNeededForNextLevel: number; progressPercent: number } {
  const level = Math.floor(totalXp / GAME_RULES.XP_PER_LEVEL) + 1;
  const currentXpInLevel = totalXp % GAME_RULES.XP_PER_LEVEL;
  const xpNeededForNextLevel = GAME_RULES.XP_PER_LEVEL;
  const progressPercent = Math.min(100, Math.round((currentXpInLevel / GAME_RULES.XP_PER_LEVEL) * 100));

  return {
    level,
    currentXpInLevel,
    xpNeededForNextLevel,
    progressPercent,
  };
}

export function updateStreakOnPractice(
  lastPracticeDate: string | null,
  currentStreak: number,
  longestStreak: number,
  streakFreezeActive: boolean = false
): { newStreak: number; newLongest: number; todayUpdated: boolean; isNewDay: boolean } {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  if (lastPracticeDate === today) {
    // Already practiced today, keep streak unchanged
    return {
      newStreak: Math.max(currentStreak, 1),
      newLongest: Math.max(longestStreak, currentStreak, 1),
      todayUpdated: false,
      isNewDay: false,
    };
  }

  if (lastPracticeDate === yesterday) {
    // Practiced yesterday, increment streak!
    const newStreak = currentStreak + 1;
    const newLongest = Math.max(longestStreak, newStreak);
    return {
      newStreak,
      newLongest,
      todayUpdated: true,
      isNewDay: true,
    };
  }

  if (!lastPracticeDate) {
    // First time ever practicing
    return {
      newStreak: 1,
      newLongest: Math.max(longestStreak, 1),
      todayUpdated: true,
      isNewDay: true,
    };
  }

  // Missed one or more days!
  if (streakFreezeActive) {
    // Freeze protected the streak!
    return {
      newStreak: currentStreak,
      newLongest: Math.max(longestStreak, currentStreak),
      todayUpdated: true,
      isNewDay: true,
    };
  }

  // Streak resets to 1 for today's practice
  return {
    newStreak: 1,
    newLongest: Math.max(longestStreak, 1),
    todayUpdated: true,
    isNewDay: true,
  };
}
