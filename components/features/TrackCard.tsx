import React from 'react';
import { Play, Pause, MoreHorizontal, Heart } from 'lucide-react';
import { Track } from '../../types';

interface TrackCardProps {
  track: Track;
  isPlaying: boolean;
  isCurrent: boolean;
  onPlay: () => void;
}

export const TrackCard: React.FC<TrackCardProps> = ({ track, isPlaying, isCurrent, onPlay }) => {
  return (
    <div className="group relative bg-surface hover:bg-surfaceHighlight rounded-lg p-4 transition-all duration-200">
      {/* Image Container */}
      <div className="relative aspect-square mb-4 overflow-hidden rounded-md bg-zinc-800">
        <img 
          src={track.imageUrl} 
          alt={track.title} 
          className={`w-full h-full object-cover transition-transform duration-500 ${isCurrent && isPlaying ? 'scale-105' : 'group-hover:scale-105'}`}
          loading="lazy"
        />
        {/* Play Overlay */}
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200 ${isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <button 
            onClick={(e) => { e.stopPropagation(); onPlay(); }}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform shadow-lg"
          >
            {isCurrent && isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className={`font-bold truncate ${isCurrent ? 'text-blue-400' : 'text-white'}`}>{track.title}</h3>
        <p className="text-sm text-zinc-400 truncate hover:underline cursor-pointer">{track.artist}</p>
      </div>

      {/* Footer Meta */}
      <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
        <span>{track.likes} likes</span>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
           <button className="hover:text-red-500"><Heart size={16} /></button>
           <button className="hover:text-white"><MoreHorizontal size={16} /></button>
        </div>
      </div>
      
      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-1">
        {track.tags.slice(0, 2).map(tag => (
          <span key={tag} className="px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] text-zinc-400 border border-zinc-700">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};