import React from 'react';
import { User, Settings, Share2, Edit2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Profile: React.FC = () => {
  return (
    <div className="pb-24">
       {/* Banner */}
       <div className="h-60 bg-gradient-to-r from-zinc-800 to-zinc-900 relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="absolute bottom-6 right-6">
             <Button variant="secondary" size="sm" className="gap-2 bg-black/50 backdrop-blur text-xs">
                <Share2 size={14} /> Share Profile
             </Button>
          </div>
       </div>

       {/* Info */}
       <div className="px-8 -mt-16 flex flex-col md:flex-row items-end md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-end gap-6">
             <div className="w-32 h-32 rounded-full border-4 border-black bg-zinc-800 overflow-hidden">
                <img src="https://picsum.photos/seed/user/400/400" className="w-full h-full object-cover" />
             </div>
             <div className="mb-4">
                <h1 className="text-3xl font-bold">Demo User</h1>
                <p className="text-zinc-400">@demouser • Joined March 2024</p>
             </div>
          </div>
          <div className="mb-6 flex gap-3">
             <Button variant="outline" className="gap-2">
                <Edit2 size={16} /> Edit Profile
             </Button>
             <Button variant="outline">
                <Settings size={16} />
             </Button>
          </div>
       </div>

       {/* Stats */}
       <div className="mt-12 px-8 border-b border-zinc-800 pb-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
              <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800 text-center">
                 <div className="text-2xl font-bold text-white">12</div>
                 <div className="text-xs text-zinc-500 uppercase font-medium">Tracks</div>
              </div>
              <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800 text-center">
                 <div className="text-2xl font-bold text-white">450</div>
                 <div className="text-xs text-zinc-500 uppercase font-medium">Followers</div>
              </div>
              <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800 text-center">
                 <div className="text-2xl font-bold text-white">128</div>
                 <div className="text-xs text-zinc-500 uppercase font-medium">Following</div>
              </div>
              <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800 text-center">
                 <div className="text-2xl font-bold text-white">1.2k</div>
                 <div className="text-xs text-zinc-500 uppercase font-medium">Likes</div>
              </div>
           </div>
       </div>

       {/* Content Tabs */}
       <div className="px-8 mt-8">
          <div className="flex gap-6 border-b border-zinc-800 text-sm font-medium text-zinc-400">
             <button className="pb-3 border-b-2 border-rose-500 text-white">Top Tracks</button>
             <button className="pb-3 hover:text-white transition-colors">Recent Activity</button>
             <button className="pb-3 hover:text-white transition-colors">Playlists</button>
             <button className="pb-3 hover:text-white transition-colors">About</button>
          </div>
          
          <div className="py-12 text-center text-zinc-500">
             <p>Activity feed coming soon...</p>
          </div>
       </div>
    </div>
  );
};