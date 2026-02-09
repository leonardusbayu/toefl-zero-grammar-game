import React from 'react';
import { Link } from 'react-router-dom';

const Practice: React.FC = () => {
  const categories = [
    { id: 'beginner', title: 'Beginner Basics', count: 15, color: 'bg-green-500' },
    { id: 'intermediate', title: 'Intermediate Structures', count: 24, color: 'bg-blue-500' },
    { id: 'advanced', title: 'Advanced Grammar', count: 12, color: 'bg-purple-500' },
    { id: 'custom', title: 'My Weaknesses', count: 5, color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto max-w-4xl">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Practice Library</h1>
          <Link to="/" className="text-primary hover:underline">Back to Home</Link>
        </header>

        <p className="text-gray-600 mb-8 text-lg">
          Choose a category to practice specific sentence structures and improve your weak areas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={`/game?category=${category.id}`}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className={`h-3 ${category.color}`} />
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">
                    {category.count} Sentences
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-4">
                  Master key grammar points found in TOEFL iBT 2026 reading and listening sections.
                </p>
                <div className="text-primary font-medium text-sm flex items-center">
                  Start Practice →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Practice;
