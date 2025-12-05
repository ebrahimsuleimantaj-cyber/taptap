import React from 'react';
import { Music2, PlayCircle, Sparkles, Users, Mic2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface LandingProps {
  onLogin: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-rose-500/30">
      {/* Header */}
      <nav className="fixed w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
            <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-orange-600 rounded-lg flex items-center justify-center transform rotate-3">
              <Music2 size={18} className="text-white" />
            </div>
            <span>Taptap</span>
          </div>
          <div className="flex gap-4">
             <button onClick={onLogin} className="text-sm font-medium hover:text-white text-zinc-400">Log in</button>
             <Button onClick={onLogin} size="sm" className="bg-white text-black hover:bg-zinc-200">Sign Up</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-rose-600/20 rounded-full blur-[120px] -z-10"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-xs font-medium text-rose-400 mb-6 animate-pulse">
            <Sparkles size={12} />
            <span>Now with Gemini 2.5 AI Models</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Make music <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">in seconds.</span>
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Taptap is the most advanced AI music generation platform. 
            Describe your sound, and watch as we generate lyrics, composition, and vocals instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button onClick={onLogin} size="lg" className="rounded-full bg-white text-black text-lg px-10 py-6">
               Start Creating for Free
             </Button>
             <Button onClick={onLogin} variant="outline" size="lg" className="rounded-full border-zinc-700 text-lg px-10 py-6">
               <PlayCircle className="mr-2 h-5 w-5" /> Listen to Demos
             </Button>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-zinc-950/50">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
               <div className="space-y-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center text-rose-400 border border-zinc-800">
                     <Mic2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Vocals & Lyrics</h3>
                  <p className="text-zinc-400">Generate coherent lyrics and realistic vocals in multiple languages and styles.</p>
               </div>
               <div className="space-y-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center text-blue-400 border border-zinc-800">
                     <Music2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Full Composition</h3>
                  <p className="text-zinc-400">From melody to harmony, bass to drums. Get fully produced tracks instantly.</p>
               </div>
               <div className="space-y-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center text-green-400 border border-zinc-800">
                     <Users size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Remix & Share</h3>
                  <p className="text-zinc-400">Extend tracks, remix your favorites, and share with a community of creators.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-900 text-center text-zinc-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Taptap Music Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};