export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'streak' | 'xp' | 'lessons' | 'shadow' | 'vocabulary' | 'mastery';
  requiredCount: number;
  currentCount?: number;
  unlocked: boolean;
  unlockedAt?: string;
  xpReward: number;
}
