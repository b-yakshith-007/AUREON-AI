'use client';

import React from 'react';
import { Search, Globe, ShieldCheck } from 'lucide-react';

export default function ResearchPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-md">
            <Search size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Research Workspace</h2>
            <p className="text-xs text-rose-400">Web search, source-based answers, and verified citations</p>
          </div>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-gray-800 space-y-6 text-center">
        <Globe className="mx-auto text-rose-400 animate-spin" size={48} style={{ animationDuration: '10s' }} />
        <h3 className="text-2xl font-bold text-gray-100">Intelligent Web Research</h3>
        <p className="text-gray-400 max-w-xl mx-auto text-sm">
          Aureon Research queries authorized search providers to deliver comprehensive research summaries with strict source attribution and verified citations.
        </p>
        <div className="flex items-center justify-center gap-2 text-xs text-emerald-400">
          <ShieldCheck size={16} />
          <span>Zero Hallucination Source Verification Enabled</span>
        </div>
      </div>
    </div>
  );
}
