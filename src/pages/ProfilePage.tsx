import React, { useState } from 'react';
import { Flame, Zap, Trophy, Settings as SettingsIcon, Edit, ShieldCheck } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { useUserStore } from '../stores/userStore';
import { useGameStore } from '../stores/gameStore';
import { useLearningStore } from '../stores/learningStore';
import { useNavigate } from 'react-router-dom';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { profile, updateProfile } = useUserStore();
  const { totalXp, currentStreak, userLevel } = useGameStore();
  const { completedLessonIds } = useLearningStore();

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  const handleSaveProfile = () => {
    updateProfile({ name: nameInput });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-3xl mx-auto">
          {/* Main User Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl text-center space-y-4 relative overflow-hidden">
            <div className="w-24 h-24 mx-auto rounded-full p-1 bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-xl shadow-cyan-500/20 relative">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-full h-full object-cover rounded-full"
              />
              <span className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-slate-950 border-2 border-cyan-400 text-cyan-400 text-[10px] font-black flex items-center justify-center">
                L{userLevel}
              </span>
            </div>

            {isEditing ? (
              <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-cyan-500 text-white font-bold text-base text-center"
                />
                <button
                  onClick={handleSaveProfile}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <h1 className="text-2xl font-black text-white">{profile.name}</h1>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <Edit className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-cyan-400 text-xs font-bold border border-slate-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Target Level: {profile.targetLevel}</span>
            </div>
          </div>

          {/* Stats Breakdown Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 text-center space-y-1 shadow-xl">
              <Flame className="w-6 h-6 text-amber-500 mx-auto fill-amber-500" />
              <span className="text-[11px] font-bold text-slate-400 uppercase">Streak</span>
              <h4 className="text-xl font-black text-white">{currentStreak} Days</h4>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 text-center space-y-1 shadow-xl">
              <Zap className="w-6 h-6 text-yellow-400 mx-auto" />
              <span className="text-[11px] font-bold text-slate-400 uppercase">Total XP</span>
              <h4 className="text-xl font-black text-white">{totalXp}</h4>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 text-center space-y-1 shadow-xl">
              <Trophy className="w-6 h-6 text-emerald-400 mx-auto" />
              <span className="text-[11px] font-bold text-slate-400 uppercase">Completed</span>
              <h4 className="text-xl font-black text-white">{completedLessonIds.length}</h4>
            </div>
          </div>

          {/* Quick Settings CTA */}
          <button
            onClick={() => navigate('/settings')}
            className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <SettingsIcon className="w-5 h-5" />
            <span>Open Settings & Preferences</span>
          </button>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
