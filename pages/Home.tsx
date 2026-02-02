import React, { useMemo } from 'react';
import GameCard from '../components/GameCard';
import { Game } from '../types';
import { GAMES } from '../constants';

interface HomeProps {
  onGameSelect: (game: Game) => void;
  searchQuery: string;
}

const Home: React.FC<HomeProps> = ({ onGameSelect, searchQuery }) => {
  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      return game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             game.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
             game.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    });
  }, [searchQuery]);

  const featuredGame = GAMES.find(g => g.id === 'minecraft-1-12-2') || GAMES[0];

  return (
    <div className="px-4 sm:px-8 pb-12">
      {/* Hero Section */}
      {!searchQuery && (
        <section className="mt-8 mb-12 rounded-2xl overflow-hidden relative h-[300px] sm:h-[450px] shadow-2xl border border-white/5">
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover brightness-[0.4]"
            alt="Hero Banner"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/60 to-transparent flex flex-col justify-center p-8 sm:p-12">
            <div className="flex items-center gap-2 mb-4 animate-pulse">
                <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-tighter">Live</span>
                <span className="text-indigo-400 font-bold tracking-widest uppercase text-sm">Most Popular Choice</span>
            </div>
            <h2 className="text-4xl sm:text-7xl font-black text-white mb-4 tracking-tighter uppercase italic">
              {featuredGame.title}
            </h2>
            <p className="max-w-md text-slate-300 mb-8 text-lg leading-relaxed font-medium">
              Join millions of players in the ultimate unblocked sandbox experience. Build, explore, and survive in the cosmos.
            </p>
            <div className="flex gap-4">
              <button 
                  onClick={() => onGameSelect(featuredGame)}
                  className="w-fit bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-2xl shadow-indigo-600/40 transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
              >
                PLAY NOW <i className="fa-solid fa-play text-sm"></i>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Grid Header */}
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-3 uppercase">
          <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div>
          {searchQuery ? `Search Results for "${searchQuery}"` : "Global Game Library"}
        </h3>
        {!searchQuery && (
          <div className="hidden sm:flex gap-2 text-slate-500 font-bold text-xs uppercase">
            <span>{GAMES.length} TITLES ONLINE</span>
          </div>
        )}
      </div>

      {/* Game Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {filteredGames.length > 0 ? (
          filteredGames.map(game => (
            <GameCard key={game.id} game={game} onClick={onGameSelect} />
          ))
        ) : (
          <div className="col-span-full py-32 text-center bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
            <i className="fa-solid fa-rocket-launch text-6xl text-slate-700 mb-6 animate-bounce"></i>
            <h3 className="text-3xl font-black text-slate-500 mb-2 italic">ZERO SIGNALS FOUND</h3>
            <p className="text-slate-600 font-medium">Deep space scan returned no matches. Try a different frequency.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
