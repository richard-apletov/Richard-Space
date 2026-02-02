
import React from 'react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onHome: () => void;
  onDisconnect: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onHome, onDisconnect }) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div 
            onClick={onHome}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-500 transition-colors">
              <i className="fa-solid fa-rocket text-white text-xl"></i>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent uppercase tracking-tighter">
              RICHARD SPACE
            </h1>
          </div>
        </div>

        <div className="flex-grow flex justify-center px-4 max-w-2xl">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search games..."
              className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 px-5 pl-12 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-slate-200"
              onChange={(e) => onSearch(e.target.value)}
            />
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"></i>
          </div>
        </div>

        <button 
          onClick={onDisconnect}
          className="bg-slate-800 hover:bg-red-900/40 text-slate-400 hover:text-red-400 px-4 py-2 rounded-xl border border-slate-700 hover:border-red-500/50 transition-all flex items-center gap-2 font-bold text-sm"
        >
          <i className="fa-solid fa-power-off"></i>
          DISCONNECT
        </button>
      </div>
    </header>
  );
};

export default Header;
