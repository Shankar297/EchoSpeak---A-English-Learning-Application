import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Volume2 } from 'lucide-react';
import type { VocabularyItem } from '../../types/vocabulary';
import { contentRepository } from '../../services/contentRepository';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';

interface WordOfTheDayModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoCloseSeconds?: number;
}

export const WordOfTheDayModal: React.FC<WordOfTheDayModalProps> = ({
  isOpen,
  onClose,
  autoCloseSeconds = 15,
}) => {
  const [wordItem, setWordItem] = useState<VocabularyItem | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(autoCloseSeconds);
  const { playText, isPlaying } = useAudioPlayer();

  useEffect(() => {
    async function pickWord() {
      const list = await contentRepository.getVocabularyList();
      if (list.length > 0) {
        // Pick a word based on current calendar date for consistency per day
        const dayOfYear = Math.floor(
          (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
            (1000 * 60 * 60 * 24)
        );
        const selected = list[dayOfYear % list.length] || list[0];
        setWordItem(selected);
      }
    }
    pickWord();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    setTimeLeft(autoCloseSeconds);

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    const timeoutId = setTimeout(() => {
      onClose();
    }, autoCloseSeconds * 1000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [isOpen, autoCloseSeconds, onClose]);

  if (!isOpen || !wordItem) return null;

  const progressPercent = (timeLeft / autoCloseSeconds) * 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-sm w-full relative shadow-2xl space-y-5 text-center overflow-hidden"
        >
          {/* Auto-close Progress Line at Top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Close/Cancel Button Top Right */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/60 hover:bg-slate-800 transition-colors"
            aria-label="Close Word of the Day"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Sparkles className="w-4 h-4 fill-amber-400" />
            </div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
              Word of the Day
            </span>
          </div>

          {/* Main Word Details */}
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              <h3 className="text-3xl font-black text-white">{wordItem.word}</h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-cyan-400 border border-slate-700">
                {wordItem.level}
              </span>
            </div>

            <p className="text-xs font-mono text-cyan-400/80">
              {wordItem.phonetic} • {wordItem.partOfSpeech}
            </p>
          </div>

          {/* Meaning Box */}
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 text-left space-y-2">
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              <span className="text-emerald-400 font-bold">Meaning: </span>
              {wordItem.meaning}
            </p>
            <div className="pt-2 border-t border-slate-800/80">
              <p className="text-[11px] text-slate-400 font-semibold mb-0.5">Example:</p>
              <p className="text-xs text-white italic font-medium">"{wordItem.exampleSentence}"</p>
            </div>
          </div>

          {/* Audio Pronunciation Button */}
          <button
            onClick={() => playText(wordItem.word)}
            className={`w-full py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              isPlaying
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 scale-105'
                : 'bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>Listen Pronunciation</span>
          </button>

          {/* Footer countdown note */}
          <p className="text-[11px] text-slate-500 font-medium">
            Auto-closing in {timeLeft}s • Click X to dismiss
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
