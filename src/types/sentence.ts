export interface Sentence {
  id: string;
  text: string;
  translation?: string;
  phonetic?: string;
  audioUrl?: string;
  level: string;
  category: string;
  wordCount: number;
}
