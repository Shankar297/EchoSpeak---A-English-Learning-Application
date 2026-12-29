import React from 'react';
import { Volume2, Gauge, Trash2, ArrowLeft, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { useSettingsStore } from '../stores/settingsStore';
import { useGameStore } from '../stores/gameStore';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { soundEnabled, speechRate, setSoundEnabled, setSpeechRate } = useSettingsStore();
  const { refuelHearts } = useGameStore();
  const [refillModalOpen, setRefillModalOpen] = React.useState(false);

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all progress data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-black text-white">App Settings</h1>
            <div className="w-9" />
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            {/* Speech Rate Setting */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white font-bold text-base">
                  <Gauge className="w-5 h-5 text-cyan-400" />
                  <span>Reference Speech Playback Speed</span>
                </div>
                <span className="text-xs font-bold text-cyan-400">{speechRate}x</span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[0.75, 1.0, 1.25, 1.5].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setSpeechRate(rate)}
                    className={`py-3 rounded-2xl font-black text-xs transition-all ${
                      speechRate === rate
                        ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <Volume2 className="w-5 h-5 text-purple-400" />
                <span>Audio & Sound Effects</span>
              </div>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                  soundEnabled ? 'bg-cyan-500' : 'bg-slate-800'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    soundEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Refill Hearts */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <RefreshCw className="w-5 h-5 text-rose-500" />
                <span>Refill Energy Hearts</span>
              </div>

              <button
                onClick={() => {
                  refuelHearts();
                  alert('Hearts refueled to maximum (5/5)!');
                }}
                className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold text-xs hover:bg-rose-500/30"
              >
                Refill (5/5)
              </button>
            </div>

            {/* Reset Data */}
            <div className="pt-6 border-t border-slate-800 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400">Danger Zone</h4>
              <button
                onClick={handleResetData}
                className="w-full py-3.5 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Reset All Local Data & Progress</span>
              </button>
            </div>
          </div>
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
