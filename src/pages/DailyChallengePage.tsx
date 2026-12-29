import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Zap, Mic, BookOpen, Flame, ArrowRight } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { contentRepository } from '../services/contentRepository';
import type { DailyChallenge } from '../types/dailyChallenge';
import { useGameStore } from '../stores/gameStore';

export const DailyChallengePage: React.FC = () => {
  const navigate = useNavigate();
  const { addXp } = useGameStore();
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [refillModalOpen, setRefillModalOpen] = useState(false);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    async function loadData() {
      const data = await contentRepository.getDailyChallenge();
      setChallenge(data);
    }
    loadData();
  }, []);

  const handleClaimBonus = () => {
    if (!challenge || claimed) return;
    addXp(challenge.bonusXp);
    setClaimed(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-3xl mx-auto">
          {/* Header Card */}
          <div className="bg-gradient-to-br from-amber-950/80 via-slate-900 to-orange-950/80 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/40">
              <Trophy className="w-4 h-4 fill-amber-400" />
              Daily Mission Challenge
            </div>
            <h1 className="text-3xl font-black text-white">{challenge?.title || "Today's Speaking Challenge"}</h1>
            <p className="text-sm text-slate-300 max-w-md mx-auto">{challenge?.description}</p>
          </div>

          {/* Missions List */}
          <div className="space-y-4">
            {challenge?.missions.map((mission) => (
              <div
                key={mission.id}
                className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-500/30">
                    {mission.type === 'shadow_sentences' ? (
                      <Mic className="w-6 h-6" />
                    ) : mission.type === 'learn_words' ? (
                      <BookOpen className="w-6 h-6" />
                    ) : (
                      <Flame className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">{mission.title}</h3>
                    <p className="text-xs text-slate-400">{mission.description}</p>
                    <div className="mt-2 text-xs font-semibold text-cyan-400">
                      Target: {mission.targetCount} tasks
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/learn')}
                  className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors shrink-0"
                >
                  <span>Start Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Claim Bonus CTA */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-xl">
            <h3 className="font-extrabold text-white text-lg">Claim Daily Challenge Bonus</h3>
            <p className="text-xs text-slate-400">Complete all 3 missions to unlock your +100 XP daily bonus.</p>

            <button
              onClick={handleClaimBonus}
              disabled={claimed}
              className={`w-full py-4 rounded-2xl font-black text-base shadow-xl flex items-center justify-center gap-2 transition-all ${
                claimed
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-default'
                  : 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 shadow-amber-500/20 transform active:scale-95'
              }`}
            >
              <Zap className="w-5 h-5 fill-current" />
              <span>{claimed ? 'Bonus Claimed! (+100 XP)' : 'Claim +100 XP Bonus'}</span>
            </button>
          </div>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
