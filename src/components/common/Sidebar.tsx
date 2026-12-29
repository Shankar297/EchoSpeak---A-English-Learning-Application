import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Map, Gamepad2, BookOpen, Trophy, BarChart2, User, Flame, Settings } from 'lucide-react';
import { useGameStore } from '../../stores/gameStore';

export const Sidebar: React.FC = () => {
  const { currentStreak } = useGameStore();

  const navItems = [
    { to: '/home', label: 'Home Dashboard', icon: Home },
    { to: '/learn', label: 'Learning Path Map', icon: Map },
    { to: '/games', label: 'English Games 🎮', icon: Gamepad2 },
    { to: '/challenge', label: "Today's Mission", icon: Flame },
    { to: '/vocabulary', label: 'Vocabulary Bank', icon: BookOpen },
    { to: '/achievements', label: 'Achievements', icon: Trophy },
    { to: '/progress', label: 'Speaking Stats', icon: BarChart2 },
    { to: '/profile', label: 'My Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-slate-800/80 bg-slate-950/60 p-4 min-h-[calc(100vh-57px)]">
      <div className="space-y-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-400 border border-cyan-500/30 font-semibold shadow-lg shadow-cyan-500/5'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Streak Widget Card */}
      <div className="mt-auto bg-gradient-to-br from-amber-500/10 to-orange-600/10 border border-amber-500/20 rounded-2xl p-4 text-center">
        <div className="w-10 h-10 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center mb-2">
          <Flame className="w-6 h-6 text-amber-500 fill-amber-500" />
        </div>
        <h4 className="text-white font-bold text-sm">{currentStreak} Day Speaking Streak</h4>
        <p className="text-xs text-slate-400 mt-1">Keep practicing daily to build muscle memory!</p>
      </div>
    </aside>
  );
};
