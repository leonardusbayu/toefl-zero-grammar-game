import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGameStore } from '@/store/useGameStore';

const Home: React.FC = () => {
  const { resetGame } = useGameStore();

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header/Navbar */}
      <header className="bg-white shadow-sm p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">TOEFL Tetris</div>
          <nav className="flex gap-4">
            <Link to="/" className="text-gray-600 hover:text-primary">Home</Link>
            <Link to="/progress" className="text-gray-600 hover:text-primary">Progress</Link>
            <Link to="/practice" className="text-gray-600 hover:text-primary">Practice</Link>
            <Link to="/login" className="text-primary font-medium">Login</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-5xl font-bold text-primary mb-6">
          Master TOEFL Grammar <br /> <span className="text-success">The Fun Way</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl">
          Learn English sentence structure through an addictive Tetris-style puzzle game. 
          Perfect for beginners with zero English knowledge.
        </p>
        
        <div className="flex gap-6">
          <Link 
            to="/game" 
            className="bg-primary text-white px-8 py-4 rounded-lg text-xl font-bold hover:bg-blue-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Start Playing
          </Link>
          <Link 
            to="/register" 
            className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg text-xl font-bold hover:bg-blue-50 transition-colors"
          >
            Sign Up Free
          </Link>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full max-w-5xl">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-4xl mb-4">🧩</div>
            <h3 className="text-xl font-bold mb-2">Visual Learning</h3>
            <p className="text-gray-600">Color-coded blocks help you recognize word patterns instantly.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="text-xl font-bold mb-2">Game Mechanics</h3>
            <p className="text-gray-600">Arrange falling words like Tetris blocks to build sentences.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-bold mb-2">Track Progress</h3>
            <p className="text-gray-600">Earn badges and watch your grammar skills improve over time.</p>
          </div>
        </div>
      </main>
      
      <footer className="bg-gray-800 text-white p-6 text-center">
        <p>&copy; 2026 TOEFL iBT Zero Grammar Game. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
