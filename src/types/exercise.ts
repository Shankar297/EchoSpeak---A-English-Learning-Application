export type ExerciseType =
  | 'listen'
  | 'shadow'
  | 'multiple_choice'
  | 'fill_blank'
  | 'vocabulary'
  | 'conversation';

export type ShadowMode = 'listen' | 'echo' | 'shadow' | 'hidden_transcript' | 'challenge';

export interface BaseExercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  instruction: string;
  hint?: string;
  xpValue: number;
}

export interface ListenExercise extends BaseExercise {
  type: 'listen';
  sentenceId: string;
  text: string;
  audioUrl?: string;
  phoneticText?: string;
  slowSpeedAvailable: boolean;
  question?: string;
  options?: string[];
  correctAnswer?: string;
}

export interface ShadowExercise extends BaseExercise {
  type: 'shadow';
  sentenceId: string;
  text: string;
  audioUrl?: string;
  phoneticText?: string;
  mode: ShadowMode;
  targetDurationSeconds: number;
  pitchCurveHint?: string;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple_choice';
  prompt: string;
  audioUrl?: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface FillBlankExercise extends BaseExercise {
  type: 'fill_blank';
  sentenceTemplate: string; // e.g. "I ___ early every morning."
  audioUrl?: string;
  missingWord: string;
  options: string[]; // Options for tiles or multiple choice fill
  phoneticText?: string;
}

export interface VocabularyExercise extends BaseExercise {
  type: 'vocabulary';
  vocabularyId: string;
  word: string;
  phonetic: string;
  meaning: string;
  exampleSentence: string;
  audioUrl?: string;
  partOfSpeech: string;
}

export interface DialogueLine {
  speaker: string;
  avatar: string;
  text: string;
  audioUrl?: string;
  isUserTurn?: boolean;
}

export interface ConversationExercise extends BaseExercise {
  type: 'conversation';
  title: string;
  dialogue: DialogueLine[];
  userRole: string;
}

export type Exercise =
  | ListenExercise
  | ShadowExercise
  | MultipleChoiceExercise
  | FillBlankExercise
  | VocabularyExercise
  | ConversationExercise;

export interface ExerciseResult {
  exerciseId: string;
  exerciseType: ExerciseType;
  isCorrect: boolean;
  userAnswer?: string;
  recordedAudioBlobUrl?: string;
  matchScore?: number;
  xpEarned: number;
  timeSpentSeconds: number;
}
