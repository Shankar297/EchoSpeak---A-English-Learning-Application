export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  scorePercent: number;
  xpEarned: number;
  attemptsCount: number;
  lastAttemptDate: string;
  isPerfect: boolean;
}

export interface UserProgressData {
  totalXp: number;
  userLevel: number;
  hearts: number;
  maxHearts: number;
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null;
  completedLessonIds: string[];
  lessonProgressMap: Record<string, LessonProgress>;
  unlockedAchievementIds: string[];
  learnedVocabularyIds: string[];
  weakAreaTags: string[];
  favoriteLessonIds: string[];
  dailyMinutesPracticedToday: number;
  todayChallengeCompleted: boolean;
}
