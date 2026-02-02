
import React, { useState } from 'react';

interface LoginProps {
  onAuthorized: () => void;
}

const Login: React.FC<LoginProps> = ({ onAuthorized }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '142536') {
      onAuthorized();
    } else {
      setError('Incorrect password');
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 500);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className={`w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative z-10 transition-all duration-300 ${isAnimating ? 'translate-x-2 ring-2 ring-red-500/50' : ''}`}>
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-600 p-4 rounded-2xl shadow-lg shadow-indigo-600/20 mb-4">
            <i className="fa-solid fa-rocket text-white text-3xl"></i>
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent uppercase tracking-tighter">
            RICHARD SPACE
          </h1>
          <p className="text-slate-500 text-sm mt-2">Enter the access code to proceed</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                }}
                placeholder="Access Code"
                className={`w-full bg-slate-800 border ${error ? 'border-red-500/50' : 'border-slate-700'} rounded-xl py-3 px-5 pl-12 focus:outline-none focus:border-indigo-500 transition-all text-white placeholder:text-slate-600`}
                autoFocus
              />
              <i className="fa-solid fa-lock absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"></i>
            </div>
            {error && (
              <p className="text-red-400 text-xs font-semibold ml-1 animate-in slide-in-from-top-1 duration-200">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
          >
            UNLOCK ACCESS
          </button>
        </form>

        <div className="mt-8 text-center">
            <p className="text-slate-600 text-xs uppercase tracking-widest font-bold">Encrypted Connection</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
