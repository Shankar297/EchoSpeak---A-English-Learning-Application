import React from 'react';
import { Play, Lock, CheckCircle2, Star } from 'lucide-react';
import type { Lesson, LessonStatus } from '../../types/course';

interface LearningPathNodeProps {
  lesson: Lesson;
  status: LessonStatus;
  order: number;
  onSelectLesson: (lessonId: string) => void;
}

export const LearningPathNode: React.FC<LearningPathNodeProps> = ({
  lesson,
  status,
  order,
  onSelectLesson,
}) => {
  // S-curve offset calculation for vertical path map aesthetics
  const offsets = [0, 48, 80, 48, 0, -48, -80, -48];
  const xOffset = offsets[order % offsets.length];

  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';
  const isAvailable = status === 'available' || status === 'in_progress';

  return (
    <div
      className="flex flex-col items-center my-6 relative transition-transform duration-300"
      style={{ transform: `translateX(${xOffset}px)` }}
    >
      {/* Node Button */}
      <button
        onClick={() => {
          if (!isLocked) onSelectLesson(lesson.id);
        }}
        disabled={isLocked}
        className={`w-20 h-20 rounded-full flex items-center justify-center relative shadow-xl transition-all duration-300 transform active:scale-95 ${
          isCompleted
            ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 shadow-emerald-500/30 border-4 border-slate-900 hover:scale-105'
            : isAvailable
            ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 shadow-cyan-500/40 border-4 border-slate-900 animate-pulse-subtle hover:scale-110 shadow-glow-cyan'
            : 'bg-slate-800 text-slate-500 border-4 border-slate-900 cursor-not-allowed opacity-75'
        }`}
      >
        {/* Ring Glow */}
        {isAvailable && (
          <span className="absolute -inset-2 rounded-full border-2 border-cyan-400/50 animate-ping opacity-30 pointer-events-none" />
        )}

        {isCompleted ? (
          <CheckCircle2 className="w-9 h-9" />
        ) : isAvailable ? (
          <Play className="w-8 h-8 fill-slate-950 translate-x-0.5" />
        ) : (
          <Lock className="w-7 h-7 text-slate-600" />
        )}
      </button>

      {/* Label Box */}
      <div className="mt-2.5 text-center max-w-[160px]">
        <span
          className={`inline-block px-3 py-1 rounded-xl text-xs font-bold shadow-md border ${
            isCompleted
              ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
              : isAvailable
              ? 'bg-cyan-950/90 border-cyan-500/50 text-cyan-200'
              : 'bg-slate-900/90 border-slate-800 text-slate-400'
          }`}
        >
          {lesson.title}
        </span>
        <div className="flex items-center justify-center gap-1 mt-1 text-[11px] text-amber-400 font-semibold">
          <Star className="w-3 h-3 fill-amber-400" />
          <span>+{lesson.xpReward} XP</span>
        </div>
      </div>
    </div>
  );
};
