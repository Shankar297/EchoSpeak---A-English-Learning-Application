import { describe, it, expect } from 'vitest';
import { contentRepository } from '../services/contentRepository';

describe('ContentRepository Data Access Layer', () => {
  it('retrieves courses correctly', async () => {
    const courses = await contentRepository.getCourses();
    expect(courses.length).toBeGreaterThan(0);
    expect(courses[0]).toHaveProperty('title');
  });

  it('retrieves lessons by unit id', async () => {
    const lessons = await contentRepository.getLessonsByUnitId('unit-a1-1');
    expect(lessons.length).toBeGreaterThan(0);
    expect(lessons[0].unitId).toBe('unit-a1-1');
  });

  it('retrieves exercises by lesson id', async () => {
    const exercises = await contentRepository.getExercisesByLessonId('lesson-a1-001');
    expect(exercises.length).toBeGreaterThan(0);
    expect(exercises[0]).toHaveProperty('type');
  });
});
