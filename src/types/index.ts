export interface Sentence {
  id: string;
  original_sentence: string;
  jumbled_words: string[]; // Array of words
  correct_order: number[]; // Array of indices corresponding to jumbled_words
  difficulty_level: 'beginner' | 'intermediate' | 'advanced';
  sentence_type: string;
  word_metadata: {
    audio_file?: string;
    visual_hints?: Record<string, string>;
  };
}

export interface WordBlock {
  id: string;
  word: string;
  index: number; // Original index in the sentence
  x: number; // Grid X position
  y: number; // Grid Y position
  color: string;
  isFalling: boolean;
}

export interface GameState {
  currentSentence: Sentence | null;
  placedWords: WordBlock[]; // Words successfully placed at the bottom
  fallingBlock: WordBlock | null;
  score: number;
  lives: number;
  level: number;
  xp: number;
  isPlaying: boolean;
  isGameOver: boolean;
  isLevelComplete: boolean;
  gridWidth: number;
  gridHeight: number;
}
