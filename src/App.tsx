import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { HomePage } from './pages/HomePage';
import { LearningMapPage } from './pages/LearningMapPage';
import { LessonIntroPage } from './pages/LessonIntroPage';
import { LessonPlayPage } from './pages/LessonPlayPage';
import { LessonResultPage } from './pages/LessonResultPage';
import { GamesHubPage } from './pages/GamesHubPage';
import { CompleteTheWordGamePage } from './pages/CompleteTheWordGamePage';
import { SentenceScrambleGamePage } from './pages/SentenceScrambleGamePage';
import { WordPairBurstGamePage } from './pages/WordPairBurstGamePage';
import { DailyChallengePage } from './pages/DailyChallengePage';
import { VocabularyPage } from './pages/VocabularyPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ProgressPage } from './pages/ProgressPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/learn" element={<LearningMapPage />} />
        <Route path="/learn/:courseId" element={<LearningMapPage />} />
        <Route path="/lesson/:lessonId" element={<LessonIntroPage />} />
        <Route path="/lesson/:lessonId/play" element={<LessonPlayPage />} />
        <Route path="/lesson/:lessonId/result" element={<LessonResultPage />} />
        <Route path="/games" element={<GamesHubPage />} />
        <Route path="/games/complete-the-word" element={<CompleteTheWordGamePage />} />
        <Route path="/games/sentence-scramble" element={<SentenceScrambleGamePage />} />
        <Route path="/games/word-pair-burst" element={<WordPairBurstGamePage />} />
        <Route path="/challenge" element={<DailyChallengePage />} />
        <Route path="/vocabulary" element={<VocabularyPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
