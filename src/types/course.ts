export type LevelCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface LevelInfo {
  code: LevelCode;
  name: string;
  description: string;
  iconName: string;
  badgeColor: string;
  order: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: LevelCode;
  icon: string;
  bannerImage?: string;
  unitIds: string[];
}

export interface Unit {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  icon: string;
  color: string;
  lessonIds: string[];
}

export type LessonStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  unitId: string;
  level: LevelCode;
  order: number;
  estimatedMinutes: number;
  xpReward: number;
  prerequisiteLessonIds: string[];
  exerciseIds: string[];
  targetVocabularyIds?: string[];
  summaryText?: string;
}
