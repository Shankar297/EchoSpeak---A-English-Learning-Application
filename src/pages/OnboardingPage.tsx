import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, User, Target, Clock, Zap } from 'lucide-react';
import { useUserStore } from '../stores/userStore';
import type { LevelCode } from '../types/course';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setOnboardingComplete, updateProfile, profile } = useUserStore();

  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>(profile.name || 'Learner');
  const [targetLevel, setTargetLevel] = useState<LevelCode>('A1');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(10);

  const levelOptions: { code: LevelCode; title: string; desc: string }[] = [
    { code: 'A1', title: 'A1 • Beginner', desc: 'I want to build basic speaking confidence & everyday sentences.' },
    { code: 'A2', title: 'A2 • Elementary', desc: 'I want to describe my daily routine, shopping, and travel.' },
    { code: 'B1', title: 'B1 • Intermediate', desc: 'I want to stop translating in my head and speak without long pauses.' },
    { code: 'B2', title: 'B2 • Upper-Intermediate', desc: 'I want to master job interviews and workplace communication.' },
    { code: 'C1', title: 'C1 • Advanced Master', desc: 'I want native-like speed, nuance, and high-velocity shadowing.' },
  ];

  const timeOptions = [
    { mins: 5, label: 'Casual (5 mins/day)', xp: '250 XP/week' },
    { mins: 10, label: 'Regular (10 mins/day)', xp: '500 XP/week' },
    { mins: 15, label: 'Serious (15 mins/day)', xp: '750 XP/week' },
    { mins: 20, label: 'Intensive (20 mins/day)', xp: '1000 XP/week' },
  ];

  const handleFinish = () => {
    updateProfile({ name });
    setOnboardingComplete(targetLevel, dailyGoalMinutes);
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center px-4 py-8">
      <div className="max-w-md mx-auto w-full space-y-8">
        {/* Step Indicator */}
        <div className="flex items-center justify-between text-xs font-bold text-slate-400">
          <span>STEP {step} OF 3</span>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-6 h-1.5 rounded-full transition-all ${
                  s === step ? 'bg-cyan-400 w-8' : s < step ? 'bg-cyan-600' : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Name */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                <User className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-extrabold text-white">What should we call you?</h2>
              <p className="text-sm text-slate-400">Personalize your English learning dashboard profile.</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-white font-semibold focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!name.trim()}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* STEP 2: Level Selection */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-extrabold text-white">Choose your English level</h2>
              <p className="text-sm text-slate-400">Select where you want to start shadowing practice.</p>
            </div>

            <div className="space-y-3">
              {levelOptions.map((opt) => {
                const isSelected = targetLevel === opt.code;
                return (
                  <button
                    key={opt.code}
                    onClick={() => setTargetLevel(opt.code)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-lg shadow-cyan-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-base text-white">{opt.title}</h4>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-cyan-400" />}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{opt.desc}</p>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="py-4 px-6 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 font-bold"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black flex items-center justify-center gap-2"
              >
                <span>Next</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Daily Goal */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                <Clock className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-extrabold text-white">Set your daily goal</h2>
              <p className="text-sm text-slate-400">Consistency is key to natural English speaking muscle memory.</p>
            </div>

            <div className="space-y-3">
              {timeOptions.map((opt) => {
                const isSelected = dailyGoalMinutes === opt.mins;
                return (
                  <button
                    key={opt.mins}
                    onClick={() => setDailyGoalMinutes(opt.mins)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-500 text-white shadow-lg shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-base text-white">{opt.label}</h4>
                      <p className="text-xs text-amber-400/80 font-semibold">{opt.xp}</p>
                    </div>
                    {isSelected && <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleFinish}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-lg shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-95"
            >
              <Sparkles className="w-6 h-6" />
              <span>Launch My Speaking Dashboard</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
