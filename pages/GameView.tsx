import React, { useState, useEffect } from 'react';
import { Game } from '../types';

interface GameViewProps {
  game: Game;
  onBack: () => void;
}

const GameView: React.FC<GameViewProps> = ({ game, onBack }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFullScreen = () => {
    const elem = document.getElementById('game-container');
    if (!elem) return;

    if (!document.fullscreenElement) {
      elem.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setIsFullScreen(true);
    } else {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  return (
    <div className="px-4 sm:px-8 py-8 animate-in fade-in duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors font-semibold group"
      >
        <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        BACK TO CATALOG
      </button>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Main Game Area */}
        <div 
          id="game-container"
          className="relative w-full aspect-video bg-black rounded-2xl shadow-2xl overflow-hidden border border-slate-700"
        >
          {game.isCustomHtml ? (
            <iframe
              title={game.title}
              srcDoc={game.htmlContent}
              className="w-full h-full border-none"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-forms allow-pointer-lock"
            />
          ) : (
            <iframe
              title={game.title}
              src={game.url}
              className="w-full h-full border-none"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-forms allow-pointer-lock"
            />
          )}
          
          <button 
            onClick={toggleFullScreen}
            className="absolute bottom-4 right-4 bg-slate-900/60 hover:bg-indigo-600 text-white p-3 rounded-full backdrop-blur-md transition-all shadow-lg border border-white/10"
            title="Full Screen"
          >
            <i className={`fa-solid ${isFullScreen ? 'fa-compress' : 'fa-expand'}`}></i>
          </button>
        </div>

        <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
            <div>
              <h2 className="text-3xl font-black text-white mb-2">{game.title}</h2>
              <div className="flex gap-2">
                {game.tags.map(tag => (
                  <span key={tag} className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="prose prose-invert max-w-none">
            <h3 className="text-xl font-bold text-slate-200 mb-3">Description</h3>
            <p className="text-slate-400 leading-relaxed">
              {game.description}
            </p>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
                <h4 className="font-bold text-indigo-400 mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-keyboard"></i> Controls
                </h4>
                <ul className="text-sm text-slate-400 space-y-2">
                  <li className="flex justify-between"><span>Movement</span> <span className="text-slate-200 font-mono">WASD / Arrows</span></li>
                  <li className="flex justify-between"><span>Action</span> <span className="text-slate-200 font-mono">Space / Click</span></li>
                  <li className="flex justify-between"><span>Menu</span> <span className="text-slate-200 font-mono">ESC</span></li>
                </ul>
              </div>
              <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
                <h4 className="font-bold text-cyan-400 mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-circle-info"></i> Game Info
                </h4>
                <ul className="text-sm text-slate-400 space-y-2">
                  <li className="flex justify-between"><span>Difficulty</span> <span className="text-slate-200">Medium</span></li>
                  <li className="flex justify-between"><span>Type</span> <span className="text-slate-200">Browser/HTML5</span></li>
                  <li className="flex justify-between"><span>Multiplayer</span> <span className="text-slate-200">Yes</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameView;
