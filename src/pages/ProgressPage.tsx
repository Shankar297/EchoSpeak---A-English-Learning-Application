import React from 'react';
import { BarChart2, Zap, Flame, Clock, Award, ShieldCheck } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { ProgressBar } from '../components/common/ProgressBar';
import { useGameStore } from '../stores/gameStore';
import { useUserStore } from '../stores/userStore';
import { useLearningStore } from '../stores/learningStore';
import { calculateUserLevel } from '../utils/gameRules';

export const ProgressPage: React.FC = () => {
  const { totalXp, currentStreak, dailyMinutesPracticedToday } = useGameStore();
  const { weakAreas } = useUserStore();
  const { completedLessonIds } = useLearningStore();
  const [refillModalOpen, setRefillModalOpen] = React.useState(false);

  const { level, currentXpInLevel, xpNeededForNextLevel, progressPercent } = calculateUserLevel(totalXp);

  const skills = [
    { name: 'Speaking Fluency', score: 85, color: 'from-cyan-500 to-blue-500' },
    { name: 'Listening Comprehension', score: 92, color: 'from-purple-500 to-indigo-500' },
    { name: 'Vocabulary Context', score: 78, color: 'from-emerald-500 to-teal-500' },
    { name: 'Pronunciation & Rhythm', score: 88, color: 'from-amber-500 to-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-2 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
              <BarChart2 className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-black text-white">Speaking Progress & Analytics</h1>
            <p className="text-xs text-slate-400">Track your measurable speaking growth and skill breakdown.</p>
          </div>

          {/* Core Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 text-center space-y-1 shadow-xl">
              <Zap className="w-5 h-5 text-yellow-400 mx-auto" />
              <span className="text-xs font-bold text-slate-400 uppercase">Total XP</span>
              <h3 className="text-2xl font-black text-white">{totalXp}</h3>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 text-center space-y-1 shadow-xl">
              <Flame className="w-5 h-5 text-amber-500 mx-auto fill-amber-500" />
              <span className="text-xs font-bold text-slate-400 uppercase">Current Streak</span>
              <h3 className="text-2xl font-black text-white">{currentStreak} Days</h3>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 text-center space-y-1 shadow-xl">
              <Clock className="w-5 h-5 text-cyan-400 mx-auto" />
              <span className="text-xs font-bold text-slate-400 uppercase">Practice Today</span>
              <h3 className="text-2xl font-black text-white">{dailyMinutesPracticedToday} mins</h3>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 text-center space-y-1 shadow-xl">
              <Award className="w-5 h-5 text-emerald-400 mx-auto" />
              <span className="text-xs font-bold text-slate-400 uppercase">Lessons Mastered</span>
              <h3 className="text-2xl font-black text-white">{completedLessonIds.length}</h3>
            </div>
          </div>

          {/* Level Progress */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-lg">Level {level} Speaking Mastery</h3>
              <span className="text-xs font-bold text-cyan-400">
                {currentXpInLevel} / {xpNeededForNextLevel} XP
              </span>
            </div>
            <ProgressBar progressPercent={progressPercent} />
          </div>

          {/* Skill Breakdown */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl">
            <h3 className="font-extrabold text-white text-lg border-b border-slate-800 pb-3">
              Skill Progress Radar
            </h3>

            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    <span className="font-black text-cyan-400">{skill.score}%</span>
                  </div>
                  <ProgressBar progressPercent={skill.score} colorClass={skill.color} />
                </div>
              ))}
            </div>
          </div>

          {/* Weak Areas Recommendation */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl">
            <h3 className="font-extrabold text-white text-base flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              Target Focus Areas
            </h3>
            <p className="text-xs text-slate-400">
              Based on recent shadowing practice sessions, these areas are flagged for bonus practice:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {weakAreas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold"
                >
                  🎯 {area}
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
