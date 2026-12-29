# Content System & Data Hierarchy

EchoSpeak uses a hierarchical data model:

```
Course (A1, A2, B1, B2, C1)
  └── Unit (Unit 1: Basics, Unit 2: Daily Conversation...)
        └── Lesson (Greeting, Coffee Shop, Travel...)
              └── Exercise (Listen, Shadow, Multiple Choice, Fill Blank, Vocab, Dialogue)
                    └── Sentence & Vocabulary Items
```

## Content Repository
All content access passes through `ContentRepository` in `src/services/contentRepository.ts`.

### Key Methods:
- `getCourses()`
- `getUnitsByCourseId(courseId)`
- `getLessonsByUnitId(unitId)`
- `getExercisesByLessonId(lessonId)`
- `getSentences()`
- `getVocabularyList()` (200 curated entries)
- `getAchievements()`
- `getDailyChallenge()`
