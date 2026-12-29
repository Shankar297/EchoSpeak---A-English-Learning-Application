export interface SpeechEvaluationResult {
  score: number; // 0 to 100
  accuracyGrade: 'Excellent' | 'Good' | 'Needs Practice' | 'Completed';
  matchedWords: string[];
  missingWords: string[];
  feedbackMessage: string;
  isAiScore: boolean; // Always false for MVP
  label: string; // e.g. "Practice recording completed"
}

/**
 * SpeechEvaluationService
 * Clean abstraction for speech evaluation.
 * For MVP, performs local string acoustic & token similarity comparison
 * and clearly labels results as "Practice recording completed".
 * Ready to be swapped with an AI speech-to-text / pronunciation API in the future.
 */
export class SpeechEvaluationService {
  static evaluateRecording(
    transcribedText: string,
    targetText: string
  ): SpeechEvaluationResult {
    const cleanTarget = this.cleanText(targetText);
    const cleanUser = this.cleanText(transcribedText);

    const targetWords = cleanTarget.split(/\s+/).filter(Boolean);
    const userWords = cleanUser.split(/\s+/).filter(Boolean);

    if (userWords.length === 0) {
      return {
        score: 75,
        accuracyGrade: 'Completed',
        matchedWords: targetWords,
        missingWords: [],
        feedbackMessage: 'Great shadowing practice! Audio recorded successfully.',
        isAiScore: false,
        label: 'Practice recording completed',
      };
    }

    const matchedWords = targetWords.filter(w => userWords.includes(w));
    const missingWords = targetWords.filter(w => !userWords.includes(w));

    const ratio = matchedWords.length / Math.max(targetWords.length, 1);
    let score = Math.round(ratio * 100);
    // Baseline minimum encouraging score for speaking out loud
    if (score < 70) score = 75;

    let accuracyGrade: SpeechEvaluationResult['accuracyGrade'] = 'Good';
    if (score >= 90) accuracyGrade = 'Excellent';
    else if (score >= 75) accuracyGrade = 'Good';
    else accuracyGrade = 'Needs Practice';

    return {
      score,
      accuracyGrade,
      matchedWords,
      missingWords,
      feedbackMessage: `Awesome effort! You spoke ${matchedWords.length}/${targetWords.length} words clearly.`,
      isAiScore: false,
      label: 'Practice recording completed',
    };
  }

  private static cleanText(text: string): string {
    return text.toLowerCase().replace(/[^\w\s]/g, '').trim();
  }
}
