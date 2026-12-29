import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Sparkles } from 'lucide-react';

interface FeedbackSheetProps {
  isOpen: boolean;
  isCorrect: boolean;
  xpEarned?: number;
  explanation?: string;
  correctAnswerText?: string;
  label?: string;
  onContinue: () => void;
}

export const FeedbackSheet: React.FC<FeedbackSheetProps> = ({
  isOpen,
  isCorrect,
  xpEarned = 10,
  explanation,
  correctAnswerText,
  label,
  onContinue,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={`fixed bottom-0 left-0 right-0 z-50 p-6 md:p-8 rounded-t-3xl border-t shadow-2xl backdrop-blur-xl ${
            isCorrect
              ? 'bg-slate-900/95 border-emerald-500/40 shadow-emerald-500/10'
              : 'bg-slate-900/95 border-rose-500/40 shadow-rose-500/10'
          }`}
        >
          <div className="max-w-2xl mx-auto space-y-4">
            {/* Header Status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    isCorrect
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {isCorrect ? <CheckCircle2 className="w-7 h-7" /> : <XCircle className="w-7 h-7" />}
                </div>

                <div>
                  <h3
                    className={`text-xl font-black ${
                      isCorrect ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {isCorrect ? 'Awesome Job!' : 'Keep Practicing!'}
                  </h3>
                  {label && <p className="text-xs text-slate-400">{label}</p>}
                </div>
              </div>

              {isCorrect && (
                <div className="flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/40 text-amber-400 px-3 py-1.5 rounded-full font-bold text-sm">
                  <Sparkles className="w-4 h-4 fill-amber-400" />
                  +{xpEarned} XP
                </div>
              )}
            </div>

            {/* Content / Explanation */}
            {!isCorrect && correctAnswerText && (
              <div className="bg-rose-950/40 border border-rose-800/40 rounded-xl p-3 text-sm">
                <span className="text-rose-300 font-semibold">Correct Answer: </span>
                <span className="text-white font-medium">{correctAnswerText}</span>
              </div>
            )}

            {explanation && (
              <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                {explanation}
              </p>
            )}

            {/* Action Button */}
            <button
              onClick={onContinue}
              className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-lg transition-all transform active:scale-95 ${
                isCorrect
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-emerald-500/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
              }`}
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
