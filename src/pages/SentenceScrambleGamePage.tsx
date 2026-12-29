import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowLeft, Volume2, CheckCircle2, RotateCcw, Lightbulb, Trophy, Mic } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { WaveformRecorder } from '../components/common/WaveformRecorder';
import { contentRepository } from '../services/contentRepository';
import type { Sentence } from '../types/sentence';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { useGameStore } from '../stores/gameStore';

interface WordTile {
  id: string;
  word: string;
  isUsed: boolean;
}

export const SentenceScrambleGamePage: React.FC = () => {
  const navigate = useNavigate();
  const { addXp } = useGameStore();
  const { playText, isPlaying } = useAudioPlayer();

  const [sentences, setSentences] = useState<Sentence[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSentence, setCurrentSentence] = useState<Sentence | null>(null);

  const [placedWords, setPlacedWords] = useState<string[]>([]);
  const [scrambledTiles, setScrambledTiles] = useState<WordTile[]>([]);

  const [showHint, setShowHint] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  const [sentencesSolved, setSentencesSolved] = useState(0);
  const [totalXpEarned, setTotalXpEarned] = useState(0);
  const [isRoundComplete, setIsRoundComplete] = useState(false);

  useEffect(() => {
    async function loadSentences() {
      const list = await contentRepository.getSentences();
      const shuffled = [...list].sort(() => 0.5 - Math.random());
      setSentences(shuffled);
      if (shuffled.length > 0) {
        setupSentencePuzzle(shuffled[0]);
      }
    }
    loadSentences();
  }, []);

  const setupSentencePuzzle = (sentenceItem: Sentence) => {
    setCurrentSentence(sentenceItem);
    setShowHint(false);
    setIsSuccess(false);
    setIsError(false);
    setPlacedWords([]);

    // Split target text into word tokens
    const words = sentenceItem.text.split(' ');
    // Scramble tiles randomly
    const tiles: WordTile[] = words.map((w: string, idx: number) => ({
      id: `w-${idx}-${w}`,
      word: w,
      isUsed: false,
    })).sort(() => 0.5 - Math.random());

    setScrambledTiles(tiles);
  };

  const handleSelectScrambledTile = (tile: WordTile) => {
    if (tile.isUsed || isSuccess) return;

    setPlacedWords((prev) => [...prev, tile.word]);
    setScrambledTiles((prev) =>
      prev.map((t) => (t.id === tile.id ? { ...t, isUsed: true } : t))
    );
  };

  const handleRemovePlacedWord = (indexToRemove: number) => {
    if (isSuccess) return;

    const wordToRemove = placedWords[indexToRemove];
    setPlacedWords((prev) => prev.filter((_, idx) => idx !== indexToRemove));

    // Return tile to scrambled pool
    setScrambledTiles((prev) => {
      let unmarked = false;
      return prev.map((t) => {
        if (t.word === wordToRemove && t.isUsed && !unmarked) {
          unmarked = true;
          return { ...t, isUsed: false };
        }
        return t;
      });
    });
  };

  const handleCheckSentence = () => {
    if (!currentSentence || isSuccess) return;

    const userBuiltText = placedWords.join(' ').trim();
    const targetText = currentSentence.text.trim();

    if (userBuiltText === targetText) {
      setIsSuccess(true);
      setIsError(false);

      // Confetti celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      addXp(25);
      setTotalXpEarned((prev) => prev + 25);
      setSentencesSolved((prev) => prev + 1);

      playText(currentSentence.text);
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 1200);
    }
  };

  const handleNextSentence = () => {
    if (currentIndex + 1 >= Math.min(8, sentences.length)) {
      setIsRoundComplete(true);
    } else {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setupSentencePuzzle(sentences[nextIdx]);
    }
  };

  const targetWordCount = currentSentence ? currentSentence.text.split(' ').length : 0;
  const isAllWordsPlaced = placedWords.length === targetWordCount;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-3xl mx-auto">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/games')}
              className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Games</span>
            </button>

            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 text-xs font-bold text-purple-400">
              <Sparkles className="w-4 h-4 fill-purple-400" />
              <span>Sentence {currentIndex + 1} of 8</span>
            </div>
          </div>

          {/* Victory Screen */}
          {isRoundComplete ? (
            <div className="bg-slate-900/90 border border-purple-500/30 rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-fade-in my-8">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/40">
                <Trophy className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-widest text-purple-400">
                  Sentence Master Victory!
                </span>
                <h2 className="text-3xl font-black text-white">🎉 Blitz Round Completed!</h2>
                <p className="text-sm text-slate-300">
                  You completed {sentencesSolved} sentences and earned +{totalXpEarned} XP!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    setIsRoundComplete(false);
                    setCurrentIndex(0);
                    setSentencesSolved(0);
                    setTotalXpEarned(0);
                    const reshuffled = [...sentences].sort(() => 0.5 - Math.random());
                    setSentences(reshuffled);
                    if (reshuffled.length > 0) setupSentencePuzzle(reshuffled[0]);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Another Round</span>
                </button>

                <button
                  onClick={() => navigate('/games')}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-800 text-slate-300 font-bold text-sm hover:bg-slate-700"
                >
                  Return to Arcade
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6 text-center relative overflow-hidden">
              {/* Header Title */}
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-widest text-purple-400">
                  Grammar & Sentence Assembly
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-white">
                  Sentence Scramble Blitz 🧩
                </h2>
                <p className="text-xs text-slate-400">
                  Tap word tiles at the bottom in correct order to construct the English sentence!
                </p>
              </div>

              {/* Target Drop Assembly Box */}
              <div className="bg-slate-950/80 p-5 rounded-3xl border-2 border-slate-800 min-h-[110px] flex flex-col justify-center items-center space-y-2">
                <span className="text-[11px] uppercase font-bold text-slate-500 tracking-wider">
                  Constructed Sentence:
                </span>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {placedWords.length === 0 ? (
                    <span className="text-xs text-slate-600 italic">
                      Tap word tiles below to build the sentence...
                    </span>
                  ) : (
                    placedWords.map((word, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleRemovePlacedWord(idx)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all shadow-md ${
                          isSuccess
                            ? 'bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300'
                            : isError
                            ? 'bg-rose-500/20 border-2 border-rose-500 text-rose-300 animate-shake'
                            : 'bg-purple-500/20 border border-purple-500/50 text-white hover:bg-purple-500/30 hover:scale-105'
                        }`}
                      >
                        {word}
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Scrambled Word Pool */}
              <div className="space-y-2 pt-2">
                <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400 block text-left">
                  Word Pool:
                </span>

                <div className="flex flex-wrap items-center justify-center gap-2.5 min-h-[60px] p-3 rounded-2xl bg-slate-950/50 border border-slate-800">
                  {scrambledTiles.map((tile) => (
                    <button
                      key={tile.id}
                      onClick={() => handleSelectScrambledTile(tile)}
                      disabled={tile.isUsed || isSuccess}
                      className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                        tile.isUsed
                          ? 'bg-slate-900 text-slate-700 border border-slate-800 opacity-40 cursor-not-allowed'
                          : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:scale-105 active:scale-95 shadow-md'
                      }`}
                    >
                      {tile.word}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hint & Audio Toolbar */}
              <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-800">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Show Translation Hint'}</span>
                </button>

                <button
                  onClick={() => currentSentence && playText(currentSentence.text)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    isPlaying
                      ? 'bg-cyan-500 text-slate-950 shadow-md'
                      : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen Reference Audio</span>
                </button>
              </div>

              {/* Translation Hint Box */}
              {showHint && currentSentence && (
                <div className="bg-amber-950/40 border border-amber-500/30 rounded-2xl p-4 text-left space-y-1 animate-fade-in">
                  <span className="text-xs uppercase font-extrabold text-amber-400">
                    Translation / Meaning:
                  </span>
                  <p className="text-xs text-slate-200 font-medium italic">
                    "{currentSentence.translation || currentSentence.text}"
                  </p>
                </div>
              )}

              {/* Success Sparkle & Shadowing Box */}
              {isSuccess && (
                <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 rounded-2xl p-5 text-center space-y-3 animate-bounce-gentle">
                  <div className="flex items-center justify-center gap-2 text-emerald-400 font-black text-lg">
                    <CheckCircle2 className="w-6 h-6" />
                    <span>✨ Correct Sentence Built! (+25 XP)</span>
                  </div>

                  {/* Optional Voice Recording Shadowing */}
                  <div className="bg-slate-950/60 p-4 rounded-xl border border-emerald-500/30 space-y-2">
                    <div className="flex items-center justify-center gap-1.5 text-xs text-cyan-400 font-bold">
                      <Mic className="w-4 h-4" />
                      <span>Shadow sentence out loud to solidify memory:</span>
                    </div>

                    <WaveformRecorder
                      onRecordingComplete={() => {}}
                      targetDurationSeconds={4}
                    />
                  </div>
                </div>
              )}

              {/* Action Button */}
              <div className="pt-2">
                {isSuccess ? (
                  <button
                    onClick={handleNextSentence}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                  >
                    <Sparkles className="w-5 h-5 fill-slate-950" />
                    <span>Next Sentence →</span>
                  </button>
                ) : (
                  <button
                    onClick={handleCheckSentence}
                    disabled={!isAllWordsPlaced}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 disabled:opacity-50 text-white font-black text-base shadow-lg shadow-purple-500/20 transition-all transform active:scale-95"
                  >
                    Check Sentence
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
