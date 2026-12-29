import type { LevelCode } from './course';

export interface UserProfile {
  name: string;
  avatarUrl: string;
  targetLevel: LevelCode;
  dailyGoalMinutes: number;
  joinDate: string;
  onboardingComplete: boolean;
  streakFreezeActive: boolean;
}
