import React from 'react';
import { Track } from '../types';
import { TrackCard } from '../components/features/TrackCard';
import { MOCK_TRACKS } from '../constants';

interface HomeProps {
  currentTrackId?: string;
  isPlaying: boolean;
  onPlayTrack: (track: Track) => void;
}

export const Home: React.FC<HomeProps> = ({ currentTrackId, isPlaying, onPlayTrack }) => {
  return (
    <div className="space-y-8 pb-24">
      {/* Hero Section */}
      <section className="relative h-[300px] rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 to-purple-900 flex items-center px-8 md:px-12 border border-white/10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-bold mb-4 border border-blue-500/30">
            Featured
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Unleash Your <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">AI Creativity</span>
          </h1>
          <p className="text-lg text-zinc-300 mb-6">
            Create, share, and remix professional-quality music with the power of generative AI. 
            No instruments required.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors">
              Start Creating
            </button>
            <button className="px-6 py-3 bg-black/40 backdrop-blur-md text-white border border-white/20 font-bold rounded-full hover:bg-black/60 transition-colors">
              Explore Trending
            </button>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-2xl font-bold flex items-center gap-2">
             <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
             Trending Now
           </h2>
           <button className="text-sm text-zinc-400 hover:text-white">View All</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_TRACKS.map(track => (
            <TrackCard 
              key={track.id} 
              track={track}
              isCurrent={currentTrackId === track.id}
              isPlaying={isPlaying}
              onPlay={() => onPlayTrack(track)}
            />
          ))}
        </div>
      </section>

      {/* Staff Picks Section */}
       <section>
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-2xl font-bold flex items-center gap-2">
             <span className="w-2 h-8 bg-purple-500 rounded-full"></span>
             Staff Picks
           </h2>
           <button className="text-sm text-zinc-400 hover:text-white">View All</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_TRACKS.slice().reverse().map(track => (
            <TrackCard 
              key={`staff-${track.id}`} 
              track={track}
              isCurrent={currentTrackId === track.id}
              isPlaying={isPlaying}
              onPlay={() => onPlayTrack(track)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};