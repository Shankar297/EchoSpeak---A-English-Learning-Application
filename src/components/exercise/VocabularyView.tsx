import React from 'react';
import { BookOpen, Volume2, Sparkles } from 'lucide-react';
import type { VocabularyExercise } from '../../types/exercise';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';

interface VocabularyViewProps {
  exercise: VocabularyExercise;
  onComplete: (isCorrect: boolean, xpEarned: number) => void;
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  exercise,
  onComplete,
}) => {
  const { playText, isPlaying } = useAudioPlayer();

  const handlePlayWord = () => {
    playText(exercise.word);
  };

  const handlePlayExample = () => {
    playText(exercise.exampleSentence);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
        <BookOpen className="w-4 h-4" />
        New Vocabulary Word
      </div>

      {/* Word Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="space-y-1">
          <span className="text-xs uppercase font-bold text-slate-500 tracking-widest">
            {exercise.partOfSpeech}
          </span>
          <h2 className="text-3xl font-black text-white">{exercise.word}</h2>
          <p className="text-sm font-mono text-emerald-400/80">{exercise.phonetic}</p>
        </div>

        <button
          onClick={handlePlayWord}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 transition-all ${
            isPlaying
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>Pronounce Word</span>
        </button>

        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 text-left space-y-2">
          <p className="text-sm text-slate-300 font-medium">
            <span className="text-emerald-400 font-bold">Meaning: </span>
            {exercise.meaning}
          </p>
          <div className="pt-2 border-t border-slate-800/80">
            <p className="text-xs text-slate-400 font-semibold mb-1">Example Sentence:</p>
            <p className="text-sm text-white italic font-medium">"{exercise.exampleSentence}"</p>
            <button
              onClick={handlePlayExample}
              className="mt-2 text-xs font-bold text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> Listen Sentence
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => onComplete(true, exercise.xpValue)}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-base shadow-lg shadow-emerald-500/20 transition-all transform active:scale-95 flex items-center justify-center gap-2"
      >
        <Sparkles className="w-5 h-5" />
        <span>I Mastered This Word (+{exercise.xpValue} XP)</span>
      </button>
    </div>
  );
};
