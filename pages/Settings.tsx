import React from 'react';
import { User, Bell, Shield, CreditCard, LogOut } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Settings: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      
      <div className="space-y-6">
        {/* Account Section */}
        <div className="bg-surface rounded-xl border border-zinc-800 overflow-hidden">
           <div className="p-6 border-b border-zinc-800">
              <h2 className="text-xl font-bold flex items-center gap-2">
                 <User size={20} className="text-rose-500" /> Account
              </h2>
           </div>
           <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm text-zinc-400 mb-1">Display Name</label>
                    <input type="text" value="Demo User" readOnly className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-zinc-300" />
                 </div>
                 <div>
                    <label className="block text-sm text-zinc-400 mb-1">Email</label>
                    <input type="email" value="demo@taptap.ai" readOnly className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-zinc-300" />
                 </div>
              </div>
              <Button variant="outline" size="sm">Update Profile</Button>
           </div>
        </div>

        {/* Subscription */}
        <div className="bg-surface rounded-xl border border-zinc-800 overflow-hidden">
           <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                 <CreditCard size={20} className="text-rose-500" /> Subscription
              </h2>
              <span className="px-2 py-1 bg-rose-500/10 text-rose-400 text-xs font-bold rounded uppercase">Free Plan</span>
           </div>
           <div className="p-6">
              <p className="text-zinc-400 mb-4">You are currently on the Free plan. Upgrade to Pro for faster generations and commercial rights.</p>
              <Button className="bg-gradient-to-r from-rose-500 to-orange-600 border-none text-white">Upgrade to Pro</Button>
           </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-950/10 rounded-xl border border-red-900/30 overflow-hidden">
           <div className="p-6">
              <h3 className="text-red-400 font-bold mb-2">Danger Zone</h3>
              <p className="text-red-400/60 text-sm mb-4">Permanently delete your account and all generated tracks.</p>
              <Button variant="danger" size="sm">Delete Account</Button>
           </div>
        </div>
      </div>
    </div>
  );
};