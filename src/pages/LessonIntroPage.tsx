import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Play, ArrowLeft, Clock, Zap, BookOpen, Sparkles } from 'lucide-react';
import { contentRepository } from '../services/contentRepository';
import type { Lesson } from '../types/course';
import type { VocabularyItem } from '../types/vocabulary';
import { useLearningStore } from '../stores/learningStore';

export const LessonIntroPage: React.FC = () => {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId: string }>();
  const { startLesson } = useLearningStore();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [targetVocab, setTargetVocab] = useState<VocabularyItem[]>([]);

  useEffect(() => {
    async function loadLessonInfo() {
      if (!lessonId) return;
      const data = await contentRepository.getLessonById(lessonId);
      if (data) {
        setLesson(data);

        if (data.targetVocabularyIds) {
          const vocabList: VocabularyItem[] = [];
          for (const id of data.targetVocabularyIds) {
            const v = await contentRepository.getVocabularyById(id);
            if (v) vocabList.push(v);
          }
          setTargetVocab(vocabList);
        }
      }
    }
    loadLessonInfo();
  }, [lessonId]);

  if (!lesson) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        Loading lesson briefing...
      </div>
    );
  }

  const handleStartGame = () => {
    startLesson(lesson.id);
    navigate(`/lesson/${lesson.id}/play`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 md:p-8">
      {/* Top Header */}
      <div className="max-w-xl mx-auto w-full flex items-center justify-between">
        <button
          onClick={() => navigate('/learn')}
          className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Lesson Briefing</span>
        <div className="w-9" />
      </div>

      {/* Main Briefing Card */}
      <main className="max-w-xl mx-auto w-full my-auto space-y-6 text-center py-6">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <Sparkles className="w-8 h-8 text-slate-950" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              {lesson.level} Level
            </span>
            <h1 className="text-3xl font-black text-white">{lesson.title}</h1>
            <p className="text-sm text-slate-300 leading-relaxed">{lesson.subtitle}</p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-slate-300">{lesson.estimatedMinutes} Minutes</span>
            </div>
            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-xs font-bold text-amber-400">+{lesson.xpReward} XP Reward</span>
            </div>
          </div>

          {/* Target Vocabulary Preview */}
          {targetVocab.length > 0 && (
            <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-800/80 text-left space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                Target Words in this Lesson:
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {targetVocab.map((v) => (
                  <span
                    key={v.id}
                    className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-white"
                  >
                    {v.word} ({v.phonetic})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Start Button CTA */}
      <div className="max-w-xl mx-auto w-full pt-4">
        <button
          onClick={handleStartGame}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-lg shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-3 transition-all transform active:scale-95"
        >
          <Play className="w-6 h-6 fill-slate-950" />
          <span>Start Shadowing Game Session</span>
        </button>
      </div>
    </div>
  );
};
