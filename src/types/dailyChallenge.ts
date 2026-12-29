export interface DailyMission {
  id: string;
  title: string;
  description: string;
  type: 'shadow_sentences' | 'learn_words' | 'complete_lesson' | 'perfect_exercise';
  targetCount: number;
  currentCount: number;
  completed: boolean;
  xpReward: number;
}

export interface DailyChallenge {
  date: string;
  title: string;
  description: string;
  bonusXp: number;
  missions: DailyMission[];
}
