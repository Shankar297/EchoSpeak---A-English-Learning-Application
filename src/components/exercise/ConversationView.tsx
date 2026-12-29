import React, { useState } from 'react';
import { MessageSquare, Volume2 } from 'lucide-react';
import type { ConversationExercise } from '../../types/exercise';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { WaveformRecorder } from '../common/WaveformRecorder';

interface ConversationViewProps {
  exercise: ConversationExercise;
  onComplete: (isCorrect: boolean, xpEarned: number) => void;
}

export const ConversationView: React.FC<ConversationViewProps> = ({
  exercise,
  onComplete,
}) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  const { playText } = useAudioPlayer();

  const currentLine = exercise.dialogue[currentLineIndex];
  const isFinished = currentLineIndex >= exercise.dialogue.length;

  const handleNextLine = () => {
    if (currentLineIndex < exercise.dialogue.length - 1) {
      setCurrentLineIndex((prev) => prev + 1);
    } else {
      onComplete(true, exercise.xpValue);
    }
  };

  const handlePlayLine = (text: string) => {
    playText(text);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
          <MessageSquare className="w-4 h-4" />
          Dialogue Shadowing
        </div>
        <h2 className="text-xl font-extrabold text-white">{exercise.title}</h2>
        <p className="text-xs text-slate-400">Role: <span className="text-cyan-400 font-bold">{exercise.userRole}</span></p>
      </div>

      {/* Chat Thread */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 md:p-6 shadow-xl space-y-4 max-h-[380px] overflow-y-auto">
        {exercise.dialogue.map((line, idx) => {
          const isCurrent = idx === currentLineIndex;
          const isPast = idx < currentLineIndex;
          return (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border transition-all ${
                isCurrent
                  ? 'bg-cyan-950/40 border-cyan-500/50 shadow-md shadow-cyan-500/10 scale-[1.01]'
                  : isPast
                  ? 'bg-slate-950/40 border-slate-800/60 opacity-80'
                  : 'bg-slate-950/20 border-slate-900 opacity-40'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <span>{line.avatar}</span>
                  <span>{line.speaker}</span>
                </span>
                <button
                  onClick={() => handlePlayLine(line.text)}
                  className="p-1 rounded-lg bg-slate-800 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm font-medium text-white">{line.text}</p>
            </div>
          );
        })}
      </div>

      {/* Current Turn Controller */}
      {!isFinished && currentLine && (
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-center space-y-3">
          {currentLine.isUserTurn ? (
            <div className="space-y-3">
              <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Your turn to speak aloud!</p>
              <WaveformRecorder
                onRecordingComplete={() => {}}
                targetDurationSeconds={4}
              />
            </div>
          ) : (
            <button
              onClick={() => handlePlayLine(currentLine.text)}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold text-sm flex items-center justify-center gap-2 border border-slate-700"
            >
              <Volume2 className="w-4 h-4" />
              Listen Speaker Line
            </button>
          )}

          <button
            onClick={handleNextLine}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm transition-all transform active:scale-95"
          >
            {currentLineIndex < exercise.dialogue.length - 1 ? 'Next Dialogue Line' : 'Finish Conversation (+25 XP)'}
          </button>
        </div>
      )}
    </div>
  );
};
