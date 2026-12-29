import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RefreshCw, X, Sparkles } from 'lucide-react';
import { useGameStore } from '../../stores/gameStore';

interface HeartsRefillModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HeartsRefillModal: React.FC<HeartsRefillModalProps> = ({ isOpen, onClose }) => {
  const { hearts, maxHearts, refuelHearts } = useGameStore();

  if (!isOpen) return null;

  const handleRefill = () => {
    refuelHearts();
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-sm w-full text-center relative shadow-2xl space-y-5"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/50"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 mx-auto rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-500">
            <Heart className="w-10 h-10 fill-rose-500 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-extrabold text-white">Out of Hearts!</h3>
            <p className="text-sm text-slate-300">
              Don't worry! In EchoSpeak MVP, you can instant-refill your hearts to full energy ({maxHearts}/{maxHearts}) anytime.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-semibold text-slate-200">Current Hearts: {hearts}/{maxHearts}</span>
          </div>

          <button
            onClick={handleRefill}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-500/25 transition-all transform active:scale-95"
          >
            <RefreshCw className="w-5 h-5" />
            Refill Full Hearts Now
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
