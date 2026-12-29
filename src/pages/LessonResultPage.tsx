import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Sparkles, Flame, RotateCcw, ArrowRight, Trophy } from 'lucide-react';
import { useLearningStore } from '../stores/learningStore';
import { useGameStore } from '../stores/gameStore';

export const LessonResultPage: React.FC = () => {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId: string }>();

  const { sessionResults, resetSession } = useLearningStore();
  const { currentStreak } = useGameStore();

  const totalExercises = sessionResults.length;
  const correctCount = sessionResults.filter((r) => r.isCorrect).length;
  const accuracyPercent = totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 100;
  const xpEarned = sessionResults.reduce((sum, r) => sum + r.xpEarned, 0) + 50; // Include lesson completion bonus

  useEffect(() => {
    // Record practice session minutes on mount
    useGameStore.getState().recordPracticeSession(5);

    // Fire confetti victory animation
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  const handleContinuePath = () => {
    resetSession();
    navigate('/learn');
  };

  const handlePracticeAgain = () => {
    resetSession();
    navigate(`/lesson/${lessonId}/play`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 md:p-8">
      <div className="max-w-md mx-auto w-full text-center space-y-6 my-auto py-8">
        {/* Victory Icon */}
        <div className="relative inline-block">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-yellow-400 to-amber-500 flex items-center justify-center shadow-xl shadow-yellow-500/25 animate-bounce-gentle">
            <Trophy className="w-12 h-12 text-slate-950" />
          </div>
          <Sparkles className="w-6 h-6 text-yellow-300 absolute -top-2 -right-2 animate-ping" />
        </div>

        {/* Title */}
        <div className="space-y-1">
          <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-400">
            Game Session Completed!
          </span>
          <h1 className="text-4xl font-black text-white">🎉 Lesson Complete!</h1>
        </div>

        {/* Rewards Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {/* XP Banner */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 text-center space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-amber-400 text-xs font-bold uppercase">
              <Sparkles className="w-4 h-4 fill-amber-400" />
              XP Earned
            </div>
            <span className="text-3xl font-black text-white">+{xpEarned} XP</span>
          </div>

          {/* Streak Banner */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-4 text-center space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-orange-400 text-xs font-bold uppercase">
              <Flame className="w-4 h-4 fill-orange-400" />
              Streak
            </div>
            <span className="text-3xl font-black text-white">{currentStreak} Days</span>
          </div>
        </div>

        {/* Performance Breakdown */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 text-left space-y-3 shadow-xl">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2">
            Performance Summary
          </h3>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300 font-medium">Accuracy Score</span>
            <span className="font-extrabold text-emerald-400">{accuracyPercent}%</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300 font-medium">Exercises Mastered</span>
            <span className="font-extrabold text-white">
              {correctCount} / {totalExercises}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300 font-medium">New Vocabulary</span>
            <span className="font-extrabold text-cyan-400">3 words</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <button
            onClick={handleContinuePath}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-95"
          >
            <span>Continue Learning Path</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={handlePracticeAgain}
            className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practice Lesson Again</span>
          </button>
        </div>
      </div>
    </div>
  );
};
