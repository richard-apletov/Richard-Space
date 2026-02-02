
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Game } from '../types';

interface AIArtGeneratorProps {
  game: Game;
}

const AIArtGenerator: React.FC<AIArtGeneratorProps> = ({ game }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Contacting the AI oracle...",
    "Scanning game lore...",
    "Synthesizing high-res pixels...",
    "Applying horror shaders...",
    "Polishing the final aesthetic..."
  ];

  const generateArt = async () => {
    setIsGenerating(true);
    setError(null);
    setLoadingStep(0);

    const interval = setInterval(() => {
      setLoadingStep(prev => (prev + 1) % loadingMessages.length);
    }, 2000);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `Highly detailed 2K game poster for ${game.title}: ${game.aiPrompt}. Professional digital art, cinematic lighting, dramatic atmosphere.` }]
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      let imageFound = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          imageFound = true;
          break;
        }
      }

      if (!imageFound) {
        throw new Error("No image was returned by the AI.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate art. Make sure your project is configured correctly.");
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-slate-900/40 p-6 rounded-2xl border border-indigo-500/20 mt-8">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-widest text-sm">
            <i className="fa-solid fa-wand-magic-sparkles"></i>
            AI Art Lab
          </div>
          <h3 className="text-2xl font-black text-white">Generate Premium Poster</h3>
          <p className="text-slate-400 text-sm">
            Use the Richard Space AI engine to create a custom, high-fidelity poster for <strong>{game.title}</strong> based on its iconic style.
          </p>
          <button
            onClick={generateArt}
            disabled={isGenerating}
            className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg ${
              isGenerating 
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20 active:scale-95'
            }`}
          >
            {isGenerating ? (
              <>
                <i className="fa-solid fa-circle-notch fa-spin"></i>
                GENERATING...
              </>
            ) : (
              <>
                <i className="fa-solid fa-image"></i>
                GENERATE CUSTOM ART
              </>
            )}
          </button>
          {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
        </div>

        <div className="w-full md:w-[250px] aspect-square bg-slate-800 rounded-xl overflow-hidden border border-slate-700 flex items-center justify-center relative group">
          {generatedImage ? (
            <img src={generatedImage} alt="AI Generated Art" className="w-full h-full object-cover animate-in zoom-in-95 duration-700" />
          ) : isGenerating ? (
            <div className="text-center p-4">
              <div className="relative mb-4">
                 <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fa-solid fa-brain text-indigo-400 text-sm animate-pulse"></i>
                 </div>
              </div>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest animate-pulse">
                {loadingMessages[loadingStep]}
              </p>
            </div>
          ) : (
            <div className="text-center opacity-30 group-hover:opacity-50 transition-opacity">
              <i className="fa-solid fa-sparkles text-4xl mb-2"></i>
              <p className="text-xs font-bold uppercase tracking-tighter">Your Art Here</p>
            </div>
          )}
          
          {generatedImage && (
            <a 
              href={generatedImage} 
              download={`${game.id}-ai-poster.png`}
              className="absolute bottom-2 right-2 bg-slate-900/80 p-2 rounded-lg text-white hover:bg-indigo-600 transition-colors shadow-lg border border-white/10 opacity-0 group-hover:opacity-100"
            >
              <i className="fa-solid fa-download"></i>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIArtGenerator;
