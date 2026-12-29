export interface VocabularyItem {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'idiom';
  meaning: string;
  exampleSentence: string;
  level: string;
  audioUrl?: string;
  masteryLevel?: number; // 0 to 100
  isFavorite?: boolean;
}
