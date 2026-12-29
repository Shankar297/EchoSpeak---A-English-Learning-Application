import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Play, Sparkles, Trophy, Zap, Flame } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { useGameStore } from '../stores/gameStore';

export const GamesHubPage: React.FC = () => {
  const navigate = useNavigate();
  const { totalXp, currentStreak } = useGameStore();
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-4xl">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-purple-950/80 via-slate-900 to-cyan-950/80 border border-purple-500/30 rounded-3xl p-6 shadow-xl space-y-3 relative overflow-hidden">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-wider">
              <Gamepad2 className="w-4 h-4" />
              Game-Based Learning Zone
            </div>
            <h1 className="text-3xl font-black text-white">English Arcade 🕹️</h1>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Play fun, interactive English games to master spelling, expand vocabulary, construct sentences, and practice natural pronunciation!
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 text-center space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Game XP</span>
              <span className="text-2xl font-black text-amber-400">+{totalXp} XP</span>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 text-center space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Daily Streak</span>
              <span className="text-2xl font-black text-orange-400">{currentStreak} Days</span>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 text-center space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Arcade Games</span>
              <span className="text-2xl font-black text-cyan-400">3 Live 🎮</span>
            </div>
          </div>

          {/* Games Selection Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Available Arcade Games
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Game 1: Complete The Word */}
              <div className="bg-slate-900/90 border border-cyan-500/40 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between group hover:border-cyan-400 transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                      <Sparkles className="w-6 h-6 fill-cyan-400" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold uppercase border border-emerald-500/30">
                      PLAY NOW
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                      Complete the Word 🧩
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Drag & drop missing letters into pre-filled word boxes (e.g. <span className="font-mono text-cyan-400 font-bold">E N _ G L _ S H</span>) +15 XP!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/games/complete-the-word')}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-sm shadow-lg flex items-center justify-center gap-1.5 transition-all transform active:scale-95 mt-2"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Play Word Puzzle</span>
                </button>
              </div>

              {/* Game 2: Sentence Scramble Blitz */}
              <div className="bg-slate-900/90 border border-purple-500/40 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between group hover:border-purple-400 transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
                      <Zap className="w-6 h-6 fill-purple-400" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-extrabold uppercase border border-purple-500/30">
                      NEW GAME
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-extrabold text-white group-hover:text-purple-300 transition-colors">
                      Sentence Scramble Blitz 🧩
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Reorder scrambled word tiles into natural English sentences, listen to audio, and shadow out loud for +25 XP!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/games/sentence-scramble')}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-sm shadow-lg flex items-center justify-center gap-1.5 transition-all transform active:scale-95 mt-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Play Scramble</span>
                </button>
              </div>

              {/* Game 3: Word Pair Burst */}
              <div className="bg-slate-900/90 border border-amber-500/40 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between group hover:border-amber-400 transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                      <Flame className="w-6 h-6 fill-amber-400" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold uppercase border border-amber-500/30">
                      60s BLITZ
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors">
                      Word Pair Burst 💥
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Fast-paced matching tile game linking 200 vocabulary words with meanings. Earn 2x, 3x, 5x combo multipliers!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/games/word-pair-burst')}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm shadow-lg flex items-center justify-center gap-1.5 transition-all transform active:scale-95 mt-2"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Play 60s Burst</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
