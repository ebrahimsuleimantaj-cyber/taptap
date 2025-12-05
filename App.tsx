import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Player } from './components/layout/Player';
import { Home } from './pages/Home';
import { Create } from './pages/Create';
import { Landing } from './pages/Landing';
import { Library } from './pages/Library';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { PageView, Track } from './types';
import { MOCK_TRACKS } from './constants';
import { Search, Bell, User as UserIcon, LogOut } from 'lucide-react';

const App = () => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<PageView>('landing');
  
  // App State
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tracks, setTracks] = useState<Track[]>([]);

  // Init Data from LocalStorage + Mock
  useEffect(() => {
    const savedTracks = localStorage.getItem('taptap_tracks');
    if (savedTracks) {
      setTracks([...JSON.parse(savedTracks), ...MOCK_TRACKS]);
    } else {
      setTracks(MOCK_TRACKS);
    }
  }, []);

  // Responsive Sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Persist new tracks
  useEffect(() => {
     if (tracks.length > MOCK_TRACKS.length) {
        const generatedOnly = tracks.filter(t => t.id.startsWith('gen-'));
        localStorage.setItem('taptap_tracks', JSON.stringify(generatedOnly));
     }
  }, [tracks]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('landing');
    setCurrentTrack(null);
    setIsPlaying(false);
  };

  const handleTrackPlay = (track: Track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (!currentTrack) return;
    const idx = tracks.findIndex(t => t.id === currentTrack.id);
    const nextIdx = (idx + 1) % tracks.length;
    setCurrentTrack(tracks[nextIdx]);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (!currentTrack) return;
    const idx = tracks.findIndex(t => t.id === currentTrack.id);
    const prevIdx = (idx - 1 + tracks.length) % tracks.length;
    setCurrentTrack(tracks[prevIdx]);
    setIsPlaying(true);
  };

  const handleTrackCreated = (newTrack: Track) => {
    setTracks(prev => [newTrack, ...prev]);
    setCurrentPage('library'); 
    handleTrackPlay(newTrack); 
  };

  // Render Landing if not auth
  if (!isAuthenticated) {
    return <Landing onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background text-white font-sans overflow-hidden flex">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        isOpen={isSidebarOpen}
        onLogout={handleLogout}
      />
      
      {/* Main Content Wrapper */}
      <main className={`flex-1 flex flex-col h-screen transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-16'}`}>
        
        {/* Top Header */}
        <header className="h-16 border-b border-zinc-800 bg-black/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-20">
           <div className="flex items-center gap-4 flex-1 max-w-xl">
              <button 
                className="md:hidden text-zinc-400" 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <div className="relative w-full hidden md:block">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                 <input 
                   type="text" 
                   placeholder="Search tracks, artists, styles..." 
                   className="w-full bg-surfaceHighlight border-none rounded-full py-2 pl-9 pr-4 text-xs text-white focus:ring-1 focus:ring-rose-500 focus:outline-none placeholder-zinc-500"
                 />
              </div>
           </div>

           <div className="flex items-center gap-4 ml-4">
              <button className="relative text-zinc-400 hover:text-white">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full"></span>
              </button>
              <div 
                className="w-8 h-8 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 flex items-center justify-center cursor-pointer border border-white/20"
                onClick={() => setCurrentPage('profile')}
              >
                 <UserIcon size={16} className="text-white" />
              </div>
           </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-0 scroll-smooth">
          <div className="p-6">
            {currentPage === 'home' && (
              <Home 
                  currentTrackId={currentTrack?.id}
                  isPlaying={isPlaying}
                  onPlayTrack={handleTrackPlay}
              />
            )}
            {currentPage === 'create' && (
              <Create onTrackCreated={handleTrackCreated} />
            )}
            {currentPage === 'library' && (
              <Library 
                tracks={tracks}
                currentTrackId={currentTrack?.id}
                isPlaying={isPlaying}
                onPlayTrack={handleTrackPlay}
              />
            )}
            {currentPage === 'profile' && <Profile />}
            {currentPage === 'settings' && <Settings />}
          </div>
        </div>

      </main>

      {/* Persistent Player */}
      <Player 
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
};

export default App;