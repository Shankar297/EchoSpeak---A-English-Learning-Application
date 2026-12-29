import React, { useState } from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import type { MultipleChoiceExercise } from '../../types/exercise';

interface MultipleChoiceViewProps {
  exercise: MultipleChoiceExercise;
  onComplete: (isCorrect: boolean, xpEarned: number) => void;
}

export const MultipleChoiceView: React.FC<MultipleChoiceViewProps> = ({
  exercise,
  onComplete,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleSubmit = () => {
    if (selectedIndex === null) return;
    const isCorrect = selectedIndex === exercise.correctOptionIndex;
    onComplete(isCorrect, isCorrect ? exercise.xpValue : 0);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          Multiple Choice
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-white leading-snug">
          {exercise.prompt}
        </h2>
      </div>

      {/* Options Grid */}
      <div className="space-y-3">
        {exercise.options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`w-full p-4 rounded-2xl border text-left font-medium text-base transition-all flex items-center justify-between ${
                isSelected
                  ? 'bg-purple-500/20 border-purple-500 text-white shadow-lg shadow-purple-500/20 scale-[1.01]'
                  : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
              }`}
            >
              <span>{option}</span>
              {isSelected && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
            </button>
          );
        })}
      </div>

      <button
        onClick={handleSubmit}
        disabled={selectedIndex === null}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 disabled:opacity-50 text-white font-extrabold text-base shadow-lg shadow-purple-500/20 transition-all transform active:scale-95 mt-4"
      >
        Submit Answer
      </button>
    </div>
  );
};
