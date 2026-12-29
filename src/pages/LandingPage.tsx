import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Sparkles, Mic, Flame, ShieldCheck, ArrowRight } from 'lucide-react';
import { useUserStore } from '../stores/userStore';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useUserStore();

  const handleStart = () => {
    if (profile.onboardingComplete) {
      navigate('/home');
    } else {
      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Hero Bar */}
      <header className="px-6 py-5 max-w-7xl mx-auto w-full flex items-center justify-between border-b border-slate-900">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <Mic className="w-5 h-5 text-slate-950" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">
            Echo<span className="text-cyan-400">Speak</span>
          </span>
        </div>

        <button
          onClick={handleStart}
          className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sm font-bold text-cyan-400 transition-colors"
        >
          {profile.onboardingComplete ? 'Go to App' : 'Get Started'}
        </button>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 md:py-20 text-center space-y-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest shadow-lg shadow-cyan-500/5">
          <Sparkles className="w-4 h-4 fill-cyan-400" />
          <span>Game-Based English Shadowing</span>
        </div>

        {/* Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.1]">
            Make English speaking practice feel like <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">playing a game.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Stop studying boring textbooks. Listen to real English audio, shadow native speakers out loud, earn XP, maintain streaks, and speak fluently without hesitation.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={handleStart}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-lg shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-3 transition-all transform hover:scale-105 active:scale-95"
          >
            <Play className="w-6 h-6 fill-slate-950" />
            <span>Start Free Speaking Journey</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Product Showcase Card Grid */}
        <div className="grid md:grid-cols-3 gap-6 pt-12 text-left">
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-3 hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">5 Shadowing Modes</h3>
            <p className="text-sm text-slate-400">
              Listen, Echo, Shadow along, Hidden Transcript, and Memory Challenge to train mouth muscle memory.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-3 hover:border-purple-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Gamified Progression</h3>
            <p className="text-sm text-slate-400">
              Earn XP, level up, protect your streak, complete daily missions, and unlock Duolingo-style learning paths.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-3 hover:border-emerald-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Zero Fake AI Scores</h3>
            <p className="text-sm text-slate-400">
              Transparent practice feedback with live microphone waveform visualizer and side-by-side voice comparison.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 px-6 py-6 text-center text-xs text-slate-500">
        <p>EchoSpeak @SNR Media(Shankar Wagh) - 2026</p>
      </footer>
    </div>
  );
};
