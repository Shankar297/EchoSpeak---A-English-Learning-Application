import type { Course, LevelInfo, Unit, Lesson } from '../types/course';
import type { Exercise } from '../types/exercise';
import type { Sentence } from '../types/sentence';
import type { VocabularyItem } from '../types/vocabulary';
import type { Achievement } from '../types/achievement';
import type { DailyChallenge } from '../types/dailyChallenge';

import levelsData from '../data/levels.json';
import coursesData from '../data/courses.json';
import unitsData from '../data/units.json';
import lessonsData from '../data/lessons.json';
import exercisesData from '../data/exercises.json';
import sentencesData from '../data/sentences.json';
import vocabularyData from '../data/vocabulary.json';
import achievementsData from '../data/achievements.json';
import dailyChallengesData from '../data/dailyChallenges.json';

export interface ContentRepository {
  getLevels(): Promise<LevelInfo[]>;
  getCourses(): Promise<Course[]>;
  getCourseById(courseId: string): Promise<Course | undefined>;
  getUnitsByCourseId(courseId: string): Promise<Unit[]>;
  getLessonsByUnitId(unitId: string): Promise<Lesson[]>;
  getLessonById(lessonId: string): Promise<Lesson | undefined>;
  getExercisesByLessonId(lessonId: string): Promise<Exercise[]>;
  getExerciseById(exerciseId: string): Promise<Exercise | undefined>;
  getSentences(): Promise<Sentence[]>;
  getSentenceById(sentenceId: string): Promise<Sentence | undefined>;
  getVocabularyList(): Promise<VocabularyItem[]>;
  getVocabularyById(vocabId: string): Promise<VocabularyItem | undefined>;
  getAchievements(): Promise<Achievement[]>;
  getDailyChallenge(): Promise<DailyChallenge>;
}

class JSONContentRepository implements ContentRepository {
  async getLevels(): Promise<LevelInfo[]> {
    return levelsData as LevelInfo[];
  }

  async getCourses(): Promise<Course[]> {
    return coursesData as Course[];
  }

  async getCourseById(courseId: string): Promise<Course | undefined> {
    return (coursesData as Course[]).find(c => c.id === courseId);
  }

  async getUnitsByCourseId(courseId: string): Promise<Unit[]> {
    return (unitsData as Unit[]).filter(u => u.courseId === courseId);
  }

  async getLessonsByUnitId(unitId: string): Promise<Lesson[]> {
    return (lessonsData as Lesson[]).filter(l => l.unitId === unitId);
  }

  async getLessonById(lessonId: string): Promise<Lesson | undefined> {
    return (lessonsData as Lesson[]).find(l => l.id === lessonId);
  }

  async getExercisesByLessonId(lessonId: string): Promise<Exercise[]> {
    return (exercisesData as unknown as Exercise[]).filter(e => e.lessonId === lessonId);
  }

  async getExerciseById(exerciseId: string): Promise<Exercise | undefined> {
    return (exercisesData as unknown as Exercise[]).find(e => e.id === exerciseId);
  }

  async getSentences(): Promise<Sentence[]> {
    return sentencesData as Sentence[];
  }

  async getSentenceById(sentenceId: string): Promise<Sentence | undefined> {
    return (sentencesData as Sentence[]).find(s => s.id === sentenceId);
  }

  async getVocabularyList(): Promise<VocabularyItem[]> {
    return vocabularyData as VocabularyItem[];
  }

  async getVocabularyById(vocabId: string): Promise<VocabularyItem | undefined> {
    return (vocabularyData as VocabularyItem[]).find(v => v.id === vocabId);
  }

  async getAchievements(): Promise<Achievement[]> {
    return achievementsData as Achievement[];
  }

  async getDailyChallenge(): Promise<DailyChallenge> {
    return dailyChallengesData as DailyChallenge;
  }
}

export const contentRepository: ContentRepository = new JSONContentRepository();
