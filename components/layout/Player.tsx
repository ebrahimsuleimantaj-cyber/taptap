import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle, Maximize2, Heart, ListMusic } from 'lucide-react';
import { Track } from '../../types';

interface PlayerProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const Player: React.FC<PlayerProps> = ({ currentTrack, isPlaying, onPlayPause, onNext, onPrev }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        // Handle the play() promise to prevent "interrupted by pause" errors
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            // Ignore AbortError (interrupted by pause) and NotAllowedError (autoplay policy)
            if (error.name === 'AbortError' || error.name === 'NotAllowedError') {
               // Expected behavior in race conditions or autoplay blocks
            } else {
               console.error("Audio play failed", error);
            }
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
     if(audioRef.current) {
         audioRef.current.volume = volume;
     }
  }, [volume])

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration || 1;
      setProgress((current / duration) * 100);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      const duration = audioRef.current.duration || 1;
      audioRef.current.currentTime = (val / 100) * duration;
      setProgress(val);
    }
  };

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/95 border-t border-zinc-800 h-24 backdrop-blur-lg z-50 px-4 flex items-center justify-between text-white">
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={onNext}
      />

      {/* Progress Bar (Absolute Top) */}
      <div className="absolute top-[-4px] left-0 w-full h-1 group cursor-pointer">
        <div className="w-full h-full bg-zinc-800">
           <div 
             className="h-full bg-gradient-to-r from-blue-500 to-purple-500" 
             style={{ width: `${progress}%` }}
           />
        </div>
        <input 
            type="range" 
            min="0" 
            max="100" 
            value={progress} 
            onChange={handleSeek}
            className="absolute top-[-6px] left-0 w-full h-4 opacity-0 cursor-pointer"
        />
      </div>

      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/4 min-w-[200px]">
        <img 
          src={currentTrack.imageUrl} 
          alt={currentTrack.title} 
          className="w-14 h-14 rounded bg-zinc-800 object-cover shadow-lg"
        />
        <div className="overflow-hidden">
          <h4 className="font-bold text-sm truncate">{currentTrack.title}</h4>
          <p className="text-xs text-zinc-400 truncate hover:underline cursor-pointer">{currentTrack.artist}</p>
        </div>
        <button className="text-zinc-400 hover:text-red-500 transition-colors">
            <Heart size={18} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 flex-1">
        <div className="flex items-center gap-6">
          <button className="text-zinc-400 hover:text-white" title="Shuffle">
            <Shuffle size={18} />
          </button>
          <button onClick={onPrev} className="text-zinc-200 hover:text-white transition-transform active:scale-95">
            <SkipBack size={24} fill="currentColor" />
          </button>
          <button 
            onClick={onPlayPause}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-all shadow-glow"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={onNext} className="text-zinc-200 hover:text-white transition-transform active:scale-95">
            <SkipForward size={24} fill="currentColor" />
          </button>
          <button className="text-zinc-400 hover:text-white" title="Repeat">
            <Repeat size={18} />
          </button>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center justify-end gap-4 w-1/4 min-w-[200px]">
        <button className="text-zinc-400 hover:text-white">
            <ListMusic size={20} />
        </button>
        <div className="flex items-center gap-2 w-32 group">
          <Volume2 size={20} className="text-zinc-400" />
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:scale-125 transition-all"
          />
        </div>
        <button className="text-zinc-400 hover:text-white">
             <Maximize2 size={18} />
        </button>
      </div>
    </div>
  );
};