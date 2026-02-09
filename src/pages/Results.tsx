import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/useGameStore';
import { useAuthStore } from '@/store/useAuthStore';
import { supabase } from '@/supabase/client';

const Results: React.FC = () => {
  const { score, currentSentence, isLevelComplete, resetGame, level, nextLevel } = useGameStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const saveSession = async () => {
      if (user && currentSentence && isLevelComplete) {
        try {
          await supabase.from('game_sessions').insert({
            user_id: user.id,
            sentence_id: currentSentence.id,
            score: score,
            completed: true,
            // time_taken: ... // if we track it
            accuracy: 1.0, // Simplification for now
          });
          console.log('Session saved!');
        } catch (error) {
          console.error('Error saving session:', error);
        }
      }
    };

    saveSession();
  }, [user, currentSentence, isLevelComplete, score]);

  const handleNextLevel = () => {
    nextLevel(); // Increment level in store
    navigate('/game'); // Navigate back to game (triggering fetchSentence)
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-4xl font-bold text-primary mb-2">Level {level} Complete!</h1>
        <p className="text-gray-600 mb-8">You successfully constructed the sentence.</p>

        <div className="bg-blue-50 p-6 rounded-lg mb-8">
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">Total Score</p>
          <p className="text-5xl font-bold text-primary">{score}</p>
        </div>

        {currentSentence && (
          <div className="mb-8 text-left">
            <p className="text-sm text-gray-500 mb-1">Completed Sentence:</p>
            <p className="text-lg font-medium text-gray-800 p-4 bg-gray-50 rounded border border-gray-200">
              {currentSentence.original_sentence}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4">
          <button 
            onClick={handleNextLevel}
            className="bg-primary text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-800 transition-colors shadow-md w-full"
          >
            Play Next Level
          </button>
          <Link 
            to="/" 
            onClick={() => resetGame()}
            className="bg-white text-gray-600 border border-gray-300 py-3 px-6 rounded-lg font-bold hover:bg-gray-50 transition-colors block"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Results;
