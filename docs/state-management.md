# State Management & Persistent Stores

EchoSpeak uses 5 modular Zustand stores with `persist` middleware:

1. **`gameStore`**:
   - `totalXp`, `currentStreak`, `hearts`, `dailyGoalMinutes`, `dailyMinutesPracticedToday`, `unlockedAchievementIds`.
   - LocalStorage key: `english-shadowing-game-store`.

2. **`learningStore`**:
   - `activeCourseId`, `activeLevel`, `completedLessonIds`, `sessionResults`.
   - LocalStorage key: `english-shadowing-learning-store`.

3. **`userStore`**:
   - `profile` (name, avatar, target level, onboarding state), `favoriteLessonIds`, `weakAreas`.
   - LocalStorage key: `english-shadowing-user-store`.

4. **`settingsStore`**:
   - `speechRate` (0.75x - 1.5x), `soundFxEnabled`, `theme`.
   - LocalStorage key: `english-shadowing-settings-store`.

5. **`audioStore`**:
   - Transient audio player & recorder status (`isPlaying`, `isRecording`, `volumeLevel`).
