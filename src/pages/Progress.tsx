import React from 'react';
import { Link } from 'react-router-dom';

const Progress: React.FC = () => {
  // Mock data for now
  const stats = {
    totalGames: 12,
    sentencesMastered: 8,
    averageAccuracy: 92,
    currentStreak: 5
  };

  const achievements = [
    { id: 1, icon: '🌟', title: 'First Steps', description: 'Complete your first sentence', unlocked: true },
    { id: 2, icon: '🔥', title: 'On Fire', description: 'Achieve a 5-game streak', unlocked: true },
    { id: 3, icon: '⚡', title: 'Speed Demon', description: 'Complete a sentence in under 30s', unlocked: false },
    { id: 4, icon: '🎓', title: 'Grammar Pro', description: 'Master 50 sentences', unlocked: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto max-w-4xl">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Your Progress</h1>
          <Link to="/" className="text-primary hover:underline">Back to Home</Link>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-primary mb-1">{stats.totalGames}</div>
            <div className="text-sm text-gray-500">Games Played</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-success mb-1">{stats.sentencesMastered}</div>
            <div className="text-sm text-gray-500">Sentences Mastered</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-warning mb-1">{stats.averageAccuracy}%</div>
            <div className="text-sm text-gray-500">Average Accuracy</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-red-500 mb-1">{stats.currentStreak} 🔥</div>
            <div className="text-sm text-gray-500">Current Streak</div>
          </div>
        </div>

        {/* Achievements Section */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id} 
              className={`p-6 rounded-xl border flex items-center gap-4 ${
                achievement.unlocked 
                  ? 'bg-white border-green-200 shadow-sm' 
                  : 'bg-gray-100 border-gray-200 opacity-70'
              }`}
            >
              <div className={`text-4xl ${!achievement.unlocked && 'grayscale'}`}>
                {achievement.icon}
              </div>
              <div>
                <h3 className={`font-bold ${achievement.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-500">{achievement.description}</p>
              </div>
              {achievement.unlocked && (
                <div className="ml-auto text-green-500 font-bold text-sm bg-green-50 px-3 py-1 rounded-full">
                  Unlocked
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;
