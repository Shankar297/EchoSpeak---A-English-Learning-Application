import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Flame, Trophy, Target, ArrowRight, Zap, BookOpen, Mic } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { WordOfTheDayModal } from '../components/common/WordOfTheDayModal';
import { ProgressBar } from '../components/common/ProgressBar';
import { useGameStore } from '../stores/gameStore';
import { useUserStore } from '../stores/userStore';
import { useLearningStore } from '../stores/learningStore';
import { contentRepository } from '../services/contentRepository';
import type { Lesson } from '../types/course';
import type { DailyChallenge } from '../types/dailyChallenge';
import { calculateUserLevel } from '../utils/gameRules';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useUserStore();
  const { totalXp, currentStreak, dailyGoalMinutes, dailyMinutesPracticedToday } = useGameStore();
  const { completedLessonIds } = useLearningStore();

  const [recommendedLesson, setRecommendedLesson] = useState<Lesson | null>(null);
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallenge | null>(null);
  const [refillModalOpen, setRefillModalOpen] = useState(false);
  const [wordOfTheDayOpen, setWordOfTheDayOpen] = useState(false);

  useEffect(() => {
    // Show Word of the Day only ONCE per calendar day
    const todayStr = new Date().toISOString().split('T')[0];
    const lastShown = localStorage.getItem('lastWordOfTheDayShownDate');

    if (lastShown !== todayStr) {
      setWordOfTheDayOpen(true);
      localStorage.setItem('lastWordOfTheDayShownDate', todayStr);
    }
  }, []);

  useEffect(() => {
    async function loadData() {
      const lessons = await contentRepository.getLessonsByUnitId('unit-a1-1');
      const uncompleted = lessons.find((l) => !completedLessonIds.includes(l.id)) || lessons[0];
      setRecommendedLesson(uncompleted);

      const challenge = await contentRepository.getDailyChallenge();
      setDailyChallenge(challenge);
    }
    loadData();
  }, [completedLessonIds]);

  const { level, currentXpInLevel, xpNeededForNextLevel, progressPercent: xpProgressPercent } = calculateUserLevel(totalXp);
  const goalPercent = Math.min(100, Math.round((dailyMinutesPracticedToday / Math.max(1, dailyGoalMinutes)) * 100));

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-4xl">
          {/* Greeting & Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="space-y-1 relative z-10">
              <span className="text-xs uppercase font-extrabold tracking-widest text-cyan-400">
                Welcome back
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-white">
                {getGreeting()}, {profile.name} 👋
              </h1>
              <p className="text-xs md:text-sm text-slate-400">
                Ready to turn speaking practice into a game session today?
              </p>
            </div>

            <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 px-4 py-3 rounded-2xl shrink-0">
              <Flame className="w-7 h-7 text-amber-500 fill-amber-500" />
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">Streak</span>
                <span className="text-lg font-black text-white">{currentStreak} Day Speaking Streak</span>
              </div>
            </div>
          </div>

          {/* Core Prompt Action: What should I do now? */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Primary CTA: Continue Learning */}
            <div className="bg-gradient-to-br from-cyan-950/80 to-blue-950/80 border border-cyan-500/40 rounded-3xl p-6 space-y-4 shadow-xl relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider border border-cyan-500/40">
                  Primary Action
                </span>
                <span className="text-xs text-cyan-300 font-semibold">
                  {recommendedLesson?.estimatedMinutes || 5} min session
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-black text-white group-hover:text-cyan-300 transition-colors">
                  {recommendedLesson ? recommendedLesson.title : 'Continue Learning Path'}
                </h3>
                <p className="text-xs text-slate-300">
                  {recommendedLesson ? recommendedLesson.subtitle : 'Master natural shadowing & daily sentences.'}
                </p>
              </div>

              <button
                onClick={() => navigate(recommendedLesson ? `/lesson/${recommendedLesson.id}` : '/learn')}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-base shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all transform active:scale-95"
              >
                <Play className="w-5 h-5 fill-slate-950" />
                <span>Continue Learning →</span>
              </button>
            </div>

            {/* Daily Goal Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-white text-base">Today's Goal</h3>
                </div>
                <span className="text-sm font-black text-amber-400">{goalPercent}%</span>
              </div>

              <ProgressBar progressPercent={goalPercent} colorClass="from-amber-500 to-orange-500" />

              <p className="text-xs text-slate-400">
                {dailyMinutesPracticedToday} of {dailyGoalMinutes} minutes practiced today.
              </p>

              <button
                onClick={() => navigate('/challenge')}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-colors"
              >
                <Zap className="w-4 h-4 fill-amber-400" />
                <span>Start Daily Challenge (+100 XP)</span>
              </button>
            </div>
          </div>

          {/* Today's Mission & Skill Progress Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Today's Missions */}
            <div className="md:col-span-2 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <h3 className="font-bold text-white text-base">Today's Mission</h3>
                </div>
                <span className="text-xs font-bold text-yellow-400 bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/30">
                  +100 XP Bonus
                </span>
              </div>

              <div className="space-y-3">
                {dailyChallenge?.missions.map((m) => (
                  <div
                    key={m.id}
                    className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                        {m.type === 'shadow_sentences' ? <Mic className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{m.title}</h4>
                        <p className="text-xs text-slate-400">{m.description}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-lg border border-cyan-800">
                      +{m.xpReward} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Level XP Progress Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
                Level Progress
              </h3>

              <div className="text-center py-2 space-y-1">
                <span className="text-3xl font-black text-white">Level {level}</span>
                <p className="text-xs text-slate-400">
                  {currentXpInLevel} / {xpNeededForNextLevel} XP to Level {level + 1}
                </p>
              </div>

              <ProgressBar progressPercent={xpProgressPercent} />

              <button
                onClick={() => navigate('/learn')}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold text-xs flex items-center justify-center gap-1 border border-slate-700 transition-colors"
              >
                <span>View Learning Path</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
      <WordOfTheDayModal
        isOpen={wordOfTheDayOpen}
        onClose={() => setWordOfTheDayOpen(false)}
        autoCloseSeconds={15}
      />
    </div>
  );
};
