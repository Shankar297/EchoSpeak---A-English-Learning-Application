import React, { useEffect } from 'react';
import { Volume2, Gauge, Check } from 'lucide-react';
import type { ListenExercise } from '../../types/exercise';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';

interface ListenExerciseViewProps {
  exercise: ListenExercise;
  onComplete: (isCorrect: boolean, xpEarned: number) => void;
}

export const ListenExerciseView: React.FC<ListenExerciseViewProps> = ({
  exercise,
  onComplete,
}) => {
  const { isPlaying, playText } = useAudioPlayer();
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);
  const [speed, setSpeed] = React.useState<number>(1.0);

  useEffect(() => {
    // Auto-play audio on exercise mount
    playText(exercise.text, speed);
  }, [exercise.text, playText, speed]);

  const handlePlay = (rate: number = speed) => {
    setSpeed(rate);
    playText(exercise.text, rate);
  };

  const handleSubmit = () => {
    if (exercise.options && exercise.correctAnswer) {
      if (selectedOption !== null && exercise.options[selectedOption] === exercise.correctAnswer) {
        onComplete(true, exercise.xpValue);
      } else {
        onComplete(false, 0);
      }
    } else {
      onComplete(true, exercise.xpValue);
    }
  };

  return (
    <div className="space-y-6 text-center max-w-xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
        <Volume2 className="w-4 h-4" />
        Listen & Absorb
      </div>

      <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
        "{exercise.text}"
      </h2>

      {exercise.phoneticText && (
        <p className="text-xs font-mono text-cyan-400/80 bg-cyan-950/40 py-1.5 px-3 rounded-lg inline-block border border-cyan-900/40">
          {exercise.phoneticText}
        </p>
      )}

      {/* Audio Playback Controls */}
      <div className="flex items-center justify-center gap-3 py-2">
        <button
          onClick={() => handlePlay(1.0)}
          className={`px-6 py-3.5 rounded-2xl font-bold flex items-center gap-2 shadow-lg transition-all ${
            isPlaying && speed === 1.0
              ? 'bg-cyan-500 text-slate-950 shadow-cyan-500/30 scale-105'
              : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
          }`}
        >
          <Volume2 className="w-5 h-5" />
          <span>Play Audio (1.0x)</span>
        </button>

        {exercise.slowSpeedAvailable && (
          <button
            onClick={() => handlePlay(0.75)}
            className={`px-4 py-3.5 rounded-2xl font-semibold flex items-center gap-1.5 text-sm transition-all ${
              isPlaying && speed === 0.75
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700'
            }`}
            title="Listen slowly"
          >
            <Gauge className="w-4 h-4 text-cyan-400" />
            <span>0.75x Slow</span>
          </button>
        )}
      </div>

      {/* Multiple Choice Options if present */}
      {exercise.options && exercise.options.length > 0 && (
        <div className="space-y-3 pt-4 text-left">
          <p className="text-sm font-semibold text-slate-300">
            {exercise.question || 'Select the sentence you heard:'}
          </p>
          <div className="grid gap-3">
            {exercise.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedOption(idx)}
                  className={`p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
                  }`}
                >
                  <span>{opt}</span>
                  {isSelected && <Check className="w-5 h-5 text-cyan-400" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Check Answer / Continue Button */}
      <button
        onClick={handleSubmit}
        disabled={exercise.options && selectedOption === null}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-extrabold text-base shadow-lg shadow-cyan-500/20 transition-all transform active:scale-95 mt-4"
      >
        Check & Continue
      </button>
    </div>
  );
};
