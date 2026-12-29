import React from 'react';

interface AudioVisualizerProps {
  level: number; // 0 to 100
  isRecording: boolean;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ level, isRecording }) => {
  const bars = 16;

  return (
    <div className="flex items-center justify-center gap-1.5 h-12 py-2">
      {Array.from({ length: bars }).map((_, i) => {
        // Calculate dynamic height based on audio level and bar position
        const variance = Math.sin(i * 0.8) * 0.4 + 0.6;
        const barHeight = isRecording
          ? Math.max(12, Math.min(100, level * variance * 1.5))
          : 8;

        return (
          <div
            key={i}
            className={`w-1.5 rounded-full transition-all duration-75 ${
              isRecording
                ? 'bg-gradient-to-t from-cyan-500 to-blue-400 shadow-sm shadow-cyan-500/50'
                : 'bg-slate-700/60'
            }`}
            style={{ height: `${barHeight}%` }}
          />
        );
      })}
    </div>
  );
};
