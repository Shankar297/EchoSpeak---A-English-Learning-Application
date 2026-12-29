import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowLeft, Volume2, HelpCircle, CheckCircle2, RotateCcw, Lightbulb, Trophy } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { contentRepository } from '../services/contentRepository';
import type { VocabularyItem } from '../types/vocabulary';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { useGameStore } from '../stores/gameStore';

interface Slot {
  id: number;
  originalChar: string;
  isPrefilled: boolean;
  userChar: string | null;
}

interface LetterBankTile {
  id: string;
  char: string;
  isUsed: boolean;
}

export const CompleteTheWordGamePage: React.FC = () => {
  const navigate = useNavigate();
  const { addXp } = useGameStore();
  const { playText } = useAudioPlayer();

  const [vocabularyList, setVocabularyList] = useState<VocabularyItem[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentWordItem, setCurrentWordItem] = useState<VocabularyItem | null>(null);

  const [slots, setSlots] = useState<Slot[]>([]);
  const [letterBank, setLetterBank] = useState<LetterBankTile[]>([]);
  
  const [showMeaningHint, setShowMeaningHint] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  const [wordsSolvedCount, setWordsSolvedCount] = useState(0);
  const [totalXpEarnedInGame, setTotalXpEarnedInGame] = useState(0);
  const [isRoundComplete, setIsRoundComplete] = useState(false);

  // Load 200 vocabulary dataset on mount
  useEffect(() => {
    async function loadVocab() {
      const list = await contentRepository.getVocabularyList();
      // Filter words between 4 and 10 characters for best puzzle experience
      const filtered = list.filter((v) => {
        const clean = v.word.toUpperCase().replace(/[^A-Z]/g, '');
        return clean.length >= 4 && clean.length <= 10;
      });
      // Shuffle list randomly
      const shuffled = [...filtered].sort(() => 0.5 - Math.random());
      setVocabularyList(shuffled);
      if (shuffled.length > 0) {
        setupWordPuzzle(shuffled[0]);
      }
    }
    loadVocab();
  }, []);

  // Setup puzzle logic for a target word
  const setupWordPuzzle = (item: VocabularyItem) => {
    setCurrentWordItem(item);
    setShowMeaningHint(false);
    setIsSuccess(false);
    setIsError(false);

    const cleanWord = item.word.toUpperCase().replace(/[^A-Z]/g, '');
    const charArray = cleanWord.split('');

    // Determine which indices to prefill (roughly 50-60% prefilled)
    const indicesToMask: number[] = [];
    charArray.forEach((_, idx) => {
      // Alternate or randomly pick masks ensuring at least 2-4 missing letters
      if (idx % 2 === 1 || (idx === charArray.length - 1 && indicesToMask.length === 0)) {
        indicesToMask.push(idx);
      }
    });

    // Make sure at least 2 characters are masked
    if (indicesToMask.length < 2 && charArray.length > 2) {
      indicesToMask.push(charArray.length - 2);
    }

    const missingChars: string[] = [];
    const newSlots: Slot[] = charArray.map((char, idx) => {
      const isMasked = indicesToMask.includes(idx);
      if (isMasked) {
        missingChars.push(char);
      }
      return {
        id: idx,
        originalChar: char,
        isPrefilled: !isMasked,
        userChar: !isMasked ? char : null,
      };
    });

    // Generate distractor letters from A-Z to reach 8-10 tiles in letter bank
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const distractorCount = Math.max(3, 8 - missingChars.length);
    const distractors: string[] = [];
    for (let i = 0; i < distractorCount; i++) {
      distractors.push(alphabet[Math.floor(Math.random() * alphabet.length)]);
    }

    // Scramble all tiles (missing answer letters + extra distractors)
    const allBankChars = [...missingChars, ...distractors].sort(() => 0.5 - Math.random());
    const newBank: LetterBankTile[] = allBankChars.map((char, idx) => ({
      id: `tile-${idx}-${char}`,
      char,
      isUsed: false,
    }));

    setSlots(newSlots);
    setLetterBank(newBank);
  };

  // Place a letter tile into the first empty slot
  const handleSelectTile = (tile: LetterBankTile) => {
    if (tile.isUsed || isSuccess) return;

    const firstEmptyIndex = slots.findIndex((s) => !s.isPrefilled && s.userChar === null);
    if (firstEmptyIndex === -1) return; // No empty slot available

    // Fill slot
    const updatedSlots = [...slots];
    updatedSlots[firstEmptyIndex] = {
      ...updatedSlots[firstEmptyIndex],
      userChar: tile.char,
    };
    setSlots(updatedSlots);

    // Mark tile as used
    setLetterBank((prev) =>
      prev.map((t) => (t.id === tile.id ? { ...t, isUsed: true } : t))
    );
  };

  // Return a placed letter in a slot back to the letter bank
  const handleRemoveFromSlot = (slotIndex: number) => {
    const targetSlot = slots[slotIndex];
    if (targetSlot.isPrefilled || !targetSlot.userChar || isSuccess) return;

    const charToRemove = targetSlot.userChar;

    // Clear slot
    const updatedSlots = [...slots];
    updatedSlots[slotIndex] = {
      ...updatedSlots[slotIndex],
      userChar: null,
    };
    setSlots(updatedSlots);

    // Unmark first matching used tile in bank
    setLetterBank((prev) => {
      let unmarked = false;
      return prev.map((t) => {
        if (t.char === charToRemove && t.isUsed && !unmarked) {
          unmarked = true;
          return { ...t, isUsed: false };
        }
        return t;
      });
    });
  };

  // HTML5 Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, tile: LetterBankTile) => {
    if (tile.isUsed || isSuccess) return;
    e.dataTransfer.setData('text/plain', JSON.stringify(tile));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropOnSlot = (e: React.DragEvent, targetSlotIndex: number) => {
    e.preventDefault();
    const targetSlot = slots[targetSlotIndex];
    if (targetSlot.isPrefilled || isSuccess) return;

    try {
      const tileData: LetterBankTile = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (tileData && !tileData.isUsed) {
        // If slot already had a user char, return old char to bank
        if (targetSlot.userChar) {
          handleRemoveFromSlot(targetSlotIndex);
        }

        // Place new char
        const updatedSlots = [...slots];
        updatedSlots[targetSlotIndex] = {
          ...updatedSlots[targetSlotIndex],
          userChar: tileData.char,
        };
        setSlots(updatedSlots);

        setLetterBank((prev) =>
          prev.map((t) => (t.id === tileData.id ? { ...t, isUsed: true } : t))
        );
      }
    } catch {
      // Ignore invalid drag data
    }
  };

  // Check user answer
  const handleCheckAnswer = () => {
    if (!currentWordItem || isSuccess) return;

    const userWord = slots.map((s) => s.userChar || '').join('');
    const targetWord = currentWordItem.word.toUpperCase().replace(/[^A-Z]/g, '');

    if (userWord === targetWord) {
      setIsSuccess(true);
      setIsError(false);

      // Trigger Confetti Celebration! 💥
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });

      // Reward XP to gameStore
      addXp(15);
      setTotalXpEarnedInGame((prev) => prev + 15);
      setWordsSolvedCount((prev) => prev + 1);

      // Play audio pronunciation of completed word
      playText(currentWordItem.word);
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 1200);
    }
  };

  // Reveal a single hint letter
  const handleRevealLetterHint = () => {
    if (isSuccess) return;
    const firstIncorrectIndex = slots.findIndex(
      (s) => !s.isPrefilled && s.userChar !== s.originalChar
    );

    if (firstIncorrectIndex !== -1) {
      const correctChar = slots[firstIncorrectIndex].originalChar;

      // If slot currently has wrong char, remove it
      if (slots[firstIncorrectIndex].userChar) {
        handleRemoveFromSlot(firstIncorrectIndex);
      }

      // Automatically place correct char into slot
      const updatedSlots = [...slots];
      updatedSlots[firstIncorrectIndex] = {
        ...updatedSlots[firstIncorrectIndex],
        userChar: correctChar,
      };
      setSlots(updatedSlots);

      // Mark matching tile in bank as used
      setLetterBank((prev) => {
        let marked = false;
        return prev.map((t) => {
          if (t.char === correctChar && !t.isUsed && !marked) {
            marked = true;
            return { ...t, isUsed: true };
          }
          return t;
        });
      });
    }
  };

  // Advance to next word
  const handleNextWord = () => {
    if (currentWordIndex + 1 >= Math.min(10, vocabularyList.length)) {
      setIsRoundComplete(true);
    } else {
      const nextIdx = currentWordIndex + 1;
      setCurrentWordIndex(nextIdx);
      setupWordPuzzle(vocabularyList[nextIdx]);
    }
  };

  const isAllSlotsFilled = slots.every((s) => s.userChar !== null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-3xl mx-auto">
          {/* Top Bar Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/games')}
              className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Games</span>
            </button>

            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 text-xs font-bold text-cyan-400">
              <Sparkles className="w-4 h-4 fill-cyan-400" />
              <span>Word {currentWordIndex + 1} of 10</span>
            </div>
          </div>

          {/* Round Complete Victory Screen */}
          {isRoundComplete ? (
            <div className="bg-slate-900/90 border border-emerald-500/30 rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-fade-in my-8">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                <Trophy className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-400">
                  Arcade Victory!
                </span>
                <h2 className="text-3xl font-black text-white">🎉 Game Round Completed!</h2>
                <p className="text-sm text-slate-300">
                  You completed {wordsSolvedCount} words and earned +{totalXpEarnedInGame} XP!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    setIsRoundComplete(false);
                    setCurrentWordIndex(0);
                    setWordsSolvedCount(0);
                    setTotalXpEarnedInGame(0);
                    const reshuffled = [...vocabularyList].sort(() => 0.5 - Math.random());
                    setVocabularyList(reshuffled);
                    if (reshuffled.length > 0) setupWordPuzzle(reshuffled[0]);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-sm shadow-lg flex items-center justify-center gap-2"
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
            <>
              {/* Game Card */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6 text-center relative overflow-hidden">
                {/* Header Title */}
                <div className="space-y-1">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-cyan-400">
                    Spelling & Vocabulary Puzzle
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-white">
                    Complete the Word 🧩
                  </h2>
                  <p className="text-xs text-slate-400">
                    Drag or tap letters from the bank below into the empty boxes to complete the target word!
                  </p>
                </div>

                {/* Word Boxes Container */}
                <div className="space-y-2 py-4">
                  <div className="flex items-center justify-center gap-2 flex-wrap min-h-[64px]">
                    {slots.map((slot, idx) => {
                      const isFilled = slot.userChar !== null;

                      return (
                        <div
                          key={slot.id}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDropOnSlot(e, idx)}
                          onClick={() => handleRemoveFromSlot(idx)}
                          className={`w-11 h-13 md:w-13 md:h-15 rounded-2xl flex items-center justify-center text-xl md:text-2xl font-black transition-all cursor-pointer select-none ${
                            slot.isPrefilled
                              ? 'bg-slate-800/90 text-cyan-300 border-2 border-cyan-500/40 shadow-inner'
                              : isFilled
                              ? isSuccess
                                ? 'bg-emerald-500/20 text-emerald-300 border-2 border-emerald-400 shadow-lg shadow-emerald-500/20 scale-105'
                                : isError
                                ? 'bg-rose-500/20 text-rose-300 border-2 border-rose-500 animate-shake'
                                : 'bg-slate-850 text-white border-2 border-cyan-400 shadow-md'
                              : 'bg-slate-950/80 border-2 border-dashed border-slate-700 text-slate-600 hover:border-cyan-500/60'
                          }`}
                        >
                          {slot.userChar}
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-[11px] text-slate-500 font-medium">
                    💡 Tip: Tap a placed letter to remove it back to the bank
                  </p>
                </div>

                {/* Scrambled Letter Bank */}
                <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400 block text-left">
                    Letter Tile Bank:
                  </span>

                  <div className="flex items-center justify-center gap-2 flex-wrap min-h-[48px]">
                    {letterBank.map((tile) => (
                      <div
                        key={tile.id}
                        draggable={!tile.isUsed && !isSuccess}
                        onDragStart={(e) => handleDragStart(e, tile)}
                        onClick={() => handleSelectTile(tile)}
                        className={`w-10 h-11 md:w-11 md:h-12 rounded-xl flex items-center justify-center font-black text-lg md:text-xl transition-all select-none shadow-md ${
                          tile.isUsed
                            ? 'bg-slate-900 text-slate-700 border border-slate-800 opacity-40 cursor-not-allowed'
                            : 'bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 cursor-pointer hover:scale-110 active:scale-95 shadow-cyan-500/20'
                        }`}
                      >
                        {tile.char}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hint System Toolbar */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowMeaningHint(!showMeaningHint)}
                      className="px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{showMeaningHint ? 'Hide Meaning' : 'Show Meaning Hint'}</span>
                    </button>

                    <button
                      onClick={() => currentWordItem && playText(currentWordItem.word)}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen Audio</span>
                    </button>
                  </div>

                  <button
                    onClick={handleRevealLetterHint}
                    disabled={isSuccess}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Reveal 1 Letter</span>
                  </button>
                </div>

                {/* Meaning Hint Box */}
                {showMeaningHint && currentWordItem && (
                  <div className="bg-purple-950/40 border border-purple-500/30 rounded-2xl p-4 text-left space-y-1 animate-fade-in">
                    <span className="text-xs uppercase font-extrabold text-purple-400">
                      Meaning Hint ({currentWordItem.partOfSpeech}):
                    </span>
                    <p className="text-xs text-slate-200 font-medium">
                      "{currentWordItem.meaning}"
                    </p>
                  </div>
                )}

                {/* Victory Sparkle Banner */}
                {isSuccess && (
                  <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 rounded-2xl p-4 text-center space-y-2 animate-bounce-gentle">
                    <div className="flex items-center justify-center gap-2 text-emerald-400 font-black text-lg">
                      <CheckCircle2 className="w-6 h-6" />
                      <span>✨ Outstanding! Word Completed! (+15 XP)</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Meaning: <span className="font-semibold">{currentWordItem?.meaning}</span>
                    </p>
                  </div>
                )}

                {/* Bottom Action Controls */}
                <div className="pt-2">
                  {isSuccess ? (
                    <button
                      onClick={handleNextWord}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                    >
                      <Sparkles className="w-5 h-5 fill-slate-950" />
                      <span>Next Word →</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleCheckAnswer}
                      disabled={!isAllSlotsFilled}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-black text-base shadow-lg shadow-cyan-500/20 transition-all transform active:scale-95"
                    >
                      Check Answer
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      <Navbar />
      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
