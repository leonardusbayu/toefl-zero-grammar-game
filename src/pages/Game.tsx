import React, { useEffect, useCallback } from 'react';
import { supabase } from '@/supabase/client';
import { useGameStore } from '@/store/useGameStore';
import { Sentence } from '@/types';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Trophy, Zap, ArrowLeft, ArrowRight, ArrowDown, Pause } from 'lucide-react';

const Game: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentSentence,
    setSentence,
    startGame,
    pauseGame,
    resumeGame,
    endGame,
    resetGame,
    fallingBlock,
    placedWords,
    score,
    lives,
    isPlaying,
    isGameOver,
    isLevelComplete,
    gridWidth,
    gridHeight,
    moveBlockDown,
    moveBlockLeft,
    moveBlockRight,
    spawnBlock,
    nextLevel,
    streak,
    level
  } = useGameStore();

  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [showSuccess, setShowSuccess] = React.useState(false);

  // Fetch a random sentence on mount or when level changes
  useEffect(() => {
    const fetchSentence = async () => {
      try {
        setLoading(true);
        
        // Determine difficulty based on level
        let difficulty = 'beginner';
        if (level > 5) difficulty = 'intermediate';
        if (level > 10) difficulty = 'advanced';

        const { data: sentences, error } = await supabase
          .from('sentences')
          .select('*')
          .eq('difficulty_level', difficulty);

        if (error) throw error;

        if (sentences && sentences.length > 0) {
          const randomIndex = Math.floor(Math.random() * sentences.length);
          const data = sentences[randomIndex];
          
          const sentence: Sentence = {
            ...data,
            jumbled_words: typeof data.jumbled_words === 'string' ? JSON.parse(data.jumbled_words) : data.jumbled_words,
            correct_order: typeof data.correct_order === 'string' ? JSON.parse(data.correct_order) : data.correct_order,
            word_metadata: typeof data.word_metadata === 'string' ? JSON.parse(data.word_metadata) : data.word_metadata,
          };
          setSentence(sentence);
          startGame();
        } else {
           // Fallback to fetch any if specific difficulty empty
           const { data: allSentences } = await supabase.from('sentences').select('*').limit(10);
           if (allSentences && allSentences.length > 0) {
             const data = allSentences[0];
             const sentence: Sentence = {
                ...data,
                jumbled_words: typeof data.jumbled_words === 'string' ? JSON.parse(data.jumbled_words) : data.jumbled_words,
                correct_order: typeof data.correct_order === 'string' ? JSON.parse(data.correct_order) : data.correct_order,
                word_metadata: typeof data.word_metadata === 'string' ? JSON.parse(data.word_metadata) : data.word_metadata,
              };
              setSentence(sentence);
              startGame();
           } else {
             throw new Error(`No sentences found.`);
           }
        }
      } catch (err: any) {
        console.error('Error fetching sentence:', err);
        setError(err.message || 'Failed to load game data');
      } finally {
        setLoading(false);
      }
    };

    if (!currentSentence && !isLevelComplete) {
        fetchSentence();
    }
    
  }, [setSentence, startGame, level, currentSentence, isLevelComplete]);

  // Game Loop
  useEffect(() => {
    if (!isPlaying || isGameOver || isLevelComplete) return;

    const interval = setInterval(() => {
      if (fallingBlock) {
        moveBlockDown();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, isGameOver, isLevelComplete, fallingBlock, moveBlockDown]);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      switch (e.key) {
        case 'ArrowLeft':
          moveBlockLeft();
          break;
        case 'ArrowRight':
          moveBlockRight();
          break;
        case 'ArrowDown':
          moveBlockDown();
          break;
        case ' ':
          // pauseGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, moveBlockLeft, moveBlockRight, moveBlockDown]);

  // Touch Controls
  const touchStartX = React.useRef<number | null>(null);
  const touchStartY = React.useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartX.current || !touchStartY.current || !isPlaying) return;

    const touchEndX = e.touches[0].clientX;
    const touchEndY = e.touches[0].clientY;

    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;

    if (Math.abs(deltaX) > 30) {
      if (deltaX > 0) {
        moveBlockRight();
      } else {
        moveBlockLeft();
      }
      touchStartX.current = touchEndX;
    }

    if (deltaY > 50) {
      moveBlockDown();
      touchStartY.current = touchEndY;
    }
  };

  const handleTouchEnd = () => {
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Spawn Loop
  useEffect(() => {
    if (!isPlaying || isGameOver || isLevelComplete) return;

    if (!fallingBlock) {
      spawnBlock();
    }
  }, [fallingBlock, isPlaying, isGameOver, isLevelComplete, spawnBlock]);

  // Handle Game Over / Level Complete
  useEffect(() => {
    if (isLevelComplete) {
      setShowSuccess(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      const timeout = setTimeout(() => {
        setShowSuccess(false);
        nextLevel();
        // Fetch trigger will handle new sentence
      }, 2500);
      
      return () => clearTimeout(timeout);
    } else if (isGameOver) {
      // alert('Game Over! Try again.');
      // resetGame();
    }
  }, [isLevelComplete, isGameOver, nextLevel]);

  const fetchNewSentence = useCallback(() => {
     // This is handled by the main useEffect when currentSentence becomes null
  }, []);

  const COLORS = [
    'from-blue-500 to-blue-600',
    'from-green-500 to-green-600',
    'from-yellow-500 to-yellow-600',
    'from-red-500 to-red-600',
    'from-purple-500 to-purple-600',
    'from-pink-500 to-pink-600',
  ];

  const getHint = useCallback((word: string) => {
    if (!currentSentence?.word_metadata?.visual_hints) return null;
    const cleanWord = word.toLowerCase().replace(/[.,!?;:]/g, '');
    return currentSentence.word_metadata.visual_hints[cleanWord];
  }, [currentSentence]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-purple-900 to-slate-900">
        <div className="flex flex-col items-center animate-pulse">
           <div className="text-4xl mb-4">🚀</div>
           <div className="text-xl font-bold">Loading Level {level}...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-slate-900 p-4">
        <h2 className="text-xl font-bold text-red-500 mb-4">Mission Failed</h2>
        <p className="mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-full font-bold shadow-lg transition-transform hover:scale-105"
        >
          Retry Mission
        </button>
      </div>
    );
  }

  if (!currentSentence) {
    return <div className="min-h-screen flex items-center justify-center text-white bg-slate-900">Preparing mission...</div>;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-indigo-950 to-slate-950 text-white flex flex-col items-center justify-center p-4 overflow-hidden font-sans">
      
      {/* Background Particles (Simple CSS implementation or SVG) */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-ping" />
        <div className="absolute top-1/4 right-20 w-1 h-1 bg-blue-400 rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-purple-400 rounded-full opacity-50" />
      </div>

      {/* Success Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 50 }}
              className="bg-slate-800/90 p-10 rounded-3xl border-4 border-green-500 text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent pointer-events-none" />
              <motion.h2 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300 mb-4"
              >
                Excellent!
              </motion.h2>
              <p className="text-xl text-gray-200 font-medium">Next Challenge Incoming...</p>
              <div className="mt-6 flex items-center justify-center gap-2 text-yellow-400 font-bold text-3xl">
                <Zap className="w-8 h-8 fill-yellow-400" />
                <span>Streak: {streak}x</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Over Overlay */}
      <AnimatePresence>
        {isGameOver && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
           >
             <div className="text-center">
               <h2 className="text-6xl font-bold text-red-500 mb-6">Game Over</h2>
               <button 
                 onClick={() => { resetGame(); fetchNewSentence(); }}
                 className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold text-xl hover:bg-gray-200 transition-colors"
               >
                 Try Again
               </button>
             </div>
           </motion.div>
        )}
      </AnimatePresence>

      {/* Header Info */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-6 relative z-10">
        <div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 tracking-tight">
            TOEFL Tetris
          </h1>
          <div className="flex gap-4 text-sm text-slate-400 font-medium mt-1">
             <span className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700">Level <span className="text-white">{level}</span></span>
             <span className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700 capitalize">{currentSentence.difficulty_level}</span>
          </div>
        </div>
        <div className="flex gap-6 text-xl font-bold">
          <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700 shadow-lg">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-white">{score}</span>
          </div>
          <div className={`flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700 shadow-lg ${streak > 1 ? 'border-orange-500/50' : ''}`}>
            <Zap className={`w-5 h-5 ${streak > 1 ? 'text-orange-500 fill-orange-500 animate-pulse' : 'text-gray-500'}`} />
            <span className={streak > 1 ? 'text-orange-400' : 'text-gray-400'}>{streak}x</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700 shadow-lg">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart 
                key={i} 
                className={`w-5 h-5 transition-colors ${i < lives ? 'text-red-500 fill-red-500' : 'text-slate-600'}`} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Game Board */}
      <motion.div 
        layout
        className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl touch-none"
        style={{ 
          width: '100%', 
          maxWidth: '450px',
          aspectRatio: '2/3',
          display: 'grid',
          gridTemplateColumns: `repeat(${gridWidth}, 1fr)`,
          gridTemplateRows: `repeat(${gridHeight}, 1fr)`,
          boxShadow: '0 0 50px -12px rgba(124, 58, 237, 0.25)'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Render Target Sockets INSIDE the grid at the bottom */}
        <div className="absolute bottom-0 w-full flex items-end bg-slate-900/80 backdrop-blur-sm border-t border-slate-700" style={{ height: `${100 / gridHeight}%` }}>
           {currentSentence && currentSentence.correct_order.map((correctIndex, i) => {
             const placedWord = placedWords.find(w => currentSentence.correct_order.indexOf(w.index) === i);
             const expectedWord = currentSentence.jumbled_words[correctIndex];
             const gradientColor = COLORS[correctIndex % COLORS.length];
             const hint = getHint(expectedWord);
             
             // Extract base color for border/text from gradient string (simplified mapping)
             // We can just use a generic color or map properly. 
             // Let's use specific border colors based on index.
             const borderColors = [
               'border-blue-500', 'border-green-500', 'border-yellow-500', 
               'border-red-500', 'border-purple-500', 'border-pink-500'
             ];
             const borderColor = borderColors[correctIndex % borderColors.length];
             const textColor = borderColor.replace('border-', 'text-');

             return (
               <div 
                 key={i}
                 className={`h-full flex items-center justify-center border-t-2 border-r border-r-slate-800 ${placedWord ? `bg-gradient-to-b ${gradientColor}` : `bg-slate-800/30 ${borderColor}`}`}
                 style={{ flexGrow: expectedWord.length }}
               >
                 {placedWord ? (
                   <motion.div 
                     initial={{ scale: 0.5, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     className="text-white font-bold text-xs sm:text-sm truncate px-1 drop-shadow-md tracking-wide"
                     style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}
                   >
                     {/* Show text only when placed? Or hide always? User said "only image". But sentence strip needs text to read. */}
                     {/* Let's interpret "text on block is not visible, only image" as a desired state for FALLING blocks? */}
                     {/* Or maybe they meant "Text IS NOT VISIBLE currently, only image is". */}
                     {/* "Yang tidak terlihat adalah teks pada blok. Jadi bloknya hanya menampilkan gambar saja." */}
                     {/* Translation: "What is not visible is the text on the block. So the block only displays the image." */}
                     {/* This sounds like a BUG REPORT: "Text is missing, I only see image." */}
                     {/* My previous fix added text shadow. Did it fail? */}
                     {/* Wait, the user might be saying "I WANT the text to be invisible, only image". */}
                     {/* But "Yang tidak terlihat adalah teks... JADI bloknya hanya menampilkan gambar saja" usually explains the CURRENT state. */}
                     {/* "The text is invisible... SO the block only shows the image." */}
                     {/* If it was a request, it would be "Buat teksnya tidak terlihat" (Make text invisible). */}
                     {/* I will assume it's a bug report: Text is hidden/white-on-white? */}
                     {/* I just added shadows. Let's make sure the text color is distinct. */}
                     
                     {/* Wait, if the user sees "only image", maybe the text is overflow:hidden or color matches bg. */}
                     {/* I used `text-white` on `bg-gradient`. It should be visible. */}
                     {/* Maybe `truncate` is hiding it if width is too small? */}
                     {/* Let's remove truncate for falling block and ensure z-index. */}
                     
                     {/* Re-reading: "Yang ini tulisannya tidak kelihatan, jadi hanya gambar saja." (This one the writing is not visible, so only image). */}
                     {/* This is definitely a bug report. */}
                     
                     {/* Let's force the text to be visible. */}
                     {placedWord.word}
                   </motion.div>
                 ) : (
                   <div className="flex flex-col items-center opacity-70">
                      <span className="text-lg">{hint}</span>
                      {/* <span className={`text-[10px] ${textColor} font-mono`}>{expectedWord.length}</span> */}
                   </div>
                 )}
               </div>
             );
           })}
        </div>

        {/* Grid Lines */}
        {Array.from({ length: gridWidth * gridHeight }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-slate-800/30 w-full h-full" />
        ))}

        {/* Target Zones Visual Guide (Subtle Background Columns) */}
        <div className="absolute bottom-0 w-full h-full flex items-end opacity-10 pointer-events-none">
          {currentSentence && currentSentence.correct_order.map((correctIndex, i) => {
             const borderColors = [
               'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
               'bg-red-500', 'bg-purple-500', 'bg-pink-500'
             ];
            const expectedColor = borderColors[correctIndex % borderColors.length];
            const expectedWord = currentSentence.jumbled_words[correctIndex];
            return (
              <div 
                key={i} 
                className={`h-full border-r border-white/5 flex items-end justify-center pb-4 ${expectedColor}`}
                style={{ flexGrow: expectedWord.length, width: '0' }}
              />
            );
          })}
        </div>

        {/* Falling Block */}
        <AnimatePresence>
        {fallingBlock && (
          <motion.div
            key={fallingBlock.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              left: `${(fallingBlock.x / gridWidth) * 100}%`,
              top: `${(fallingBlock.y / gridHeight) * 100}%`
            }}
            transition={{ 
               // Use linear ease for falling to match game tick, or spring for horizontal
               left: { type: "spring", stiffness: 400, damping: 25 },
               top: { duration: 0.1, ease: "linear" } // Faster, linear drop to match tick
            }}
            className={`absolute flex flex-col items-center justify-center rounded-lg shadow-xl text-white font-bold text-sm bg-gradient-to-br ${fallingBlock.color.replace('bg-', 'from-').replace('-500', '-500 to-gray-600') /* Fallback hack or use new colors */}`}
            style={{
              // Override fallback hack with actual new colors if mapped correctly
              // fallingBlock.color currently holds old 'bg-blue-500' strings.
              // We need to map them to gradients.
              background: fallingBlock.color.startsWith('bg-') 
                ? `linear-gradient(135deg, var(--tw-color-${fallingBlock.color.split('-')[1]}-500), var(--tw-color-${fallingBlock.color.split('-')[1]}-600))`
                : undefined,
              width: `${100 / gridWidth}%`,
              height: `${100 / gridHeight}%`,
              boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), 0 4px 6px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}
          >
            <span className="text-3xl mb-1 drop-shadow-md filter drop-shadow-lg">{getHint(fallingBlock.word)}</span>
            <span className="max-w-full px-1 text-sm text-white font-extrabold tracking-wider z-10 relative text-center leading-tight" style={{ textShadow: '2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}>{fallingBlock.word}</span>
          </motion.div>
        )}
        </AnimatePresence>
      </motion.div>

      {/* Sentence Strip (Completed Preview) */}
      <div className="mt-8 w-full max-w-4xl bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 min-h-[100px] flex items-center justify-center gap-3 flex-wrap shadow-inner">
        {currentSentence.correct_order.map((correctIndex, i) => {
          const placedWord = placedWords.find((w, index) => index === i);
          const expectedWord = currentSentence.jumbled_words[correctIndex];
          const hint = getHint(expectedWord);
          
          const borderColors = [
             'border-blue-500', 'border-green-500', 'border-yellow-500', 
             'border-red-500', 'border-purple-500', 'border-pink-500'
           ];
           const gradientColors = [
            'from-blue-500 to-blue-600', 'from-green-500 to-green-600', 'from-yellow-500 to-yellow-600', 
            'from-red-500 to-red-600', 'from-purple-500 to-purple-600', 'from-pink-500 to-pink-600'
          ];
          const borderColor = borderColors[correctIndex % borderColors.length];
          const gradient = gradientColors[correctIndex % gradientColors.length];
          const textColor = borderColor.replace('border-', 'text-');

          return (
            <motion.div 
              key={i}
              layout
              className={`relative px-4 py-3 rounded-xl text-lg font-bold transition-all min-w-[80px] flex flex-col items-center justify-center ${
                placedWord 
                  ? `bg-gradient-to-br ${gradient} text-white shadow-lg border border-white/20` 
                  : `bg-slate-800/50 ${textColor} border-2 border-dashed ${borderColor} opacity-60`
              }`}
            >
              {placedWord ? (
                <>
                  {hint && <span className="text-xs opacity-80 mb-1 drop-shadow-md">{hint}</span>}
                  <span className="drop-shadow-md font-extrabold tracking-wide" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>{placedWord.word}</span>
                </>
              ) : (
                <>
                  {hint ? <span className="text-xl opacity-80">{hint}</span> : <span className="text-xl opacity-20">?</span>}
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Controls Hint */}
      <div className="mt-6 text-slate-400 text-sm font-medium bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700">
        <span className="hidden md:inline">Use <span className="text-white font-bold">Arrow Keys</span> to move & drop</span>
        <span className="md:hidden">Swipe <span className="text-white font-bold">Left/Right</span> to move, <span className="text-white font-bold">Down</span> to drop</span>
      </div>
    </div>
  );
};

export default Game;