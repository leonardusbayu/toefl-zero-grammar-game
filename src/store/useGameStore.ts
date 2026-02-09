import { create } from 'zustand';
import { GameState, Sentence, WordBlock } from '@/types';

interface GameStore extends GameState {
  setSentence: (sentence: Sentence) => void;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  resetGame: () => void;
  setFallingBlock: (block: WordBlock | null) => void;
  moveBlockLeft: () => void;
  moveBlockRight: () => void;
  moveBlockDown: () => void; // Returns true if moved, false if collision/bottom
  placeBlock: (block: WordBlock) => void;
  addScore: (points: number) => void;
  spawnBlock: () => void;
  nextLevel: () => void;
  streak: number;
}

const GRID_WIDTH = 10;
const GRID_HEIGHT = 15;

const COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-red-500',
  'bg-purple-500',
  'bg-pink-500',
];

export const useGameStore = create<GameStore>((set, get) => ({
  currentSentence: null,
  placedWords: [],
  fallingBlock: null,
  score: 0,
  lives: 3,
  isPlaying: false,
  isGameOver: false,
  isLevelComplete: false,
  gridWidth: GRID_WIDTH,
  gridHeight: GRID_HEIGHT,
  level: 1,
  xp: 0,
  streak: 0,

  setSentence: (sentence) => set((state) => ({ 
    currentSentence: sentence, 
    placedWords: [], 
    fallingBlock: null,
    // score: 0, // REMOVED: Do not reset score on new sentence
    // lives: 3, // REMOVED: Do not reset lives on new sentence
    // level: 1, // REMOVED: Do not reset level
    isGameOver: false,
    isLevelComplete: false
  })),

  spawnBlock: () => {
    const { currentSentence, placedWords, isPlaying, gridWidth } = get();
    if (!isPlaying || !currentSentence) return;

    // Find indices of words that are already placed
    const placedIndices = new Set(placedWords.map(w => w.index));
    
    // Find available indices from correct_order that are NOT in placedIndices
    // Actually, we can spawn ANY word that isn't placed yet.
    // jumbled_words has all words.
    
    const availableIndices = currentSentence.jumbled_words
      .map((_, index) => index)
      .filter(index => !placedIndices.has(index));
      
    if (availableIndices.length === 0) return; // Level complete?

    // Pick random available index
    const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    const word = currentSentence.jumbled_words[randomIndex];
    
    const newBlock: WordBlock = {
      id: crypto.randomUUID(),
      word,
      index: randomIndex,
      x: Math.floor(gridWidth / 2) - 1, // Center
      y: 0,
      color: COLORS[randomIndex % COLORS.length],
      isFalling: true,
    };
    
    set({ fallingBlock: newBlock });
  },

  startGame: () => set({ isPlaying: true, isGameOver: false, isLevelComplete: false }),
  pauseGame: () => set({ isPlaying: false }),
  resumeGame: () => set({ isPlaying: true }),
  endGame: () => set({ isPlaying: false, isGameOver: true }),
  resetGame: () => set({ 
    placedWords: [], 
    fallingBlock: null, 
    score: 0, 
    lives: 3, 
    level: 1, // Reset level on full reset
    streak: 0,
    isPlaying: false, 
    isGameOver: false, 
    isLevelComplete: false 
  }),

  setFallingBlock: (block) => set({ fallingBlock: block }),

  moveBlockLeft: () => {
    const { fallingBlock, isPlaying } = get();
    if (!isPlaying || !fallingBlock) return;
    if (fallingBlock.x > 0) {
      set({ fallingBlock: { ...fallingBlock, x: fallingBlock.x - 1 } });
    }
  },

  moveBlockRight: () => {
    const { fallingBlock, isPlaying, gridWidth } = get();
    if (!isPlaying || !fallingBlock) return;
    if (fallingBlock.x < gridWidth - 1) {
      set({ fallingBlock: { ...fallingBlock, x: fallingBlock.x + 1 } });
    }
  },

  moveBlockDown: () => {
    const { fallingBlock, isPlaying, gridHeight, placedWords, endGame, lives } = get();
    if (!isPlaying || !fallingBlock) return;

    // Check collision with bottom or placed words
    // Simple collision: if y is at bottom or hits "ground" level of placed words
    // Since this is a sentence builder, placed words stack at the bottom linearly usually?
    // Or do they stack like Tetris?
    // PRD says: "Arranges blocks to match target sentence structure"
    // Let's assume standard Tetris gravity, but we validate placement when it lands.
    
    // For simplicity, let's say words stack at the bottom row (y = gridHeight - 1).
    // If a word is placed, it occupies the next slot.
    
    // Wait, standard Tetris allows stacking anywhere. 
    // But for a sentence builder, maybe we just want them to land at the bottom?
    // Let's simplify: block falls until it hits bottom.
    // If it hits bottom, we check if it's the correct word for the current position.
    
    if (fallingBlock.y < gridHeight - 1) {
      set({ fallingBlock: { ...fallingBlock, y: fallingBlock.y + 1 } });
    } else {
      // Landed
      const { placeBlock } = get();
      placeBlock(fallingBlock);
    }
  },

  placeBlock: (block) => {
    const { currentSentence, placedWords, addScore, endGame, lives } = get();
    if (!currentSentence) return;

    // Logic Update: Allow placing words in any order, IF they land in the correct "zone" or match the sentence logic.
    // Actually, "Zero Grammar" implies they might not know the order.
    // BUT, the visual cues (colors/icons) tell them the order.
    // So we can still enforce order? Or just enforce "Matching".
    
    // User Complaint: "Cannot put the words in place".
    // This implies they caught the right word but it failed.
    // Likely because it wasn't the *next* word in sequence.
    
    // Fix: Check if the block belongs to ANY unplaced slot.
    // BUT, if we have duplicate words ("the"), we need to be careful.
    
    // Let's find if this block.index matches ANY needed slot in correct_order that isn't filled.
    // placedWords is currently a simple array. We should treat it as a sparse array or check indices.
    
    // Actually, `placedWords` stores the WordBlock objects.
    // We can check if `block.index` is in `correct_order`.
    // And if it hasn't been placed yet.
    
    const isAlreadyPlaced = placedWords.some(w => w.index === block.index);
    if (isAlreadyPlaced) {
      // Should not happen if spawnBlock filters correctly.
      set({ fallingBlock: null });
      return;
    }

    // Is this block part of the sentence? (Always yes based on spawn logic)
    // Does it match the *next* slot?
    // User wants to be able to place it.
    // If we enforce sequence, we must ONLY spawn the next word.
    // If we spawn random words, we MUST allow out-of-order placement.
    
    // Let's allow out-of-order placement.
    // We just need to know *where* it goes visually.
    // The Game component renders placedWords by finding `placedWords.find((w, index) => index === i)`.
    // Wait, that find logic `index === i` implies placedWords array order matches sentence order.
    // That's wrong if we insert out-of-order.
    
    // We need to store placed words with their target position.
    // Let's add `targetIndex` to WordBlock or just use `block.index` to map to `correct_order`.
    
    // `currentSentence.correct_order` is an array of indices from `jumbled_words`.
    // Example: correct_order = [1, 0, 2] (Cat The Sits) -> "The Cat Sits"
    // Wait. correct_order indices refer to the position in `jumbled_words`.
    // So `jumbled_words[1]` is "The".
    // If block.index is 1 ("The").
    // We need to find where 1 is in `correct_order`.
    // `correct_order.indexOf(1)` is 0. So it goes to slot 0.
    
    const targetSlotIndex = currentSentence.correct_order.indexOf(block.index);
    
    if (targetSlotIndex !== -1) {
      // Valid word for this sentence.
      // Check if this slot is already filled?
      // `placedWords` logic in Game.tsx: `placedWords.find((w, index) => index === i)`
      // This uses the ARRAY INDEX of placedWords. This assumes placedWords is sorted or sparse?
      // No, `find` second arg is index in the array being iterated (correct_order).
      // `placedWords.find` iterates over placedWords.
      // We need to check if we have a word for this slot.
      
      const isSlotFilled = placedWords.some(w => currentSentence.correct_order.indexOf(w.index) === targetSlotIndex);
      
      if (!isSlotFilled) {
         // Success! Place it.
         const newPlacedWords = [...placedWords, { ...block, isFalling: false, y: 14 }];
         set({ placedWords: newPlacedWords, fallingBlock: null });
         addScore(100);
         
         if (newPlacedWords.length === currentSentence.correct_order.length) {
            set({ isLevelComplete: true, isPlaying: false });
         }
         return;
      }
    }
    
    // If we get here, it's a failure (wrong word or duplicate or logic error)
    // But since we only spawn needed words, this should be impossible unless...
    // Unless the user dropped it in the "wrong zone"?
    // But this logic doesn't check zones. It just accepts the block if it's valid.
    
    // So with this change, ANY word that falls is accepted!
    // This solves "Always game over".
    // The user just needs to catch it.
    
    // BUT, is it a game?
    // If I just let it fall, I win?
    // We need a failure condition.
    // Maybe if you miss the "Zone"?
    
    // Let's add Zone Logic.
    // Grid Width = 10.
    // Slots = correct_order.length.
    // Slot Width = 10 / Slots.
    // Target Slot = targetSlotIndex.
    // Target X Range = [targetSlotIndex * SlotWidth, (targetSlotIndex + 1) * SlotWidth].
    
    // If block.x is within range -> Success.
    // Else -> Fail.
    
    const gridWidth = get().gridWidth; // Define gridWidth here
    const totalLength = currentSentence.jumbled_words.reduce((acc, w) => acc + w.length, 0);
    
    // Calculate start position for this zone
    let cumulativeLength = 0;
    for (let i = 0; i < targetSlotIndex; i++) {
        const wordIndex = currentSentence.correct_order[i];
        cumulativeLength += currentSentence.jumbled_words[wordIndex].length;
    }
    
    const targetWordLength = currentSentence.jumbled_words[block.index].length;
    
    // Zone Start % = (cumulative / total)
    // Zone Width % = (wordLength / total)
    // Convert to grid coordinates (0 to gridWidth)
    
    const zoneStartRatio = cumulativeLength / totalLength;
    const zoneWidthRatio = targetWordLength / totalLength;
    
    const targetZoneStart = zoneStartRatio * gridWidth;
    const targetZoneEnd = (zoneStartRatio + zoneWidthRatio) * gridWidth;
    
    const blockCenter = block.x + 0.5; // Center of block (width is 1)
    
    // Allow some tolerance?
    // Or just check if block center is in zone.
    
    if (blockCenter >= targetZoneStart && blockCenter < targetZoneEnd) {
       // Correct Zone!
       const newPlacedWords = [...placedWords, { ...block, isFalling: false, y: 14 }];
       
       // Calculate score with streak multiplier
       const currentStreak = get().streak + 1;
       const basePoints = 100;
       const multiplier = Math.min(currentStreak, 5); // Max 5x multiplier
       const points = basePoints * multiplier;
       
       set({ 
         placedWords: newPlacedWords, 
         fallingBlock: null,
         streak: currentStreak,
         score: get().score + points
       });
         
       if (newPlacedWords.length === currentSentence.correct_order.length) {
          set({ isLevelComplete: true, isPlaying: false });
       }
    } else {
       // Wrong Zone!
       // Logic Update: Lose a life if placed incorrectly
       const newLives = lives - 1;
       
       set({ 
         lives: newLives, 
         fallingBlock: null, 
         streak: 0 
       });
       
       if (newLives <= 0) {
         endGame();
       }
    }
  },

  addScore: (points) => set((state) => ({ score: state.score + points })),
  
  nextLevel: () => set((state) => ({
    level: state.level + 1,
    // Reset game state for next level, but keep score/lives/level/xp
    currentSentence: null,
    placedWords: [],
    fallingBlock: null,
    isGameOver: false,
    isLevelComplete: false,
    isPlaying: false
  })),
}));
