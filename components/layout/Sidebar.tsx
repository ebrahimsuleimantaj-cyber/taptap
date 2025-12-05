import React from 'react';
import { Home, Music2, Library, User, PlusCircle, Settings, LogOut, Zap } from 'lucide-react';
import { PageView } from '../../types';

interface SidebarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  isOpen: boolean;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, isOpen, onLogout }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Discover' },
    { id: 'create', icon: PlusCircle, label: 'Create' },
    { id: 'library', icon: Library, label: 'Library' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <aside className={`
      fixed left-0 top-0 h-full bg-black border-r border-zinc-800 z-30 transition-all duration-300 flex flex-col
      ${isOpen ? 'w-64' : 'w-0 -translate-x-full md:w-16 md:translate-x-0'}
    `}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-zinc-800 shrink-0">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-orange-600 rounded-lg flex items-center justify-center transform rotate-3 shadow-lg shadow-rose-900/20">
              <Music2 size={18} className="text-white" />
            </div>
            <span className={`${!isOpen && 'md:hidden'} transition-opacity bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400`}>Taptap</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-2 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as PageView)}
              className={`
                w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all
                ${currentPage === item.id 
                  ? 'bg-surfaceHighlight text-white border border-zinc-700' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent'}
                ${!isOpen && 'md:justify-center'}
              `}
              title={item.label}
            >
              <item.icon size={22} />
              <span className={`${!isOpen && 'md:hidden'} font-medium`}>{item.label}</span>
            </button>
          ))}
          
          <div className="my-4 border-t border-zinc-800 mx-2"></div>
          
          {isOpen && (
            <div className="px-4 py-2">
               <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700">
                  <div className="flex items-center gap-2 mb-2 text-rose-400 font-bold text-sm">
                    <Zap size={16} fill="currentColor" />
                    <span>Pro Plan</span>
                  </div>
                  <p className="text-xs text-zinc-400 mb-3">Unlock faster generation and more styles.</p>
                  <button className="w-full py-1.5 bg-white text-black text-xs font-bold rounded hover:bg-zinc-200">Upgrade</button>
               </div>
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="p-2 space-y-1 border-t border-zinc-800 shrink-0">
           <button 
              onClick={() => onNavigate('settings')}
              className={`
                w-full flex items-center gap-3 px-3 py-3 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all
                ${!isOpen && 'md:justify-center'}
              `}
              title="Settings"
            >
              <Settings size={22} />
              <span className={`${!isOpen && 'md:hidden'} font-medium`}>Settings</span>
            </button>
            
            <button 
              onClick={onLogout}
              className={`
                w-full flex items-center gap-3 px-3 py-3 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-950/30 transition-all
                ${!isOpen && 'md:justify-center'}
              `}
              title="Log Out"
            >
              <LogOut size={22} />
              <span className={`${!isOpen && 'md:hidden'} font-medium`}>Log Out</span>
            </button>
        </div>
      </div>
    </aside>
  );
};