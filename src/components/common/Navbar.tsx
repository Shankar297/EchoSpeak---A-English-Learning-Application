import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Map, Gamepad2, BookOpen, Trophy, BarChart2, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const navItems = [
    { to: '/home', label: 'Home', icon: Home },
    { to: '/learn', label: 'Path', icon: Map },
    { to: '/games', label: 'Games', icon: Gamepad2 },
    { to: '/vocabulary', label: 'Vocab', icon: BookOpen },
    { to: '/achievements', label: 'Badges', icon: Trophy },
    { to: '/progress', label: 'Stats', icon: BarChart2 },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/80 px-2 py-1.5 md:hidden">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center py-1 px-2 rounded-xl text-[11px] font-semibold transition-all ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 scale-105'
                    : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
