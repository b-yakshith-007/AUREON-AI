'use client';

import React from 'react';
import { Bell, Search, Sparkles, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 border-b border-gray-800/60 bg-obsidian-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Search Bar */}
      <div className="flex items-center gap-3 w-96">
        <div className="relative w-full">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search chats, code, documents, agents..."
            className="w-full bg-obsidian-900 border border-gray-800 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold">
          <Sparkles size={14} />
          <span>Gemini Pro Active</span>
        </div>

        <button
          className="p-2 rounded-xl bg-obsidian-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 transition-colors relative"
          title="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-gray-800">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md">
            U
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-gray-200 leading-tight">Aureon User</p>
            <p className="text-xs text-purple-400">Pro Ecosystem</p>
          </div>
        </div>
      </div>
    </header>
  );
}
