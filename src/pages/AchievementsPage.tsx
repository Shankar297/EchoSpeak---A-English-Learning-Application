import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Sparkles, CheckCircle2, Flame, Mic, Footprints, Zap, BookOpen, Lock } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { contentRepository } from '../services/contentRepository';
import type { Achievement } from '../types/achievement';
import { useGameStore } from '../stores/gameStore';
import { useLearningStore } from '../stores/learningStore';

export const AchievementsPage: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const { unlockedAchievementIds, unlockAchievement, addXp, totalXp, currentStreak } = useGameStore();
  const { completedLessonIds } = useLearningStore();
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  useEffect(() => {
    async function loadAchievements() {
      const list = await contentRepository.getAchievements();
      setAchievements(list);
    }
    loadAchievements();
  }, []);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Footprints':
        return Footprints;
      case 'Mic':
        return Mic;
      case 'Flame':
        return Flame;
      case 'Zap':
        return Zap;
      case 'Trophy':
        return Trophy;
      case 'Sparkles':
        return Sparkles;
      default:
        return BookOpen;
    }
  };

  // Check current progress vs requirement
  const getAchievementProgress = (ach: Achievement): { isEligible: boolean; progressLabel: string } => {
    switch (ach.id) {
      case 'achieve-first-lesson': {
        const count = completedLessonIds.length;
        return {
          isEligible: count >= 1,
          progressLabel: `${Math.min(1, count)} / 1 Lesson`,
        };
      }
      case 'achieve-first-shadow': {
        const count = completedLessonIds.length > 0 || totalXp > 0 ? 1 : 0;
        return {
          isEligible: count >= 1,
          progressLabel: `${count} / 1 Shadowing`,
        };
      }
      case 'achieve-streak-3': {
        return {
          isEligible: currentStreak >= 3,
          progressLabel: `${currentStreak} / 3 Streak Days`,
        };
      }
      case 'achieve-streak-7': {
        return {
          isEligible: currentStreak >= 7,
          progressLabel: `${currentStreak} / 7 Streak Days`,
        };
      }
      case 'achieve-xp-500': {
        return {
          isEligible: totalXp >= 500,
          progressLabel: `${totalXp} / 500 XP`,
        };
      }
      case 'achieve-perfect-lesson': {
        const count = completedLessonIds.length > 0 ? 1 : 0;
        return {
          isEligible: count >= 1,
          progressLabel: `${count} / 1 Perfect Session`,
        };
      }
      default:
        return { isEligible: false, progressLabel: '0 / 1 Goal' };
    }
  };

  const handleClaim = (ach: Achievement, isEligible: boolean) => {
    if (!isEligible) return; // Strict lock check

    const success = unlockAchievement(ach.id);
    if (success) {
      addXp(ach.xpReward);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-2 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center border border-yellow-500/30">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
            <h1 className="text-3xl font-black text-white">Achievements & Trophies</h1>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Complete English learning goals & daily practice to unlock achievement badges and claim bonus XP!
            </p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {achievements.map((ach) => {
              const Icon = getIconComponent(ach.icon);
              const isAlreadyUnlocked = unlockedAchievementIds.includes(ach.id);
              const { isEligible, progressLabel } = getAchievementProgress(ach);

              return (
                <div
                  key={ach.id}
                  className={`bg-slate-900/80 border rounded-3xl p-5 shadow-xl flex items-start gap-4 transition-all ${
                    isAlreadyUnlocked
                      ? 'border-yellow-500/40 bg-yellow-950/10'
                      : isEligible
                      ? 'border-cyan-500/40 bg-cyan-950/10 animate-pulse-subtle'
                      : 'border-slate-800/80 opacity-70'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                      isAlreadyUnlocked
                        ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40'
                        : isEligible
                        ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                        : 'bg-slate-850 text-slate-600 border-slate-800'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-base">{ach.title}</h3>
                      <span className="text-xs font-bold text-yellow-400">+{ach.xpReward} XP</span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">{ach.description}</p>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-slate-500">
                        {progressLabel}
                      </span>

                      {isAlreadyUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                          <CheckCircle2 className="w-4 h-4" /> Unlocked
                        </span>
                      ) : isEligible ? (
                        <button
                          onClick={() => handleClaim(ach, isEligible)}
                          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-1 transition-all transform active:scale-95"
                        >
                          <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                          <span>Claim Reward (+{ach.xpReward} XP)</span>
                        </button>
                      ) : (
                        <button
                          disabled
                          className="px-3 py-1 rounded-xl bg-slate-800/80 text-slate-500 font-bold text-xs border border-slate-700/60 cursor-not-allowed flex items-center gap-1"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Locked</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
