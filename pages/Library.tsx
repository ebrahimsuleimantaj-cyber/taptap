import React from 'react';
import { Track } from '../types';
import { Play, Pause, Clock, Calendar, Heart } from 'lucide-react';

interface LibraryProps {
  tracks: Track[];
  currentTrackId?: string;
  isPlaying: boolean;
  onPlayTrack: (track: Track) => void;
}

export const Library: React.FC<LibraryProps> = ({ tracks, currentTrackId, isPlaying, onPlayTrack }) => {
  const myTracks = tracks.filter(t => t.artist === 'You' || t.artist === 'You (AI)');
  
  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-end justify-between border-b border-zinc-800 pb-6">
        <div>
           <h1 className="text-3xl font-bold">Your Library</h1>
           <p className="text-zinc-400 mt-2">Manage your generated tracks and playlists.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white text-black text-sm font-bold rounded-full">Tracks</button>
            <button className="px-4 py-2 bg-zinc-800 text-zinc-300 text-sm font-bold rounded-full hover:bg-zinc-700">Playlists</button>
            <button className="px-4 py-2 bg-zinc-800 text-zinc-300 text-sm font-bold rounded-full hover:bg-zinc-700">Likes</button>
        </div>
      </div>

      {myTracks.length === 0 ? (
        <div className="py-20 text-center bg-zinc-900/50 rounded-xl border border-dashed border-zinc-800">
           <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-500">
             <Calendar size={32} />
           </div>
           <h3 className="text-xl font-bold text-white mb-2">No tracks yet</h3>
           <p className="text-zinc-400">Go to the Create tab to generate your first AI masterpiece.</p>
        </div>
      ) : (
        <div className="bg-surface rounded-xl border border-zinc-800 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-zinc-900 text-zinc-400 text-xs uppercase font-medium">
              <tr>
                <th className="px-6 py-4">Track</th>
                <th className="px-6 py-4 hidden md:table-cell">Tags</th>
                <th className="px-6 py-4 hidden sm:table-cell">Date</th>
                <th className="px-6 py-4 text-right">Duration</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {myTracks.map(track => {
                 const isCurrent = currentTrackId === track.id;
                 return (
                  <tr key={track.id} className="hover:bg-zinc-800/50 group transition-colors">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded bg-zinc-700 overflow-hidden flex-shrink-0">
                           <img src={track.imageUrl} className="w-full h-full object-cover" />
                           <div className={`absolute inset-0 bg-black/40 flex items-center justify-center ${isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                              <button onClick={() => onPlayTrack(track)}>
                                {isCurrent && isPlaying ? <Pause size={20} className="text-white" /> : <Play size={20} className="text-white" />}
                              </button>
                           </div>
                        </div>
                        <div>
                           <div className={`font-medium ${isCurrent ? 'text-rose-400' : 'text-white'}`}>{track.title}</div>
                           <div className="text-xs text-zinc-500">{track.artist}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3 hidden md:table-cell">
                      <div className="flex gap-1 flex-wrap">
                        {track.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="px-2 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-[10px] text-zinc-400">{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-3 hidden sm:table-cell text-sm text-zinc-400">
                       {track.createdAt}
                    </td>
                    <td className="px-6 py-3 text-right text-sm text-zinc-400 font-mono">
                       {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}
                    </td>
                    <td className="px-6 py-3 text-right">
                       <button className="text-zinc-500 hover:text-rose-500 transition-colors">
                          <Heart size={16} />
                       </button>
                    </td>
                  </tr>
                 );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};