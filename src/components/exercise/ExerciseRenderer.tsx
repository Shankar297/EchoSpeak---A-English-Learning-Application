import React from 'react';
import type { Exercise } from '../../types/exercise';
import { ListenExerciseView } from './ListenExerciseView';
import { ShadowExerciseView } from './ShadowExerciseView';
import { MultipleChoiceView } from './MultipleChoiceView';
import { FillBlankView } from './FillBlankView';
import { VocabularyView } from './VocabularyView';
import { ConversationView } from './ConversationView';
import type { SpeechEvaluationResult } from '../../services/speechEvaluationService';

interface ExerciseRendererProps {
  exercise: Exercise;
  onComplete: (isCorrect: boolean, xpEarned: number, evalResult?: SpeechEvaluationResult) => void;
}

export const ExerciseRenderer: React.FC<ExerciseRendererProps> = ({
  exercise,
  onComplete,
}) => {
  switch (exercise.type) {
    case 'listen':
      return <ListenExerciseView exercise={exercise} onComplete={onComplete} />;

    case 'shadow':
      return <ShadowExerciseView exercise={exercise} onComplete={onComplete} />;

    case 'multiple_choice':
      return <MultipleChoiceView exercise={exercise} onComplete={onComplete} />;

    case 'fill_blank':
      return <FillBlankView exercise={exercise} onComplete={onComplete} />;

    case 'vocabulary':
      return <VocabularyView exercise={exercise} onComplete={onComplete} />;

    case 'conversation':
      return <ConversationView exercise={exercise} onComplete={onComplete} />;

    default:
      return (
        <div className="text-center p-8 text-slate-400">
          Unknown exercise type: {(exercise as Exercise).type}
        </div>
      );
  }
};
