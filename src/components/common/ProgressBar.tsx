import React from 'react';

interface ProgressBarProps {
  progressPercent: number; // 0 to 100
  colorClass?: string;
  heightClass?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progressPercent,
  colorClass = 'from-cyan-500 to-blue-500',
  heightClass = 'h-3',
}) => {
  const clamped = Math.max(0, Math.min(100, progressPercent));

  return (
    <div className={`w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50 ${heightClass}`}>
      <div
        className={`h-full rounded-full bg-gradient-to-r ${colorClass} transition-all duration-500 ease-out shadow-sm`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};
