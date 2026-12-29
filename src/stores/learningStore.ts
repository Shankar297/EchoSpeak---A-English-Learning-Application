import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LevelCode, LessonStatus } from '../types/course';
import type { ExerciseResult } from '../types/exercise';

interface LearningState {
  activeCourseId: string;
  activeLevel: LevelCode;
  activeLessonId: string | null;
  currentExerciseIndex: number;
  sessionResults: ExerciseResult[];
  completedLessonIds: string[];
  lessonStatusMap: Record<string, LessonStatus>;
  learnedVocabularyIds: string[];

  // Actions
  setActiveCourse: (courseId: string, level: LevelCode) => void;
  startLesson: (lessonId: string) => void;
  recordExerciseResult: (result: ExerciseResult) => void;
  nextExercise: () => void;
  completeLessonSession: (lessonId: string) => { xpTotal: number; accuracyPercent: number; isPerfect: boolean };
  markLessonCompleted: (lessonId: string) => void;
  isLessonUnlocked: (lessonId: string, prerequisiteIds: string[]) => boolean;
  resetSession: () => void;
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      activeCourseId: 'course-a1',
      activeLevel: 'A1',
      activeLessonId: null,
      currentExerciseIndex: 0,
      sessionResults: [],
      completedLessonIds: [],
      lessonStatusMap: {
        'lesson-a1-001': 'available',
      },
      learnedVocabularyIds: [],

      setActiveCourse: (courseId, level) => {
        set({ activeCourseId: courseId, activeLevel: level });
      },

      startLesson: (lessonId) => {
        set({
          activeLessonId: lessonId,
          currentExerciseIndex: 0,
          sessionResults: [],
        });
      },

      recordExerciseResult: (result) => {
        set((state) => ({
          sessionResults: [...state.sessionResults, result],
        }));
      },

      nextExercise: () => {
        set((state) => ({
          currentExerciseIndex: state.currentExerciseIndex + 1,
        }));
      },

      completeLessonSession: (lessonId) => {
        const results = get().sessionResults;
        const totalExercises = results.length;
        const correctCount = results.filter((r) => r.isCorrect).length;
        const accuracyPercent = totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 100;
        const isPerfect = accuracyPercent === 100;

        const xpTotal = results.reduce((sum, r) => sum + r.xpEarned, 0);

        get().markLessonCompleted(lessonId);

        return { xpTotal, accuracyPercent, isPerfect };
      },

      markLessonCompleted: (lessonId) => {
        const completed = get().completedLessonIds;
        if (!completed.includes(lessonId)) {
          set({
            completedLessonIds: [...completed, lessonId],
            lessonStatusMap: {
              ...get().lessonStatusMap,
              [lessonId]: 'completed',
            },
          });
        }
      },

      isLessonUnlocked: (_lessonId, prerequisiteIds) => {
        if (!prerequisiteIds || prerequisiteIds.length === 0) return true;
        const completed = get().completedLessonIds;
        return prerequisiteIds.every((id) => completed.includes(id));
      },

      resetSession: () => {
        set({
          activeLessonId: null,
          currentExerciseIndex: 0,
          sessionResults: [],
        });
      },
    }),
    {
      name: 'english-shadowing-learning-store',
      version: 1,
    }
  )
);
