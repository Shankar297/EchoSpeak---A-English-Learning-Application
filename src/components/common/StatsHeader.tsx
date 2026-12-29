import React from 'react';
import { Flame, Heart, Zap, Settings as SettingsIcon, Crown } from 'lucide-react';
import { useGameStore } from '../../stores/gameStore';
import { useNavigate } from 'react-router-dom';

interface StatsHeaderProps {
  onOpenRefillModal?: () => void;
}

export const StatsHeader: React.FC<StatsHeaderProps> = ({ onOpenRefillModal }) => {
  const { totalXp, userLevel, hearts, maxHearts, currentStreak } = useGameStore();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80 px-4 py-2.5 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => navigate('/home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Echo<span className="text-cyan-400">Speak</span>
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest text-cyan-400/80 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/40 ml-2">
              MVP
            </span>
          </div>
        </div>

        {/* Game Stats */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Level Badge */}
          <div 
            onClick={() => navigate('/progress')}
            className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700/80 cursor-pointer transition-colors"
          >
            <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
            <span className="text-xs font-bold text-slate-200">Lvl {userLevel}</span>
          </div>

          {/* Streak */}
          <div 
            onClick={() => navigate('/profile')}
            className="flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-1.5 rounded-full border border-amber-500/30 cursor-pointer transition-colors"
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-amber-400">{currentStreak}d</span>
          </div>

          {/* XP */}
          <div 
            onClick={() => navigate('/progress')}
            className="flex items-center gap-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 px-3 py-1.5 rounded-full border border-yellow-500/30 cursor-pointer transition-colors"
          >
            <div className="w-4 h-4 rounded-full bg-yellow-500 text-slate-950 font-black text-[10px] flex items-center justify-center">
              XP
            </div>
            <span className="text-xs font-bold text-yellow-400">{totalXp}</span>
          </div>

          {/* Hearts */}
          <button 
            onClick={() => {
              if (hearts < maxHearts && onOpenRefillModal) {
                onOpenRefillModal();
              }
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
              hearts === 0
                ? 'bg-rose-500/20 border-rose-500/50 animate-pulse'
                : 'bg-rose-500/10 border-rose-500/30 hover:bg-rose-500/20'
            }`}
          >
            <Heart className={`w-4 h-4 ${hearts > 0 ? 'text-rose-500 fill-rose-500' : 'text-slate-500'}`} />
            <span className="text-xs font-bold text-rose-400">{hearts}/{maxHearts}</span>
          </button>

          {/* Settings */}
          <button
            onClick={() => navigate('/settings')}
            aria-label="Open Settings"
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
