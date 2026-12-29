import React from 'react';
import { Mic, Square, Play, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { AudioVisualizer } from './AudioVisualizer';

interface WaveformRecorderProps {
  onRecordingComplete: (blobUrl: string) => void;
  targetDurationSeconds?: number;
}

export const WaveformRecorder: React.FC<WaveformRecorderProps> = ({
  onRecordingComplete,
  targetDurationSeconds = 5,
}) => {
  const {
    state,
    audioBlobUrl,
    durationSeconds,
    audioLevel,
    errorMessage,
    startRecording,
    stopRecording,
    resetRecorder,
  } = useAudioRecorder();

  const handleToggleRecord = async () => {
    if (state === 'recording') {
      stopRecording();
    } else {
      await startRecording();
    }
  };

  React.useEffect(() => {
    if (state === 'completed' && audioBlobUrl) {
      onRecordingComplete(audioBlobUrl);
    }
  }, [state, audioBlobUrl, onRecordingComplete]);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl max-w-md mx-auto text-center space-y-4">
      {/* Visualizer Wave */}
      <AudioVisualizer level={audioLevel} isRecording={state === 'recording'} />

      {/* Recording Status / Timer */}
      <div className="space-y-1">
        {state === 'idle' && (
          <p className="text-sm font-medium text-slate-300">Tap microphone and speak out loud!</p>
        )}
        {state === 'requesting_permission' && (
          <p className="text-sm font-medium text-cyan-400 animate-pulse">Requesting mic access...</p>
        )}
        {state === 'recording' && (
          <div className="flex items-center justify-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <span className="text-sm font-bold text-rose-400 font-mono">
              00:{durationSeconds < 10 ? `0${durationSeconds}` : durationSeconds} / 00:{targetDurationSeconds < 10 ? `0${targetDurationSeconds}` : targetDurationSeconds}s
            </span>
          </div>
        )}
        {state === 'completed' && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            Practice recording completed
          </div>
        )}
        {state === 'error' && (
          <div className="flex items-center justify-center gap-2 text-rose-400 text-xs font-medium bg-rose-500/10 border border-rose-500/30 p-2.5 rounded-xl">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage || 'Microphone error'}</span>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-4 pt-2">
        {state === 'completed' && audioBlobUrl ? (
          <>
            {/* Play Recorded Audio */}
            <button
              onClick={() => {
                const audio = new Audio(audioBlobUrl);
                audio.play();
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold text-sm transition-all"
            >
              <Play className="w-4 h-4 fill-cyan-400" />
              Listen to My Voice
            </button>

            {/* Re-record */}
            <button
              onClick={resetRecorder}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Record again"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </>
        ) : (
          /* Mic Button */
          <button
            onClick={handleToggleRecord}
            disabled={state === 'requesting_permission'}
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
              state === 'recording'
                ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/40 scale-105 animate-pulse'
                : 'bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-cyan-500/30 hover:scale-105'
            }`}
          >
            {state === 'recording' ? (
              <Square className="w-8 h-8 text-white fill-white" />
            ) : (
              <Mic className="w-8 h-8 text-white" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};
