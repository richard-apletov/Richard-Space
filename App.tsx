
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import GameView from './pages/GameView';
import Login from './components/Login';
import { Game } from './types';

const App: React.FC = () => {
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Check if already authorized in this session
  useEffect(() => {
    const authStatus = sessionStorage.getItem('richard_space_auth');
    if (authStatus === 'true') {
      setIsAuthorized(true);
    }
  }, []);

  const handleAuthorize = () => {
    setIsAuthorized(true);
    sessionStorage.setItem('richard_space_auth', 'true');
  };

  const handleDisconnect = () => {
    setIsAuthorized(false);
    sessionStorage.removeItem('richard_space_auth');
    setSelectedGame(null);
    setSearchQuery('');
  };

  const handleGameSelect = (game: Game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setSelectedGame(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (selectedGame) setSelectedGame(null);
  };

  if (!isAuthorized) {
    return <Login onAuthorized={handleAuthorize} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col animate-in fade-in duration-700">
      <Header 
        onSearch={handleSearch} 
        onHome={handleBackToHome} 
        onDisconnect={handleDisconnect}
      />
      
      <main className="flex-grow max-w-7xl mx-auto w-full">
        {selectedGame ? (
          <GameView game={selectedGame} onBack={handleBackToHome} />
        ) : (
          <Home onGameSelect={handleGameSelect} searchQuery={searchQuery} />
        )}
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-8 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
                <div className="bg-indigo-600 p-1.5 rounded-lg">
                    <i className="fa-solid fa-rocket text-white text-lg"></i>
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    RICHARD SPACE
                </h3>
            </div>
            <p className="text-slate-500 max-w-sm mb-6">
              The ultimate destination for unblocked browser gaming in the cosmos. High performance, premium UI, and a curated library of the world's most popular games.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <i className="fa-brands fa-discord"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <i className="fa-brands fa-github"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Support</h4>
            <ul className="text-slate-500 space-y-2 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact Support</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Request a Game</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">DMCA</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="text-slate-500 space-y-2 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-600 text-xs">
          <p>© 2024 Richard Space. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Status: Operational</span>
            <span>Version: 2.1.0-stable</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
