import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { ArrowLeft, Flame, Trophy, RotateCcw, Volume2, CheckCircle2, Zap } from 'lucide-react';
import { StatsHeader } from '../components/common/StatsHeader';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { contentRepository } from '../services/contentRepository';
import type { VocabularyItem } from '../types/vocabulary';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { useGameStore } from '../stores/gameStore';

interface MatchTile {
  id: string;
  vocabId: string;
  type: 'word' | 'meaning';
  text: string;
  phonetic?: string;
  isCleared: boolean;
}

export const WordPairBurstGamePage: React.FC = () => {
  const navigate = useNavigate();
  const { addXp } = useGameStore();
  const { playText } = useAudioPlayer();

  const [vocabularyList, setVocabularyList] = useState<VocabularyItem[]>([]);
  const [wordTiles, setWordTiles] = useState<MatchTile[]>([]);
  const [meaningTiles, setMeaningTiles] = useState<MatchTile[]>([]);

  const [selectedWordTile, setSelectedWordTile] = useState<MatchTile | null>(null);
  const [selectedMeaningTile, setSelectedMeaningTile] = useState<MatchTile | null>(null);

  const [wrongMatchPair, setWrongMatchPair] = useState<[string, string] | null>(null);
  const [comboMultiplier, setComboMultiplier] = useState(1);
  const [totalMatchesMade, setTotalMatchesMade] = useState(0);
  const [totalXpEarned, setTotalXpEarned] = useState(0);

  const [timeLeft, setTimeLeft] = useState(60);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  // Load vocabulary and start 60s blitz
  useEffect(() => {
    async function initGame() {
      const list = await contentRepository.getVocabularyList();
      const shuffled = [...list].sort(() => 0.5 - Math.random());
      setVocabularyList(shuffled);
      if (shuffled.length >= 5) {
        setupWave(shuffled, 0);
        setIsGameActive(true);
      }
    }
    initGame();
  }, []);

  // 60-Second Blitz Timer
  useEffect(() => {
    if (!isGameActive || isGameOver) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsGameActive(false);
          setIsGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isGameActive, isGameOver]);

  // Setup a wave of 5 word-meaning pairs
  const setupWave = (list: VocabularyItem[], startIndex: number) => {
    const waveItems = list.slice(startIndex, startIndex + 5);

    const wTiles: MatchTile[] = waveItems.map((item) => ({
      id: `w-${item.id}`,
      vocabId: item.id,
      type: 'word' as const,
      text: item.word,
      phonetic: item.phonetic,
      isCleared: false,
    }));

    const mTiles: MatchTile[] = waveItems.map((item) => ({
      id: `m-${item.id}`,
      vocabId: item.id,
      type: 'meaning' as const,
      text: item.meaning,
      isCleared: false,
    })).sort(() => 0.5 - Math.random()); // Shuffle meanings

    setWordTiles(wTiles);
    setMeaningTiles(mTiles);
    setSelectedWordTile(null);
    setSelectedMeaningTile(null);
  };

  // Handle tile selection and match evaluation
  const handleSelectWordTile = (tile: MatchTile) => {
    if (tile.isCleared || !isGameActive) return;
    playText(tile.text);
    setSelectedWordTile(tile);

    if (selectedMeaningTile) {
      evaluateMatch(tile, selectedMeaningTile);
    }
  };

  const handleSelectMeaningTile = (tile: MatchTile) => {
    if (tile.isCleared || !isGameActive) return;
    setSelectedMeaningTile(tile);

    if (selectedWordTile) {
      evaluateMatch(selectedWordTile, tile);
    }
  };

  const evaluateMatch = (wTile: MatchTile, mTile: MatchTile) => {
    if (wTile.vocabId === mTile.vocabId) {
      // Correct Match! 💥
      const xpReward = 10 * comboMultiplier;
      addXp(xpReward);
      setTotalXpEarned((prev) => prev + xpReward);
      setTotalMatchesMade((prev) => prev + 1);
      setComboMultiplier((prev) => Math.min(5, prev + 1));

      // Mark tiles as cleared
      setWordTiles((prev) =>
        prev.map((t) => (t.id === wTile.id ? { ...t, isCleared: true } : t))
      );
      setMeaningTiles((prev) =>
        prev.map((t) => (t.id === mTile.id ? { ...t, isCleared: true } : t))
      );

      setSelectedWordTile(null);
      setSelectedMeaningTile(null);

      // Check if all 5 pairs in wave are cleared
      setTimeout(() => {
        setWordTiles((latestWTiles) => {
          const remaining = latestWTiles.filter((t) => !t.isCleared);
          if (remaining.length === 0) {
            // Confetti wave burst!
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.6 },
            });
            // Advance to next wave
            const nextStart = Math.floor(Math.random() * (vocabularyList.length - 5));
            setupWave(vocabularyList, nextStart);
          }
          return latestWTiles;
        });
      }, 300);
    } else {
      // Incorrect Match
      setWrongMatchPair([wTile.id, mTile.id]);
      setComboMultiplier(1); // Reset combo multiplier

      setTimeout(() => {
        setWrongMatchPair(null);
        setSelectedWordTile(null);
        setSelectedMeaningTile(null);
      }, 800);
    }
  };

  const handleRestartGame = () => {
    setTimeLeft(60);
    setComboMultiplier(1);
    setTotalMatchesMade(0);
    setTotalXpEarned(0);
    setIsGameOver(false);
    setIsGameActive(true);

    const reshuffled = [...vocabularyList].sort(() => 0.5 - Math.random());
    setVocabularyList(reshuffled);
    if (reshuffled.length >= 5) {
      setupWave(reshuffled, 0);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-20 md:pb-6">
      <StatsHeader onOpenRefillModal={() => setRefillModalOpen(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-4xl mx-auto">
          {/* Top Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/games')}
              className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Games</span>
            </button>

            {/* Timer & Combo Badges */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 px-3 py-1 rounded-full text-xs font-black text-orange-400">
                <Flame className="w-4 h-4 fill-orange-400" />
                <span>{comboMultiplier}x Combo</span>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-900 px-3 py-1 rounded-full border border-slate-800 text-xs font-black text-amber-400">
                <Zap className="w-4 h-4 fill-amber-400" />
                <span>{timeLeft}s Blitz</span>
              </div>
            </div>
          </div>

          {/* Game Over Screen */}
          {isGameOver ? (
            <div className="bg-slate-900/90 border border-amber-500/30 rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-fade-in my-8 max-w-xl mx-auto">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
                <Trophy className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
                  Blitz Challenge Completed!
                </span>
                <h2 className="text-3xl font-black text-white">⏰ Time's Up!</h2>
                <p className="text-sm text-slate-300">
                  You matched <span className="font-bold text-emerald-400">{totalMatchesMade} word pairs</span> and earned <span className="font-bold text-amber-400">+{totalXpEarned} XP</span>!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <button
                  onClick={handleRestartGame}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-sm shadow-lg flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play 60s Blitz Again</span>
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
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6 text-center">
              {/* Header Title */}
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
                  Speed Matching Arcade
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-white">
                  Word Pair Burst 💥
                </h2>
                <p className="text-xs text-slate-400">
                  Tap an English word on the left, then tap its matching meaning on the right!
                </p>
              </div>

              {/* Matching Columns Grid */}
              <div className="grid md:grid-cols-2 gap-4 text-left pt-2">
                {/* Column 1: English Words */}
                <div className="space-y-3">
                  <span className="text-xs uppercase font-extrabold text-cyan-400 tracking-wider block">
                    English Words:
                  </span>

                  <div className="space-y-2.5">
                    {wordTiles.map((tile) => {
                      if (tile.isCleared) {
                        return (
                          <div
                            key={tile.id}
                            className="p-3.5 rounded-2xl bg-slate-950/40 border border-slate-850 opacity-20 text-slate-600 text-sm font-bold flex items-center justify-between"
                          >
                            <span className="line-through">{tile.text}</span>
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          </div>
                        );
                      }

                      const isSelected = selectedWordTile?.id === tile.id;
                      const isWrong = wrongMatchPair?.includes(tile.id);

                      return (
                        <button
                          key={tile.id}
                          onClick={() => handleSelectWordTile(tile)}
                          className={`w-full p-4 rounded-2xl border text-left font-bold text-base transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/20 scale-[1.02]'
                              : isWrong
                              ? 'bg-rose-500/20 border-rose-500 text-rose-300 animate-shake'
                              : 'bg-slate-950/90 border-slate-800 text-slate-200 hover:border-slate-700 hover:bg-slate-850'
                          }`}
                        >
                          <div>
                            <span className="block text-white font-extrabold">{tile.text}</span>
                            {tile.phonetic && (
                              <span className="text-[11px] font-mono text-cyan-400/80 block">{tile.phonetic}</span>
                            )}
                          </div>
                          <Volume2 className="w-4 h-4 text-cyan-400 opacity-60" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Column 2: Meanings */}
                <div className="space-y-3">
                  <span className="text-xs uppercase font-extrabold text-purple-400 tracking-wider block">
                    Meanings / Definitions:
                  </span>

                  <div className="space-y-2.5">
                    {meaningTiles.map((tile) => {
                      if (tile.isCleared) {
                        return (
                          <div
                            key={tile.id}
                            className="p-3.5 rounded-2xl bg-slate-950/40 border border-slate-850 opacity-20 text-slate-600 text-xs font-medium flex items-center justify-between"
                          >
                            <span className="line-through">{tile.text}</span>
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          </div>
                        );
                      }

                      const isSelected = selectedMeaningTile?.id === tile.id;
                      const isWrong = wrongMatchPair?.includes(tile.id);

                      return (
                        <button
                          key={tile.id}
                          onClick={() => handleSelectMeaningTile(tile)}
                          className={`w-full p-4 rounded-2xl border text-left font-medium text-xs md:text-sm transition-all ${
                            isSelected
                              ? 'bg-purple-500/20 border-purple-400 text-white shadow-lg shadow-purple-500/20 scale-[1.02]'
                              : isWrong
                              ? 'bg-rose-500/20 border-rose-500 text-rose-300 animate-shake'
                              : 'bg-slate-950/90 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850'
                          }`}
                        >
                          <span>{tile.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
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
