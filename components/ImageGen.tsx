
import React, { useState } from 'react';
import { generateBlueImage } from '../services/geminiService';
import { GeneratedImage } from '../types';

const ImageGen: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const url = await generateBlueImage(prompt);
      setImages(prev => [{ url, prompt, timestamp: new Date() }, ...prev]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
          Blue Dream Weaver
        </h2>
        <p className="text-slate-400 text-lg">
          Generate stunning images in every shade of blue imaginable.
        </p>
        
        <div className="relative mt-8 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
          <div className="relative flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A futuristic city submerged in neon blue water..."
              className="flex-1 bg-slate-900 border border-blue-900/50 rounded-xl px-6 py-4 text-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-600"
            />
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-8 py-4 rounded-xl font-bold text-white transition-all shadow-xl shadow-blue-600/20"
            >
              {isGenerating ? 'Dreaming...' : 'Generate'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isGenerating && (
          <div className="aspect-square bg-slate-800/50 border-2 border-dashed border-blue-800/50 rounded-2xl flex flex-col items-center justify-center animate-pulse">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-blue-400 font-medium">Brewing Blue...</p>
          </div>
        )}
        
        {images.map((img, i) => (
          <div key={i} className="group relative aspect-square bg-slate-800 rounded-2xl overflow-hidden border border-blue-900/30 hover:border-blue-500/50 transition-all duration-500">
            <img 
              src={img.url} 
              alt={img.prompt} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
              <p className="text-xs text-blue-300 font-medium line-clamp-2">{img.prompt}</p>
            </div>
          </div>
        ))}

        {images.length === 0 && !isGenerating && (
          <div className="lg:col-span-3 py-20 text-center">
            <div className="text-6xl mb-4 opacity-20">🎨</div>
            <p className="text-slate-500">Your gallery is empty. Start generating!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGen;
