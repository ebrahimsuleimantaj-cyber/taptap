import React, { useState } from 'react';
import { Wand2, Music, Type, Layers, Disc, Settings2, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SUGGESTED_TAGS, DEMO_AUDIO_URL } from '../constants';
import { generateSongMetadata, generateAlbumArt } from '../services/geminiService';
import { Track } from '../types';

interface CreateProps {
  onTrackCreated: (track: Track) => void;
}

export const Create: React.FC<CreateProps> = ({ onTrackCreated }) => {
  const [prompt, setPrompt] = useState('');
  const [lyricsMode, setLyricsMode] = useState<'auto' | 'custom' | 'instrumental'>('auto');
  const [customLyrics, setCustomLyrics] = useState('');
  const [duration, setDuration] = useState<'30s' | '60s' | '120s'>('30s');
  const [model, setModel] = useState<'v1' | 'v2'>('v2');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState<string>(''); // For progress feedback
  const [progress, setProgress] = useState(0);

  const handleCreate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setProgress(0);

    try {
      // 1. Generate Metadata
      setGenerationStep('Writing lyrics & composition...');
      setProgress(10);
      const metadata = await generateSongMetadata(prompt, lyricsMode, customLyrics);
      setProgress(40);
      
      // 2. Generate Art
      setGenerationStep('Designing album artwork...');
      const artUrl = await generateAlbumArt(prompt);
      setProgress(70);

      // 3. Simulate Audio Generation (Delay)
      setGenerationStep('Synthesizing high-fidelity audio...');
      await new Promise(resolve => setTimeout(resolve, 2500));
      setProgress(100);

      const newTrack: Track = {
        id: `gen-${Date.now()}`,
        title: metadata.title,
        artist: 'You',
        description: metadata.description,
        lyrics: metadata.lyrics,
        imageUrl: artUrl,
        audioUrl: DEMO_AUDIO_URL, // Placeholder
        duration: duration === '30s' ? 32 : duration === '60s' ? 64 : 128,
        tags: metadata.tags,
        createdAt: 'Just now',
        plays: 0,
        likes: 0,
        model: model === 'v2' ? 'v2-pro' : 'v1.5'
      };

      onTrackCreated(newTrack);
      setPrompt('');
      setCustomLyrics('');
      setGenerationStep('');
    } catch (error) {
      console.error(error);
      alert('Generation failed. Please check your API Key.');
    } finally {
      setIsGenerating(false);
      setProgress(0);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-32">
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
        <div className="p-3 bg-gradient-to-br from-rose-500 to-orange-600 rounded-xl w-fit">
           <Wand2 className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Create Music</h1>
          <p className="text-zinc-400">Describe your song and let Taptap AI handle the rest.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Controls */}
        <div className="lg:col-span-8 space-y-6">
          {/* Prompt Input */}
          <div className="bg-surface p-6 rounded-xl border border-zinc-800 shadow-sm">
            <div className="flex justify-between mb-2">
                <label className="block text-sm font-medium text-zinc-300">
                Prompt
                </label>
                <span className="text-xs text-zinc-500">{prompt.length}/500</span>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A cyberpunk synthwave track with heavy bass and neon atmosphere, female vocals..."
              className="w-full h-32 bg-black border border-zinc-700 rounded-lg p-4 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none transition-all text-lg"
            />
            
            {/* Tag Suggestions */}
            <div className="mt-4">
              <p className="text-xs text-zinc-500 mb-2 font-medium uppercase tracking-wider">Inspiration</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_TAGS.slice(0, 10).map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setPrompt(prev => prev ? `${prev}, ${tag}` : tag)}
                    className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-md text-xs text-zinc-300 transition-colors border border-zinc-700"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Advanced Settings */}
          <div className="grid md:grid-cols-2 gap-6">
             {/* Lyrics Settings */}
             <div className="bg-surface p-6 rounded-xl border border-zinc-800">
                <div className="flex items-center gap-2 mb-4 text-zinc-300">
                   <Type size={18} />
                   <h3 className="font-bold text-sm">Lyrics</h3>
                </div>
                <div className="flex rounded-lg bg-black p-1 border border-zinc-700">
                   {['auto', 'instrumental', 'custom'].map((m) => (
                      <button
                        key={m}
                        onClick={() => setLyricsMode(m as any)}
                        className={`flex-1 py-2 text-xs font-medium rounded capitalize transition-all ${lyricsMode === m ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
                      >
                        {m}
                      </button>
                   ))}
                </div>
                {lyricsMode === 'custom' && (
                    <textarea
                        value={customLyrics}
                        onChange={(e) => setCustomLyrics(e.target.value)}
                        placeholder="Enter your lyrics here..."
                        className="w-full h-32 mt-4 bg-black border border-zinc-700 rounded-lg p-3 text-xs text-white focus:ring-1 focus:ring-rose-500 resize-none"
                    />
                )}
             </div>

             {/* Config Settings */}
             <div className="bg-surface p-6 rounded-xl border border-zinc-800 space-y-6">
                <div className="flex items-center gap-2 mb-4 text-zinc-300">
                   <Settings2 size={18} />
                   <h3 className="font-bold text-sm">Configuration</h3>
                </div>
                
                {/* Duration */}
                <div>
                    <label className="text-xs text-zinc-500 mb-2 block">Duration</label>
                    <div className="flex gap-2">
                        {['30s', '60s', '120s'].map(d => (
                            <button
                                key={d}
                                onClick={() => setDuration(d as any)}
                                className={`px-4 py-2 rounded border text-xs font-medium transition-colors ${duration === d ? 'border-rose-500 text-rose-400 bg-rose-500/10' : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'}`}
                            >
                                {d}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Model */}
                <div>
                    <label className="text-xs text-zinc-500 mb-2 block">Model Version</label>
                    <div className="flex gap-2">
                         <button onClick={() => setModel('v1')} className={`px-4 py-2 rounded border text-xs font-medium ${model === 'v1' ? 'border-rose-500 text-rose-400' : 'border-zinc-700 text-zinc-400'}`}>v1.0 (Fast)</button>
                         <button onClick={() => setModel('v2')} className={`px-4 py-2 rounded border text-xs font-medium ${model === 'v2' ? 'border-rose-500 text-rose-400 bg-rose-500/10' : 'border-zinc-700 text-zinc-400'}`}>v2.0 (High Quality)</button>
                    </div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Preview / Action */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-surfaceHighlight/50 backdrop-blur-xl p-6 rounded-xl border border-zinc-700/50 sticky top-6">
              
              {/* Preview Box */}
              <div className="w-full aspect-square bg-black rounded-lg mb-6 border border-zinc-700 flex items-center justify-center relative overflow-hidden group shadow-2xl">
                 {isGenerating ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10 px-6 text-center">
                        <div className="w-16 h-16 relative mb-4">
                             <div className="absolute inset-0 rounded-full border-4 border-zinc-800"></div>
                             <div className="absolute inset-0 rounded-full border-4 border-rose-500 border-t-transparent animate-spin"></div>
                        </div>
                        <h3 className="text-white font-bold mb-1 animate-pulse">{generationStep}</h3>
                        <div className="w-full bg-zinc-800 h-1 mt-4 rounded-full overflow-hidden">
                             <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>
                 ) : (
                    <div className="text-center">
                        <Disc size={64} className="text-zinc-800 mx-auto mb-2" />
                        <p className="text-zinc-600 text-sm">Preview</p>
                    </div>
                 )}
              </div>

              <div className="space-y-4">
                 <div className="flex justify-between text-sm text-zinc-400 border-b border-zinc-700 pb-4">
                    <span>Generation Cost</span>
                    <span className="text-white font-medium">10 Credits</span>
                 </div>
                 
                 <Button 
                   onClick={handleCreate} 
                   disabled={!prompt || isGenerating}
                   className="w-full h-14 text-lg font-bold shadow-xl shadow-rose-900/20 bg-gradient-to-r from-rose-600 to-orange-600 border-none hover:brightness-110 text-white relative overflow-hidden group"
                 >
                   <span className="relative z-10 flex items-center justify-center gap-2">
                       {isGenerating ? 'Processing...' : <> <Wand2 size={20} /> Create Track </>}
                   </span>
                 </Button>
                 
                 <p className="text-[10px] text-zinc-500 text-center leading-relaxed">
                   Taptap v2.0.Generated content is owned by you under the Pro plan. 
                   <br/>Free tier generations are public.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};