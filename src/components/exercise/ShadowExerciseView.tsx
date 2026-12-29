import React, { useState, useEffect } from 'react';
import { Volume2, Eye, EyeOff, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { ShadowExercise, ShadowMode } from '../../types/exercise';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { WaveformRecorder } from '../common/WaveformRecorder';
import { SpeechEvaluationService } from '../../services/speechEvaluationService';
import type { SpeechEvaluationResult } from '../../services/speechEvaluationService';

interface ShadowExerciseViewProps {
  exercise: ShadowExercise;
  onComplete: (isCorrect: boolean, xpEarned: number, evalResult?: SpeechEvaluationResult) => void;
}

export const ShadowExerciseView: React.FC<ShadowExerciseViewProps> = ({
  exercise,
  onComplete,
}) => {
  const [activeMode, setActiveMode] = useState<ShadowMode>(exercise.mode || 'echo');
  const [showText, setShowText] = useState<boolean>(activeMode !== 'hidden_transcript');
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [evalResult, setEvalResult] = useState<SpeechEvaluationResult | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);

  const { isPlaying, playText } = useAudioPlayer();

  useEffect(() => {
    setShowText(activeMode !== 'hidden_transcript');
  }, [activeMode]);

  const handlePlayReference = (rate: number = playbackRate) => {
    setPlaybackRate(rate);
    playText(exercise.text, rate);
  };

  const handleRecordingComplete = (blobUrl: string) => {
    setRecordedUrl(blobUrl);

    // Evaluate speech cleanly
    const evaluation = SpeechEvaluationService.evaluateRecording(
      exercise.text,
      exercise.text
    );
    setEvalResult(evaluation);
  };

  const handleFinish = () => {
    onComplete(true, exercise.xpValue, evalResult || undefined);
  };

  const modeBadges: Record<ShadowMode, { label: string; desc: string }> = {
    listen: { label: 'Mode 1: Listen', desc: 'Listen to natural rhythm' },
    echo: { label: 'Mode 2: Echo', desc: 'Audio plays, pause, then repeat aloud' },
    shadow: { label: 'Mode 3: Shadow', desc: 'Repeat along while audio plays' },
    hidden_transcript: { label: 'Mode 4: Hidden', desc: 'Listen & repeat without reading text' },
    challenge: { label: 'Mode 5: Challenge', desc: 'Speak confidently from memory' },
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto text-center">
      {/* Mode Header Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {(['listen', 'echo', 'shadow', 'hidden_transcript', 'challenge'] as ShadowMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setActiveMode(m)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeMode === m
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30 scale-105'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {m.replace('_', ' ').toUpperCase()}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400 font-medium">
          {modeBadges[activeMode].desc}
        </p>
      </div>

      {/* Target Sentence Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden space-y-3">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowText(!showText)}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors"
          >
            {showText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showText ? 'Hide Text' : 'Show Text'}</span>
          </button>

          {/* Speed selector */}
          <div className="flex items-center gap-1">
            {[0.75, 1.0, 1.25].map((rate) => (
              <button
                key={rate}
                onClick={() => handlePlayReference(rate)}
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  playbackRate === rate && isPlaying
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>

        {/* Sentence Text */}
        {showText ? (
          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl font-extrabold text-white leading-relaxed">
              "{exercise.text}"
            </h3>
            {exercise.phoneticText && (
              <p className="text-xs font-mono text-cyan-400/80">{exercise.phoneticText}</p>
            )}
          </div>
        ) : (
          <div className="py-6 text-slate-500 italic text-sm">
            🔒 Sentence hidden. Listen to the audio and speak from memory!
          </div>
        )}

        {/* Audio Reference Trigger */}
        <button
          onClick={() => handlePlayReference(1.0)}
          className={`w-full py-3 rounded-2xl font-bold flex items-center justify-center gap-2 text-sm transition-all ${
            isPlaying
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>{isPlaying ? 'Playing Speaker Audio...' : 'Listen Speaker Audio'}</span>
        </button>
      </div>

      {/* Mic Recording Subsystem */}
      <div className="space-y-3">
        <WaveformRecorder
          onRecordingComplete={handleRecordingComplete}
          targetDurationSeconds={exercise.targetDurationSeconds}
        />
      </div>

      {/* Evaluation Results Card */}
      {evalResult && (
        <div className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-4 text-left space-y-2 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>{evalResult.label}</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full border border-slate-700">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Local Practice Score</span>
            </div>
          </div>

          <p className="text-xs text-slate-300">{evalResult.feedbackMessage}</p>
        </div>
      )}

      {/* Continue Button */}
      <button
        onClick={handleFinish}
        disabled={!recordedUrl}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 text-slate-950 font-extrabold text-base shadow-lg shadow-emerald-500/20 transition-all transform active:scale-95 flex items-center justify-center gap-2"
      >
        <Sparkles className="w-5 h-5" />
        <span>Complete & Claim XP (+{exercise.xpValue} XP)</span>
      </button>
    </div>
  );
};
