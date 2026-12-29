import React, { useState } from 'react';
import { Type } from 'lucide-react';
import type { FillBlankExercise } from '../../types/exercise';

interface FillBlankViewProps {
  exercise: FillBlankExercise;
  onComplete: (isCorrect: boolean, xpEarned: number) => void;
}

export const FillBlankView: React.FC<FillBlankViewProps> = ({
  exercise,
  onComplete,
}) => {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!selectedWord) return;
    const isCorrect = selectedWord.trim().toLowerCase() === exercise.missingWord.trim().toLowerCase();
    onComplete(isCorrect, isCorrect ? exercise.xpValue : 0);
  };

  // Replace ___ in template with selected word or empty placeholder
  const renderSentence = () => {
    const parts = exercise.sentenceTemplate.split('___');
    return (
      <p className="text-xl md:text-2xl font-bold text-white leading-relaxed">
        {parts[0]}
        <span className="inline-block border-b-2 border-cyan-400 text-cyan-300 font-extrabold px-3 py-0.5 mx-1 min-w-[80px] text-center bg-cyan-950/40 rounded-t-lg">
          {selectedWord || '___'}
        </span>
        {parts[1]}
      </p>
    );
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
        <Type className="w-4 h-4" />
        Fill in the Blank
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
        {renderSentence()}
      </div>

      <div className="space-y-3 pt-2">
        <p className="text-xs font-semibold text-slate-400">Select the correct word to complete:</p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {exercise.options.map((word, idx) => {
            const isSelected = selectedWord === word;
            return (
              <button
                key={idx}
                onClick={() => setSelectedWord(word)}
                className={`px-5 py-3 rounded-2xl border font-bold text-sm transition-all transform active:scale-95 ${
                  isSelected
                    ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/30 scale-105'
                    : 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!selectedWord}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-extrabold text-base shadow-lg shadow-cyan-500/20 transition-all transform active:scale-95 mt-4"
      >
        Verify Completion
      </button>
    </div>
  );
};
