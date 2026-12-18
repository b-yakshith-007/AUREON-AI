'use client';

import React from 'react';
import { Sparkles, Image, Wand2 } from 'lucide-react';

export default function CreatePage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md">
            <Sparkles size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Create Studio</h2>
            <p className="text-xs text-purple-400">AI image generation, creative writing, and design concepts</p>
          </div>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-gray-800 flex flex-col items-center justify-center text-center space-y-6">
        <Wand2 className="text-purple-400 animate-bounce" size={48} />
        <h3 className="text-2xl font-bold text-gray-100">Creative Generation Studio</h3>
        <p className="text-gray-400 max-w-lg text-sm">
          Generate stunning AI images, brainstorm storytelling concepts, and create social media assets powered by advanced generation providers.
        </p>
      </div>
    </div>
  );
}
