import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X, Heart } from 'lucide-react';
import { ProgressBar } from '../components/common/ProgressBar';
import { FeedbackSheet } from '../components/common/FeedbackSheet';
import { HeartsRefillModal } from '../components/common/HeartsRefillModal';
import { ExerciseRenderer } from '../components/exercise/ExerciseRenderer';
import { contentRepository } from '../services/contentRepository';
import type { Exercise } from '../types/exercise';
import type { Lesson } from '../types/course';
import { useLearningStore } from '../stores/learningStore';
import { useGameStore } from '../stores/gameStore';
import type { SpeechEvaluationResult } from '../services/speechEvaluationService';

export const LessonPlayPage: React.FC = () => {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId: string }>();

  const {
    currentExerciseIndex,
    recordExerciseResult,
    nextExercise,
    completeLessonSession,
  } = useLearningStore();

  const { hearts, loseHeart, addXp, incrementCombo } = useGameStore();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(true);
  const [currentXpEarned, setCurrentXpEarned] = useState(10);
  const [currentEvalResult, setCurrentEvalResult] = useState<SpeechEvaluationResult | undefined>();
  const [refillModalOpen, setRefillModalOpen] = useState(false);

  useEffect(() => {
    async function loadSession() {
      if (!lessonId) return;
      const lData = await contentRepository.getLessonById(lessonId);
      const exData = await contentRepository.getExercisesByLessonId(lessonId);
      setLesson(lData || null);
      setExercises(exData);
    }
    loadSession();
  }, [lessonId]);

  if (!lesson || exercises.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        Loading game session...
      </div>
    );
  }

  const currentExercise = exercises[currentExerciseIndex];
  const progressPercent = Math.round(((currentExerciseIndex + 1) / exercises.length) * 100);

  const handleExerciseComplete = (
    isCorrect: boolean,
    xpEarned: number,
    evalResult?: SpeechEvaluationResult
  ) => {
    setIsCurrentCorrect(isCorrect);
    setCurrentXpEarned(xpEarned);
    setCurrentEvalResult(evalResult);

    if (isCorrect) {
      addXp(xpEarned);
      incrementCombo();
    } else {
      const isZero = loseHeart();
      if (isZero) setRefillModalOpen(true);
    }

    recordExerciseResult({
      exerciseId: currentExercise.id,
      exerciseType: currentExercise.type,
      isCorrect,
      xpEarned: isCorrect ? xpEarned : 0,
      timeSpentSeconds: 15,
    });

    setFeedbackOpen(true);
  };

  const handleFeedbackContinue = () => {
    setFeedbackOpen(false);
    if (currentExerciseIndex < exercises.length - 1) {
      nextExercise();
    } else {
      // Session finished!
      completeLessonSession(lesson.id);
      navigate(`/lesson/${lesson.id}/result`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 md:p-6">
      {/* Session Top Header */}
      <div className="max-w-2xl mx-auto w-full flex items-center justify-between gap-4">
        <button
          onClick={() => navigate('/learn')}
          className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          title="Exit lesson"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1">
          <ProgressBar progressPercent={progressPercent} />
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold text-xs">
          <Heart className="w-4 h-4 fill-rose-500" />
          <span>{hearts}</span>
        </div>
      </div>

      {/* Main Exercise View Container */}
      <main className="max-w-2xl mx-auto w-full my-auto py-6">
        {currentExercise && (
          <ExerciseRenderer
            key={currentExercise.id}
            exercise={currentExercise}
            onComplete={handleExerciseComplete}
          />
        )}
      </main>

      {/* Feedback Sheet */}
      <FeedbackSheet
        isOpen={feedbackOpen}
        isCorrect={isCurrentCorrect}
        xpEarned={currentXpEarned}
        explanation={currentExercise?.hint}
        label={currentEvalResult?.label}
        onContinue={handleFeedbackContinue}
      />

      <HeartsRefillModal isOpen={refillModalOpen} onClose={() => setRefillModalOpen(false)} />
    </div>
  );
};
